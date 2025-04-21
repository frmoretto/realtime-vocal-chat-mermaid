import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { areAllStepsCompleted } from '@/utils/salesUtils';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY
});

export async function POST(request: NextRequest) {
  if (!process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
    return NextResponse.json(
      { error: 'OpenAI API key not configured' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    console.log('Received request body:', body);

    const { messages, stepName } = body;

    if (!messages || !stepName) {
      return NextResponse.json(
        { error: 'Missing required fields: messages and stepName' },
        { status: 400 }
      );
    }

    // Construct conversation history for analysis
    const conversationHistory = messages
      .map((msg: any) => `${msg.role}: ${msg.content}`)
      .join('\n');

    // Create the analysis prompt
    const systemPrompt = `You are a conversation analyzer focused on sales methodology. 
      Your task is to determine if a specific step in a sales process has been completed based on the conversation.`;

    const userPrompt = `
      Given this conversation:

      ${conversationHistory}

      Has the "${stepName}" step been completed? Consider:
      - Introduction & Permission: Proper greeting and getting permission to proceed
      - Discovery Questions: Asked about needs, goals, or current situation
      - Pain Point Identification: Uncovered specific challenges or problems
      - Value Proposition: Presented benefits and solutions
      - Handle Objections: Addressed concerns or hesitations

      Analyze if specifically the "${stepName}" step has been completed.
      
      IMPORTANT: Do not reveal the price in your response unless explicitly asked about price and ALL steps are completed.
      
      Respond with a JSON object containing:
      - completed (boolean): whether the step is completed
      - confidence (number 0-1): how confident you are in this assessment
      - explanation (string): brief reasoning for your decision`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: `${systemPrompt} Always respond in JSON format with properties: completed (boolean), confidence (number 0-1), and explanation (string).` },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.3 // Lower temperature for more consistent responses
    });

    const content = response.choices[0].message.content;
    console.log('OpenAI response:', content);

    if (!content) {
      throw new Error('Empty response from OpenAI');
    }

    const analysis = JSON.parse(content);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Error analyzing step:', error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: 'Failed to analyze step' },
      { status: 500 }
    );
  }
}