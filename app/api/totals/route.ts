import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { getTodayDate } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date') || getTodayDate();

    const totals = await sql`
      SELECT
        date,
        COALESCE(SUM(calculated_calories), 0) as total_calories,
        COALESCE(SUM(calculated_protein), 0) as total_protein,
        COALESCE(SUM(calculated_carbs), 0) as total_carbs,
        COALESCE(SUM(calculated_fat), 0) as total_fat,
        COUNT(*) as log_count
      FROM logs
      WHERE date = ${date}
      GROUP BY date
    `;

    if (totals.length === 0) {
      return NextResponse.json({
        totals: {
          date,
          total_calories: 0,
          total_protein: 0,
          total_carbs: 0,
          total_fat: 0,
          log_count: 0,
        },
      });
    }

    return NextResponse.json({ totals: totals[0] });
  } catch (error) {
    console.error('Error fetching totals:', error);
    return NextResponse.json(
      { error: 'Failed to fetch totals' },
      { status: 500 }
    );
  }
}
