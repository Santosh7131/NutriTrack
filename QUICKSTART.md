# Quick Start Guide

## What's Been Built

A complete Personal Food Tracker web application with:

✅ Full-stack Next.js app with React Compiler
✅ TypeScript throughout
✅ Tailwind CSS for styling
✅ NeonDB PostgreSQL database integration
✅ USDA FoodData Central API integration
✅ Three main pages: Today, Add Food, History
✅ Complete CRUD operations for food logs
✅ Automatic macro calculations
✅ Responsive UI with proper error handling

## Next Steps

### 1. Set Up Your Environment

Create a `.env.local` file in the food-tracker directory:

```bash
cd food-tracker
cp .env.example .env.local
```

Then add your credentials to `.env.local`:

```
DATABASE_URL=your_neondb_connection_string
USDA_API_KEY=your_usda_api_key
```

#### Get NeonDB Connection String:
1. Go to https://console.neon.tech
2. Create a free account (if needed)
3. Create a new project
4. Copy the connection string from the dashboard

#### Get USDA API Key:
1. Go to https://fdc.nal.usda.gov/api-key-signup.html
2. Fill out the simple form
3. You'll receive your API key via email instantly

### 2. Run the Application

```bash
cd food-tracker
npm run dev
```

Open http://localhost:3000 in your browser.

### 3. Database Initialization

The database tables will be created automatically on the first API call.

Alternatively, you can manually initialize using:
```bash
psql $DATABASE_URL -f lib/schema.sql
```

## Project Structure

```
food-tracker/
├── app/
│   ├── api/              # Backend API routes
│   │   ├── foods/search/ # USDA food search
│   │   ├── logs/         # CRUD for food logs
│   │   └── totals/       # Daily totals calculation
│   ├── add/page.tsx      # Add Food page
│   ├── history/page.tsx  # History page
│   └── page.tsx          # Home/Today page
├── components/           # Reusable React components
├── lib/                  # Utilities, types, DB, USDA API
└── .env.example          # Environment template
```

## Features Overview

### Today Page (/)
- View all foods logged today
- See daily totals (calories, protein, carbs, fat)
- Quick delete functionality

### Add Food Page (/add)
- Search USDA food database
- Select food and enter quantity in grams
- Preview calculated macros before saving
- Save to today's log

### History Page (/history)
- Select any date
- View all logs for that date
- See totals for the selected day
- Delete past logs

## Key Technical Details

- **React Compiler**: Enabled for automatic optimizations
- **Macro Calculations**: All per 100g, scaled by quantity
- **Database**: Auto-initializing PostgreSQL schema
- **API Integration**: USDA FoodData Central with caching
- **Error Handling**: Comprehensive throughout the app
- **Responsive**: Works on desktop and mobile

## Troubleshooting

**Can't connect to database?**
- Check your DATABASE_URL format includes `?sslmode=require`
- Verify your NeonDB project is active

**No food search results?**
- Verify USDA_API_KEY is correct
- Try simpler search terms (e.g., "chicken" not "organic free-range chicken")

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run dev
```

## Important Notes

- **Single-user app** - no authentication needed
- **Nutrition values are estimates** from USDA data
- **All quantities in grams** - convert as needed
- **Total carbs used** - net carbs not calculated

## What's NOT Included

This is intentionally minimal:
- No user authentication
- No goals or targets
- No charts or analytics
- No micronutrients
- No barcode scanning
- No recipe builder

The focus is on **simple, accurate food tracking**.

---

## Ready to Use!

Your food tracker is ready. Just add your environment variables and start tracking!

For detailed documentation, see README.md
