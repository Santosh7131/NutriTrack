# Camera Food Logger Setup

## Overview
The camera feature uses **Google Gemini AI (100% FREE)** to automatically identify and log foods from photos.

## Setup Instructions

### 1. Get FREE Gemini API Key
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key

**✨ Completely FREE - No credit card required!**

### 2. Add to Environment Variables
Add your Gemini API key to `.env.local`:

```bash
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### 3. Restart Development Server
After adding the API key, restart your development server:

```bash
npm run dev
```

## How It Works

1. **Capture/Upload Photo**: User takes a photo with their camera or uploads an existing image
2. **AI Analysis**: The image is sent to Google Gemini AI which identifies all food items
3. **USDA Lookup**: Each detected food is automatically searched in the USDA database
4. **Review & Edit**: User can review detected foods, adjust quantities, and remove incorrect items
5. **Batch Save**: All foods are saved as separate logs with one click

## Features

- 📷 **Camera Support**: Direct camera access on mobile devices
- 🖼️ **Image Upload**: Upload photos from gallery
- 🤖 **AI Detection**: Google Gemini AI identifies multiple foods in one photo
- ⚖️ **Weight Estimation**: AI estimates portion sizes in grams
- 🎯 **Confidence Scores**: Shows AI confidence level for each detection
- 📊 **Real-time Nutrition**: Displays nutrition info before saving
- ✏️ **Adjustable**: Edit quantities for any detected food
- 💾 **Batch Logging**: Save all foods at once
- 💰 **100% FREE**: No credit card or payment required!

## Usage Tips

### For Best Results:
- ✅ Use good lighting
- ✅ Take clear, focused photos
- ✅ Include the whole plate/meal in frame
- ✅ Avoid shadows and blur

### AI Confidence:
- Only foods with 50%+ confidence are shown
- Higher confidence = more accurate detection
- Review and adjust quantities as needed

### Common Use Cases:
- Log entire meals at once
- Quick logging at restaurants
- Track home-cooked meals
- Log packaged foods with visible labels

## Limitations

- Requires internet connection
- Uses OpenAI API credits (paid service)
- Estimates may not be 100% accurate - always review
- Works best with clearly visible, common foods
- May struggle with mixed/blended foods

## Cost Information

**🎉 COMPLETELY FREE!**

Google Gemini API is 100% free with generous limits:
- **Free Tier**: 15 requests per minute
- **No credit card required**
- **No expiration**
- Perfect for personal food tracking

## Troubleshooting

### "Gemini API key not configured"
- Make sure `GEMINI_API_KEY` is in your `.env.local` file
- Restart the development server after adding the key

### "Invalid Gemini API key"
- Get a free key from https://aistudio.google.com/app/apikey
- Make sure you copied the entire key

### "No food items detected"
- Try a clearer photo with better lighting
- Make sure foods are clearly visible
- Try closer or different angles

### "Not found in database"
- Some foods may not exist in USDA database
- Try removing and manually searching with different terms
- Use the regular "Add Food" page for manual entry

## Security Notes

- Never commit `.env.local` to version control
- Keep your OpenAI API key private
- Set usage limits in OpenAI dashboard
- Monitor API usage regularly
