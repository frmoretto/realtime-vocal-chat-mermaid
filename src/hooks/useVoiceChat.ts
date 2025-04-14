'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import { getPromptContent } from '@/prompts';
import { useLocale } from 'next-intl';
import { v4 as uuidv4 } from 'uuid';

interface VoiceChatHook {
  start: () => Promise<void>;
  stop: () => void;
  toggleMute: () => void;
  isActive: boolean;
  isMuted: boolean;
}

interface DataChannelMessage {
  type: string;
  delta?: string;
  response?: {
    usage?: {
      total_tokens: number;
    };
  };
  error?: {
    code: string;
    message: string;
  };
  transcript?: string;
}

export function useVoiceChat(): VoiceChatHook {
  const { state, config, dispatch } = useApp();
  const locale = useLocale();
  const peerConnection = useRef<RTCPeerConnection | null>(null);
  const dataChannel = useRef<RTCDataChannel | null>(null);
  const audioElement = useRef<HTMLAudioElement | null>(null);
  const micStream = useRef<MediaStream | null>(null);

  const addDebug = useCallback((message: string, type: 'info' | 'warning' | 'error' = 'info') => {
    dispatch({ type: 'ADD_DEBUG', payload: { message, type } });
  }, [dispatch]);

  const handleError = (err: Error, source: string) => {
    addDebug(`Error in ${source}: ${err.message}`, 'error');
    dispatch({
      type: 'ADD_ERROR',
      payload: { message: err.message, source },
    });
  };

  const addMessage = useCallback((role: 'user' | 'assistant' | 'system', content: string, messageType: 'text' | 'transcript' = 'text') => {
    dispatch({
      type: 'ADD_MESSAGE',
      payload: {
        id: uuidv4(),
        role,
        content,
        type: messageType,
        timestamp: new Date()
      }
    });
  }, [dispatch]);

  const initializeWebRTC = async () => {
    // Dispatch SET_ACTIVE true *first* to clear state for the new session
    dispatch({ type: 'SET_ACTIVE', payload: true });
    addDebug('Starting new session, clearing previous state...', 'info');

    try {
      addDebug('Initializing WebRTC connection...', 'info');
      peerConnection.current = new RTCPeerConnection();
      dataChannel.current = peerConnection.current.createDataChannel('oai-events');
      addDebug('WebRTC data channel created', 'info');

      if (!audioElement.current) {
        audioElement.current = new Audio();
        audioElement.current.autoplay = true;
        addDebug('Audio element initialized', 'info');
      }

      setupDataChannelHandlers();
      setupPeerConnectionHandlers();

      addDebug('Requesting microphone access...', 'info');
      micStream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      addDebug('Microphone access granted', 'info');

      micStream.current.getTracks().forEach(track =>
        peerConnection.current?.addTrack(track, micStream.current!)
      );

      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);
      addDebug('WebRTC offer created', 'info');

      addDebug('Connecting to OpenAI API...', 'info');
      const response = await fetch(
        `https://api.openai.com/v1/realtime?model=${config.model}`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.NEXT_PUBLIC_OPENAI_API_KEY}`,
            'Content-Type': 'application/sdp',
          },
          body: offer.sdp,
        }
      );

      if (!response.ok) {
        addDebug(`API error: ${response.status}`, 'error');
        throw new Error(`Failed to get WebRTC answer: ${response.status}`);
      }

      addDebug('API connection established', 'info');
      const answerSdp = await response.text();
      await peerConnection.current.setRemoteDescription({
        type: 'answer',
        sdp: answerSdp
      });
      addDebug('WebRTC connection established', 'info');

      addDebug('Waiting 2s before sending initial session update...', 'info');
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (peerConnection.current && dataChannel.current && dataChannel.current.readyState === 'open') {
        addDebug('Sending initial session update...', 'info');
        const instructions = getPromptContent(state.selectedPrompt);
        dataChannel.current.send(JSON.stringify({
          type: 'session.update',
          session: {
            modalities: ['text', 'audio'],
            instructions,
            voice: config.voice,
            input_audio_transcription: {
              model: 'gpt-4o-mini-transcribe',
              language: locale,
            },
            turn_detection: {
              type: 'server_vad',
              threshold: 0.5, // Keep threshold standard for now
              prefix_padding_ms: 300,
              silence_duration_ms: 500, // Increased from 200ms
              create_response: false,
            },
          },
        }));
        addDebug('Initial session configuration sent with updated VAD', 'info');

        addDebug('Triggering initial LLM response...', 'info');
        dataChannel.current.send(JSON.stringify({
          type: 'response.create',
          response: { modalities: ['text', 'audio'] },
        }));

        // Note: SET_ACTIVE was already dispatched at the beginning
      } else {
        addDebug('Connection closed before initial session update could be sent.', 'warning');
        cleanupResources(); // Clean up if connection dropped during delay
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown WebRTC setup error';
      addDebug(`WebRTC setup failed: ${errorMessage}`, 'error');
      if (err instanceof Error) {
        handleError(err, 'WebRTC Setup');
      } else {
        handleError(new Error('Unknown WebRTC setup error'), 'WebRTC Setup');
      }
      cleanupResources(); // Ensure cleanup on error
      dispatch({ type: 'SET_ACTIVE', payload: false }); // Ensure state is inactive on error
    }
  };

  const setupDataChannelHandlers = () => {
    if (!dataChannel.current) return;

    dataChannel.current.onopen = () => {
      addDebug('Data channel opened', 'info');
    };

    dataChannel.current.onmessage = (event) => {
      const data = JSON.parse(event.data) as DataChannelMessage;
      handleDataChannelMessage(data);
    };

    dataChannel.current.onerror = (event: RTCErrorEvent) => {
      addDebug('Data channel error', 'error');
      handleError(new Error(event.error.message || 'Data Channel Error'), 'Data Channel');
    };

    dataChannel.current.onclose = () => {
      addDebug('Data channel closed', 'warning');
      cleanupResources();
    };
  };

  const setupPeerConnectionHandlers = () => {
    if (!peerConnection.current) return;

    peerConnection.current.ontrack = (event) => {
      addDebug('Received audio track', 'info');
      if (audioElement.current) {
        audioElement.current.srcObject = event.streams[0];
      }
    };
  };

  const handleDataChannelMessage = (data: DataChannelMessage) => {
    switch (data.type) {
      case 'response.text.delta':
        if (data.delta) {
          dispatch({
            type: 'SET_CURRENT_RESPONSE',
            payload: state.currentResponse + data.delta
          });
        }
        break;

      case 'response.text.done':
        // Finalize the response when text is done
        dispatch({ type: 'FINALIZE_CURRENT_RESPONSE' });
        break;

      case 'response.audio_transcript.done':
        if (data.transcript) {
          addMessage('assistant', data.transcript, 'transcript');
        }
        break;

      case 'response.done':
        if (data.response?.usage?.total_tokens) {
          addDebug(`Response complete. Tokens used: ${data.response.usage.total_tokens}`, 'info');
          dispatch({
            type: 'UPDATE_TOKENS',
            payload: data.response.usage.total_tokens
          });
          // Accumulate cost based on tokens (example calculation)
          const costPerToken = 0.000002; // Example cost, adjust as needed
          dispatch({
            type: 'UPDATE_COST',
            payload: data.response.usage.total_tokens * costPerToken
          });
        }
        // Ensure any lingering response text is finalized if not already done by text.done
        dispatch({ type: 'FINALIZE_CURRENT_RESPONSE' });
        break;

      case 'conversation.item.input_audio_transcription.completed':
        addDebug('Audio transcription completed', 'info');
        if (data.transcript) {
          addMessage('user', data.transcript, 'transcript');
        }
        if (dataChannel.current) {
          // Only trigger response creation *after* user transcription is complete
          addDebug('Triggering LLM response after user transcription...', 'info');
          dataChannel.current.send(JSON.stringify({
            type: 'response.create',
            response: { modalities: ['text', 'audio'] },
          }));
        }
        break;

      case 'error':
        if (data.error) {
          const errorMessage = `${data.error.code}: ${data.error.message}`;
          addDebug(`API error: ${errorMessage}`, 'error');
          handleError(new Error(errorMessage), 'API');
        } else {
          handleError(new Error('Unknown API error'), 'API');
        }
        break;

      default:
        addDebug(`Received message: ${data.type}`, 'info');
    }
  };

  const cleanupResources = useCallback(() => {
    addDebug('Cleaning up resources...', 'info');
    // Finalize any ongoing response before cleaning up
    dispatch({ type: 'FINALIZE_CURRENT_RESPONSE' });

    if (peerConnection.current) {
      peerConnection.current.close();
      peerConnection.current = null;
    }

    if (dataChannel.current) {
      dataChannel.current.close();
      dataChannel.current = null;
    }

    if (micStream.current) {
      micStream.current.getTracks().forEach(track => track.stop());
      micStream.current = null;
    }

    if (audioElement.current) {
      audioElement.current.srcObject = null;
      // Don't nullify audioElement here, reuse it
    }

    // Set inactive *after* finalizing response
    dispatch({ type: 'SET_ACTIVE', payload: false });
    addDebug('Cleanup complete', 'info');
  }, [dispatch, addDebug]);

  const toggleMute = () => {
    if (micStream.current) {
      const newMuteState = !state.isMuted;
      micStream.current.getAudioTracks().forEach(track => {
        track.enabled = !newMuteState;
      });
      dispatch({ type: 'SET_MUTED', payload: newMuteState });
      addDebug(`Microphone ${newMuteState ? 'muted' : 'unmuted'}`, 'info');
    }
  };

  // Effect for initial setup and cleanup
  useEffect(() => {
    // Cleanup function runs on unmount or before re-running the effect
    return () => {
      addDebug('Component unmounting, running cleanup...', 'info');
      cleanupResources();
    };
  }, [cleanupResources, addDebug]); // Dependency array includes cleanupResources and addDebug

  return {
    start: initializeWebRTC,
    stop: cleanupResources,
    toggleMute,
    isActive: state.isActive,
    isMuted: state.isMuted,
  };
}