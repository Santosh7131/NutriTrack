-- Create foods table
CREATE TABLE IF NOT EXISTS foods (
  id SERIAL PRIMARY KEY,
  external_id VARCHAR(255) UNIQUE NOT NULL,
  name TEXT NOT NULL,
  calories_100g DECIMAL(10, 2) NOT NULL,
  protein_100g DECIMAL(10, 2) NOT NULL,
  carbs_100g DECIMAL(10, 2) NOT NULL,
  fat_100g DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create logs table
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
);

-- Create index on date for faster queries
CREATE INDEX IF NOT EXISTS idx_logs_date ON logs(date DESC);

-- Create index on external_id for faster food lookups
CREATE INDEX IF NOT EXISTS idx_foods_external_id ON logs(food_id);
