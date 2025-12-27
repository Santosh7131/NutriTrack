import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

// Delete a log
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await sql`DELETE FROM logs WHERE id = ${id}`;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting log:', error);
    return NextResponse.json(
      { error: 'Failed to delete log' },
      { status: 500 }
    );
  }
}

// Update a log
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { quantity_g } = body;

    if (!quantity_g || quantity_g <= 0) {
      return NextResponse.json(
        { error: 'Valid quantity_g is required' },
        { status: 400 }
      );
    }

    // Get the log with food data
    const logData = await sql`
      SELECT logs.*, foods.*
      FROM logs
      INNER JOIN foods ON logs.food_id = foods.id
      WHERE logs.id = ${id}
    `;

    if (logData.length === 0) {
      return NextResponse.json({ error: 'Log not found' }, { status: 404 });
    }

    const food = logData[0];

    // Recalculate macros
    const multiplier = quantity_g / 100;
    const calculated_calories = Math.round(Number(food.calories_100g) * multiplier);
    const calculated_protein = Math.round(Number(food.protein_100g) * multiplier * 10) / 10;
    const calculated_carbs = Math.round(Number(food.carbs_100g) * multiplier * 10) / 10;
    const calculated_fat = Math.round(Number(food.fat_100g) * multiplier * 10) / 10;

    // Update log
    const updatedLog = await sql`
      UPDATE logs
      SET 
        quantity_g = ${quantity_g},
        calculated_calories = ${calculated_calories},
        calculated_protein = ${calculated_protein},
        calculated_carbs = ${calculated_carbs},
        calculated_fat = ${calculated_fat}
      WHERE id = ${id}
      RETURNING *
    `;

    return NextResponse.json({ log: updatedLog[0] });
  } catch (error) {
    console.error('Error updating log:', error);
    return NextResponse.json(
      { error: 'Failed to update log' },
      { status: 500 }
    );
  }
}
