import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    // List available models using REST API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`
    );

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { error: 'Failed to fetch models', details: error },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // Filter for models that support generateContent
    const visionModels = data.models?.filter((model: any) => 
      model.supportedGenerationMethods?.includes('generateContent')
    );

    return NextResponse.json({
      allModels: data.models?.map((m: any) => ({
        name: m.name,
        displayName: m.displayName,
        supportedMethods: m.supportedGenerationMethods,
      })),
      visionModels: visionModels?.map((m: any) => ({
        name: m.name,
        displayName: m.displayName,
      })),
    });
  } catch (error: any) {
    console.error('Error listing models:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to list models' },
      { status: 500 }
    );
  }
}
