import { ChatMessage, Step } from '@/types/config';

export interface StepAnalysisRequest {
  messages: ChatMessage[];
  step: Step;
}

export interface StepAnalysisResponse {
  completed: boolean;
  confidence: number;
  explanation: string;
}

export async function analyzeStepCompletion(
  messages: ChatMessage[], 
  stepName: string
): Promise<StepAnalysisResponse> {
  // Construct the conversation history for ChatGPT
  const conversationHistory = messages
    .map(msg => `${msg.role}: ${msg.content}`)
    .join('\n');

  // Construct the prompt for step analysis
  const prompt = `
Given this conversation:

${conversationHistory}

Has the "${stepName}" step been completed? Consider:
- Introduction & Permission: Proper greeting and getting permission to proceed
- Discovery Questions: Asked about needs, goals, or current situation
- Pain Point Identification: Uncovered specific challenges or problems
- Value Proposition: Presented benefits and solutions
- Handle Objections: Addressed concerns or hesitations

Please analyze if the "${stepName}" step has been completed. Respond with:
{
  "completed": true/false,
  "confidence": 0-1,
  "explanation": "Brief explanation of your reasoning"
}
`;

  try {
    const response = await fetch('/api/analyze-step', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages,
        stepName,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to analyze step');
    }

    // Validate response format
    if (typeof data.completed !== 'boolean' ||
        typeof data.confidence !== 'number' ||
        typeof data.explanation !== 'string') {
      throw new Error('Invalid response format from analysis');
    }

    return data as StepAnalysisResponse;
  } catch (error) {
    console.error('Error analyzing step:', error instanceof Error ? error.message : 'Unknown error');
    return {
      completed: false,
      confidence: 0,
      explanation: error instanceof Error ? error.message : "Failed to analyze step completion"
    };
  }
}