# Personal Food Tracker

A simple, focused web application for tracking daily food intake and calculating calories and macronutrients (protein, carbs, fat).

**Built for personal use** – single-user, no authentication, clean and straightforward.

## Features

- 🔍 **Search Foods**: Search the USDA FoodData Central database
- 📝 **Log Foods**: Enter quantity in grams and save logs
- 📊 **Daily Totals**: View aggregated calories and macros for each day
- 📅 **History**: Browse and manage past food logs by date
- ✏️ **Edit & Delete**: Modify or remove logged entries

## Tech Stack

- **Frontend**: Next.js 15 with React, TypeScript, and Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: NeonDB (PostgreSQL)
- **Data Source**: USDA FoodData Central API

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- A NeonDB account (free tier available at [neon.tech](https://neon.tech))
- USDA API key (free from [fdc.nal.usda.gov](https://fdc.nal.usda.gov/api-key-signup.html))

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your credentials:
   ```
   DATABASE_URL=postgresql://[user]:[password]@[host]/[database]?sslmode=require
   USDA_API_KEY=your_api_key_here
   ```

3. **Initialize the database**:
   
   The database tables will be created automatically on first API call, or you can manually run the SQL schema:
   ```bash
   # Connect to your NeonDB database and run the schema
   psql $DATABASE_URL -f lib/schema.sql
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Adding a Food Log

1. Click "Add Food" in the navigation
2. Search for a food (e.g., "chicken breast", "banana")
3. Select the food from search results
4. Enter the quantity in grams
5. Review the calculated macros
6. Click "Save Log"

### Viewing Daily Totals

- The home page shows today's logs and totals
- Total calories, protein, carbs, and fat are automatically calculated

### Browsing History

- Go to the "History" page
- Select a date to view logs for that day
- Delete logs as needed

## Calculation Rules

All nutrition values are stored **per 100g** in the database.

### Formulas

```
multiplier = quantity_g / 100

calories = calories_100g × multiplier (rounded to nearest integer)
protein  = protein_100g × multiplier (rounded to 1 decimal)
carbs    = carbs_100g × multiplier (rounded to 1 decimal)
fat      = fat_100g × multiplier (rounded to 1 decimal)
```

### Example

For 150g of a food with 200 kcal, 20g protein, 30g carbs, 5g fat per 100g:
- Calories: 200 × 1.5 = **300 kcal**
- Protein: 20 × 1.5 = **30.0g**
- Carbs: 30 × 1.5 = **45.0g**
- Fat: 5 × 1.5 = **7.5g**

## Limitations & Assumptions

### What This App Does NOT Include

- ❌ User authentication or multi-user support
- ❌ Goals, targets, or calorie recommendations
- ❌ Charts, graphs, or analytics
- ❌ Micronutrient tracking (vitamins, minerals)
- ❌ Barcode scanning
- ❌ Recipe creation or meal planning
- ❌ Social features or sharing

### Important Notes

1. **Nutrition values are estimates**: USDA data provides approximate values, not exact measurements
2. **Single-user only**: No user accounts or access control
3. **Uses total carbs**: Net carbs (carbs - fiber) are not calculated
4. **Alcohol not tracked**: Only calories, protein, carbs, and fat
5. **Grams only**: All quantities must be entered in grams

## Data Source

This app uses the **USDA FoodData Central API** for food data. The API provides comprehensive nutrition information for foods in the US.

- Data types used: Survey (FNDDS), Foundation, SR Legacy
- API Documentation: [fdc.nal.usda.gov/api-guide.html](https://fdc.nal.usda.gov/api-guide.html)

Foods are cached in the local database after first lookup to reduce API calls.

## Project Structure

```
food-tracker/
├── app/
│   ├── api/              # API routes
│   │   ├── foods/        # Food search endpoint
│   │   ├── logs/         # Log CRUD operations
│   │   └── totals/       # Daily totals aggregation
│   ├── add/              # Add food page
│   ├── history/          # History page
│   └── page.tsx          # Home page (Today)
├── components/           # React components
│   ├── DailyTotalsCard.tsx
│   ├── FoodLogCard.tsx
│   ├── FoodSearch.tsx
│   ├── MacroDisplay.tsx
│   └── Navigation.tsx
├── lib/
│   ├── db.ts            # Database connection
│   ├── schema.sql       # Database schema
│   ├── types.ts         # TypeScript types
│   ├── usda.ts          # USDA API wrapper
│   └── utils.ts         # Utility functions
└── .env.example         # Environment template
```

## Database Schema

### foods
Stores cached food data from USDA:
- `id`: Primary key
- `external_id`: USDA FDC ID
- `name`: Food name
- `calories_100g`, `protein_100g`, `carbs_100g`, `fat_100g`: Per 100g values

### logs
Stores individual food log entries:
- `id`: Primary key
- `food_id`: Foreign key to foods table
- `quantity_g`: Quantity in grams
- `date`: Date of log (YYYY-MM-DD)
- `calculated_calories`, `calculated_protein`, `calculated_carbs`, `calculated_fat`: Pre-calculated values

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Adding Features

This is a personal project designed to be simple and focused. If you want to extend it:

1. Keep it simple – avoid overengineering
2. Test manually before committing
3. Update this README if you add major features

## Troubleshooting

### Database Connection Issues

- Ensure your `DATABASE_URL` is correct and includes `?sslmode=require`
- Check that your NeonDB project is active (free tier may suspend after inactivity)

### USDA API Issues

- Verify your `USDA_API_KEY` is correct
- Check the USDA API status at [fdc.nal.usda.gov](https://fdc.nal.usda.gov)
- Free tier has rate limits (1,000 requests/hour)

### No Search Results

- Try different search terms
- Use simple, common food names (e.g., "apple" instead of "granny smith apple")
- Check that foods have nutrition data available

## Contributing

This is a personal project not actively seeking contributions, but suggestions are welcome via issues.

---

**Built with simplicity and correctness in mind** 🎯

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

**Built with simplicity and correctness in mind** 🎯
