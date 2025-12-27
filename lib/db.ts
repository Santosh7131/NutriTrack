import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export const sql = neon(process.env.DATABASE_URL);

// Helper to ensure database tables exist
export async function initializeDatabase() {
  try {
    // Create foods table
    await sql`
      CREATE TABLE IF NOT EXISTS foods (
        id SERIAL PRIMARY KEY,
        external_id VARCHAR(255) UNIQUE NOT NULL,
        name TEXT NOT NULL,
        calories_100g DECIMAL(10, 2) NOT NULL,
        protein_100g DECIMAL(10, 2) NOT NULL,
        carbs_100g DECIMAL(10, 2) NOT NULL,
        fat_100g DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Create logs table
    await sql`
      CREATE TABLE IF NOT EXISTS logs (
        id SERIAL PRIMARY KEY,
        food_id INTEGER NOT NULL REFERENCES foods(id) ON DELETE CASCADE,
        quantity_g DECIMAL(10, 2) NOT NULL,
        date DATE NOT NULL,
        calculated_calories INTEGER NOT NULL,
        calculated_protein DECIMAL(10, 1) NOT NULL,
        calculated_carbs DECIMAL(10, 1) NOT NULL,
        calculated_fat DECIMAL(10, 1) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Create indexes
    await sql`CREATE INDEX IF NOT EXISTS idx_logs_date ON logs(date DESC)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_logs_food_id ON logs(food_id)`;

    return true;
  } catch (error) {
    console.error('Database initialization error:', error);
    return false;
  }
}
