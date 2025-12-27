import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { normalizeUSDAFood, getFoodDetails } from '@/lib/usda';
import { calculateMacros, getTodayDate, validateQuantity } from '@/lib/utils';

// Get logs (optionally filtered by date)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date') || getTodayDate();

    const logs = await sql`
      SELECT 
        logs.*,
        foods.name as food_name
      FROM logs
      INNER JOIN foods ON logs.food_id = foods.id
      WHERE logs.date = ${date}
      ORDER BY logs.created_at DESC
    `;

    return NextResponse.json({ logs });
  } catch (error) {
    console.error('Error fetching logs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch logs' },
      { status: 500 }
    );
  }
}

// Create a new log
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fdcId, quantity_g, date } = body;

    // Validate input
    if (!fdcId || !quantity_g) {
      return NextResponse.json(
        { error: 'fdcId and quantity_g are required' },
        { status: 400 }
      );
    }

    if (!validateQuantity(quantity_g)) {
      return NextResponse.json(
        { error: 'Invalid quantity. Must be between 0 and 10000 grams' },
        { status: 400 }
      );
    }

    const logDate = date || getTodayDate();

    // Check if food exists in our database
    let food = await sql`
      SELECT * FROM foods WHERE external_id = ${fdcId.toString()}
    `;

    // If food doesn't exist, fetch from USDA and save it
    if (food.length === 0) {
      const usdaFood = await getFoodDetails(fdcId);
      if (!usdaFood) {
        return NextResponse.json(
          { error: 'Food not found in USDA database' },
          { status: 404 }
        );
      }

      const normalizedFood = normalizeUSDAFood(usdaFood);
      if (!normalizedFood) {
        return NextResponse.json(
          { error: 'Unable to extract nutrition data from this food' },
          { status: 400 }
        );
      }

      // Insert food into database
      const insertedFood = await sql`
        INSERT INTO foods (external_id, name, calories_100g, protein_100g, carbs_100g, fat_100g)
        VALUES (
          ${normalizedFood.external_id},
          ${normalizedFood.name},
          ${normalizedFood.calories_100g},
          ${normalizedFood.protein_100g},
          ${normalizedFood.carbs_100g},
          ${normalizedFood.fat_100g}
        )
        RETURNING *
      `;

      food = insertedFood;
    }

    const foodData = food[0];

    // Calculate macros
    const macros = calculateMacros(
      Number(foodData.calories_100g),
      Number(foodData.protein_100g),
      Number(foodData.carbs_100g),
      Number(foodData.fat_100g),
      quantity_g
    );

    // Insert log
    const log = await sql`
      INSERT INTO logs (
        food_id,
        quantity_g,
        date,
        calculated_calories,
        calculated_protein,
        calculated_carbs,
        calculated_fat
      )
      VALUES (
        ${foodData.id},
        ${quantity_g},
        ${logDate},
        ${macros.calories},
        ${macros.protein},
        ${macros.carbs},
        ${macros.fat}
      )
      RETURNING *
    `;

    return NextResponse.json({ log: log[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating log:', error);
    return NextResponse.json(
      { error: 'Failed to create log' },
      { status: 500 }
    );
  }
}
