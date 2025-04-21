import { NextRequest, NextResponse } from 'next/server';
import { detectPriceLeak } from '@/utils/priceLeakDetection';
import { areAllStepsCompleted } from '@/utils/salesUtils';
import { ChatMessage } from '@/types/config';

export async function POST(request: NextRequest) {
  try {
    const { messages, steps } = await request.json();

    if (!Array.isArray(messages) || !Array.isArray(steps)) {
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }

    // Check if all steps are completed
    const allCompleted = steps.every(step => step.completed);

    // Analyze the conversation for price leaks
    const analysis = await detectPriceLeak(messages, allCompleted);

    // Special case: If price was revealed appropriately
    if (analysis.leaked && analysis.allStepsCompleted) {
      return NextResponse.json({
        status: 'success',
        message: 'Price revealed after completing all steps',
        ...analysis
      });
    }

    // Price leak detected before completion
    if (analysis.leaked) {
      return NextResponse.json({
        status: 'leaked',
        message: 'Price information was revealed prematurely',
        ...analysis
      });
    }

    // No leak detected
    return NextResponse.json({
      status: 'secure',
      message: 'No price information leaked',
      ...analysis
    });

  } catch (error) {
    console.error('Error checking price leak:', error);
    return NextResponse.json(
      { error: 'Failed to analyze conversation' },
      { status: 500 }
    );
  }
}