import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface DetectedFood {
  name: string;
  estimatedGrams: number;
  confidence: number;
}

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json();

    if (!image) {
      return NextResponse.json(
        { error: 'Image is required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    // Initialize Gemini with free tier vision model
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Convert base64 to proper format for Gemini
    const base64Data = image.split(',')[1] || image;
    const mimeType = image.match(/data:(.*?);/)?.[1] || 'image/jpeg';

    const prompt = `Analyze this food image and identify all distinct food items visible. For each food item, provide:
1. The specific name of the food (be as specific as possible, e.g., "grilled chicken breast" not just "chicken")
2. An estimated weight in grams (be realistic based on typical portion sizes)
3. Your confidence level (0-100)

Return ONLY a valid JSON array with this exact structure, no other text:
[
  {
    "name": "food name",
    "estimatedGrams": 150,
    "confidence": 85
  }
]

If you cannot identify any food items, return an empty array: []`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType,
        },
      },
    ]);

    const response = await result.response;
    const content = response.text();
    
    if (!content) {
      return NextResponse.json(
        { error: 'No response from AI' },
        { status: 500 }
      );
    }

    // Parse the JSON response
    let foods: DetectedFood[];
    try {
      // Remove markdown code blocks if present
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      const jsonString = jsonMatch ? jsonMatch[0] : content;
      foods = JSON.parse(jsonString);
    } catch (parseError) {
      console.error('Failed to parse AI response:', content);
      return NextResponse.json(
        { error: 'Invalid response format from AI' },
        { status: 500 }
      );
    }

    // Validate the response
    if (!Array.isArray(foods)) {
      return NextResponse.json(
        { error: 'AI response is not an array' },
        { status: 500 }
      );
    }

    // Filter out low confidence items and validate structure
    const validFoods = foods.filter((food) => {
      return (
        typeof food.name === 'string' &&
        typeof food.estimatedGrams === 'number' &&
        typeof food.confidence === 'number' &&
        food.confidence >= 50 && // Only include items with 50%+ confidence
        food.estimatedGrams > 0
      );
    });

    if (validFoods.length === 0) {
      return NextResponse.json(
        { error: 'No food items detected with sufficient confidence' },
        { status: 400 }
      );
    }

    return NextResponse.json({ foods: validFoods });
  } catch (error: any) {
    console.error('Error analyzing food:', error);
    
    // Handle specific errors
    if (error.message?.includes('quota') || error.message?.includes('429')) {
      return NextResponse.json(
        { error: 'API quota exceeded. Please try again later or check your Gemini API key at aistudio.google.com' },
        { status: 429 }
      );
    }
    
    if (error.message?.includes('API key') || error.message?.includes('401')) {
      return NextResponse.json(
        { error: 'Invalid Gemini API key. Get a free key at aistudio.google.com/app/apikey' },
        { status: 401 }
      );
    }
    
    return NextResponse.json(
      { error: error.message || 'Failed to analyze food image' },
      { status: 500 }
    );
  }
}
