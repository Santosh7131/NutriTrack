import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

interface ParsedFood {
  quantity: number;
  unit: string;
  foodName: string;
  selectedFood?: any;
}

export async function POST(request: NextRequest) {
  try {
    const { input } = await request.json();

    if (!input || typeof input !== 'string') {
      return NextResponse.json(
        { error: 'Input text is required' },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'Groq API key not configured' },
        { status: 500 }
      );
    }

    // Step 1: Parse the natural language input to extract quantity and food name
    const parseCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a food parsing assistant. Extract the quantity and food name from user input.
Return ONLY a JSON object with this structure:
{
  "quantity": number (in grams),
  "unit": "g",
  "foodName": "the food description"
}

Examples:
"200g boiled rice" -> {"quantity": 200, "unit": "g", "foodName": "boiled rice"}
"1 banana" -> {"quantity": 120, "unit": "g", "foodName": "banana"}
"2 eggs" -> {"quantity": 100, "unit": "g", "foodName": "eggs"}
"100 grams chicken breast" -> {"quantity": 100, "unit": "g", "foodName": "chicken breast"}

If no quantity specified, estimate a typical serving size in grams.
Always return quantity in grams (g).`,
        },
        {
          role: 'user',
          content: input,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.1,
      max_tokens: 200,
    });

    const parsedContent = parseCompletion.choices[0]?.message?.content;
    if (!parsedContent) {
      return NextResponse.json(
        { error: 'Failed to parse input' },
        { status: 500 }
      );
    }

    let parsed: ParsedFood;
    try {
      // Extract JSON from response
      const jsonMatch = parsedContent.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(jsonMatch ? jsonMatch[0] : parsedContent);
    } catch (err) {
      console.error('Failed to parse AI response:', parsedContent);
      return NextResponse.json(
        { error: 'Failed to parse food description' },
        { status: 500 }
      );
    }

    // Step 2: Search USDA database with the extracted food name
    const searchResponse = await fetch(
      `${request.nextUrl.origin}/api/foods/search?q=${encodeURIComponent(parsed.foodName)}&pageSize=10`
    );

    if (!searchResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to search USDA database' },
        { status: 500 }
      );
    }

    const searchData = await searchResponse.json();
    const foods = searchData.foods || [];

    if (foods.length === 0) {
      return NextResponse.json(
        { error: `No foods found for "${parsed.foodName}"` },
        { status: 404 }
      );
    }

    // Step 3: Use AI to select the best matching food from results
    const selectionCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a food matching assistant. Given a user's food query and a list of database results, 
select the BEST matching food item. Return ONLY the index number (0-based) of the best match.

Consider:
- Exact name matches are best
- Prefer "raw" or plain versions over prepared/cooked unless specified
- Match cooking method if mentioned (boiled, grilled, fried, etc.)
- Prefer "Foundation" or "Survey" data types over "Branded" when available
- Choose the most common/generic version

Return ONLY a number (the index), nothing else.`,
        },
        {
          role: 'user',
          content: `User query: "${parsed.foodName}"

Available foods:
${foods.map((f: any, i: number) => `${i}. ${f.description} (${f.dataType || 'Unknown'})`).join('\n')}

Which index is the best match? Return only the number.`,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.1,
      max_tokens: 10,
    });

    const selectionContent = selectionCompletion.choices[0]?.message?.content;
    const selectedIndex = parseInt(selectionContent?.trim() || '0');

    let selectedFood;
    if (isNaN(selectedIndex) || selectedIndex < 0 || selectedIndex >= foods.length) {
      // Default to first result if parsing fails
      selectedFood = foods[0];
    } else {
      selectedFood = foods[selectedIndex];
    }

    // Step 4: Fetch full food details with all nutrients from USDA
    const detailsResponse = await fetch(
      `https://api.nal.usda.gov/fdc/v1/food/${selectedFood.fdcId}?api_key=${process.env.USDA_API_KEY}`
    );

    if (!detailsResponse.ok) {
      console.error('Failed to fetch food details');
      // Return the basic food if details fetch fails
      parsed.selectedFood = selectedFood;
    } else {
      const fullFoodData = await detailsResponse.json();
      parsed.selectedFood = fullFoodData;
    }

    return NextResponse.json({
      quantity: parsed.quantity,
      unit: parsed.unit,
      foodName: parsed.foodName,
      selectedFood: parsed.selectedFood,
      allMatches: foods.slice(0, 5), // Return top 5 for reference
    });
  } catch (error: any) {
    console.error('Error in smart food selection:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process food input' },
      { status: 500 }
    );
  }
}
