# NutriTrack UI Design Documentation

## Design System Overview

### Color Palette
```
Primary Blue: #0072CE
Primary Dark: #005FA3
Background: #F5F7FA (Light Gray)
Text Primary: #1C2A3A (Dark Blue-Gray)
Card Background: #FFFFFF (White)
Border: #E1E8ED (Light Gray)

Status Colors:
- Success/Green: #28A745
- Danger/Red: #DC3545

Macro Colors:
- Calories: #FF6B35 (Orange) - Background: #FFF4F0
- Protein: #0072CE (Blue) - Background: #E6F2FF
- Carbs: #FDB750 (Yellow) - Background: #FFF9E6
- Fat: #E84A5F (Pink-Red) - Background: #FFEEF0
```

### Typography
- Font Family: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica', 'Arial')
- Page Titles: 2xl (24px), semibold, color #1C2A3A
- Section Titles: lg (18px), semibold, color #1C2A3A
- Card Titles: base (16px), semibold, color #1C2A3A
- Body Text: sm (14px), regular, color gray-600
- Labels: sm (14px), medium, color #1C2A3A

### Spacing & Layout
- Max Content Width: 6xl (1152px)
- Page Padding: px-6 py-6 (24px horizontal, 24px vertical)
- Card Padding: p-5 (20px)
- Component Gaps: gap-3 (12px) or gap-5 (20px)
- Border Radius: lg (8px) for cards and inputs
- Border Width: 1px (subtle borders)
- Shadow: Subtle box-shadow (0 1px 3px rgba(0,0,0,0.08))

---

## Component Library

### 1. Navigation Component
**File:** `components/Navigation.tsx`

**Wireframe:**
```
┌─────────────────────────────────────────────────────────────┐
│ [Logo] NutriTrack    [Diary] [Add Food] [Camera] [History] │
│ (icon)                                                       │
└─────────────────────────────────────────────────────────────┘
```

**Structure:**
- White background with bottom border
- Fixed height: 64px (h-16)
- Sticky positioning at top
- Logo: Blue rounded square (36x36px) with chart icon + "NutriTrack" text
- Navigation buttons: 4 tabs (Diary, Add Food, Camera, History)
- Active tab: Blue background (#0072CE) with white text
- Inactive tabs: Gray text with hover effect

**Interactions:**
- Hover: Light gray background on inactive tabs
- Active: Blue background persists
- Click: Navigate to respective page

---

### 2. MacroDisplay Component
**File:** `components/MacroDisplay.tsx`

**Wireframe:**
```
┌───────────┬───────────┬───────────┬───────────┐
│  Calories │  Protein  │   Carbs   │    Fat    │
│    250    │    25g    │    30g    │    10g    │
└───────────┴───────────┴───────────┴───────────┘
```

**Structure:**
- 4-column grid layout
- Each cell has:
  - Colored background (light tint matching macro type)
  - Bold number value (large font)
  - Label below (small font)
  - Rounded corners (8px)
  - Padding: 12px

**Sizes:**
- Small: text-base for values, text-xs for labels
- Medium: text-lg for values, text-sm for labels
- Large: text-2xl for values, text-sm for labels

**Colors:**
- Calories: Orange (#FF6B35) on light orange background
- Protein: Blue (#0072CE) on light blue background
- Carbs: Yellow (#FDB750) on light yellow background
- Fat: Pink-red (#E84A5F) on light pink background

---

### 3. DailyTotalsCard Component
**File:** `components/DailyTotalsCard.tsx`

**Wireframe:**
```
┌─────────────────────────────────────────────────────────┐
│ Nutrition Summary                        [3 items]      │
│                                                          │
│ ┌───────────┬───────────┬───────────┬───────────┐      │
│ │ Calories  │  Protein  │   Carbs   │    Fat    │      │
│ │   1850    │    145g   │   180g    │    65g    │      │
│ └───────────┴───────────┴───────────┴───────────┘      │
└─────────────────────────────────────────────────────────┘
```

**Structure:**
- White card background
- Subtle shadow
- Header row with:
  - "Nutrition Summary" title (left)
  - Item count badge (right, gray background)
- MacroDisplay component (large size)

---

### 4. FoodLogCard Component
**File:** `components/FoodLogCard.tsx`

**Wireframe:**
```
┌─────────────────────────────────────────────────────────┐
│ Chicken Breast, Grilled              [Edit] [Delete]    │
│ 150g                                                     │
│                                                          │
│ ┌───────────┬───────────┬───────────┬───────────┐      │
│ │ Calories  │  Protein  │   Carbs   │    Fat    │      │
│ │    248    │    47g    │     0g    │    5g     │      │
│ └───────────┴───────────┴───────────┴───────────┘      │
└─────────────────────────────────────────────────────────┘
```

**Structure:**
- White card with border
- Hover: Enhanced shadow
- Top section:
  - Food name (left, bold)
  - Quantity in grams (left, smaller text)
  - Edit button (blue text, right)
  - Delete button (red text, right)
- Bottom section:
  - MacroDisplay component (small size)

---

### 5. FoodSearch Component
**File:** `components/FoodSearch.tsx`

**Wireframe:**
```
┌─────────────────────────────────────────────────────┐
│ [Search input field...]              [Search]       │
└─────────────────────────────────────────────────────┘

Results (if any):
┌─────────────────────────────────────────────────────┐
│ Chicken Breast, Raw                                 │
│ Brand Name • Foundation                             │
├─────────────────────────────────────────────────────┤
│ Banana, Raw                                         │
│ SR Legacy                                           │
└─────────────────────────────────────────────────────┘
```

**Structure:**
- Horizontal flex layout
- Search input (flex-1):
  - Border, rounded corners
  - Focus: Blue ring
  - Placeholder text
- Search button:
  - Blue background
  - White text
  - Loading spinner when searching
- Results dropdown:
  - White background
  - Border, rounded corners
  - Max height with scroll
  - Hover: Light gray background
  - Each item shows food name and source

---

### 6. SmartFoodInput Component
**File:** `components/SmartFoodInput.tsx`

**Wireframe:**
```
┌─────────────────────────────────────────────────────┐
│ ℹ Smart Input: Just type naturally like "200g      │
│   boiled rice" or "1 banana" and AI will find...   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ [Try: "200g boiled rice" or "2 eggs"...] [Auto-Find]│
└─────────────────────────────────────────────────────┘
```

**Structure:**
- Info box at top:
  - Light blue background
  - Small text explaining feature
- Input row:
  - Text input (flex-1)
  - Auto-Find button (blue)
  - Loading state: "Processing..."

---

## Page Layouts

### Page 1: Diary (Home) - `/`
**File:** `app/page.tsx`

**Wireframe:**
```
┌────────────────────────────────────────────────────────┐
│  NAVIGATION BAR                                        │
├────────────────────────────────────────────────────────┤
│                                                         │
│  Today                                                  │
│  December 27, 2025                                      │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  NUTRITION SUMMARY                   [3 items] │   │
│  │  [Macro Display - Large]                       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  Food Log                              [+ Add Food]    │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  FOOD LOG CARD 1                               │   │
│  └────────────────────────────────────────────────┘   │
│  ┌────────────────────────────────────────────────┐   │
│  │  FOOD LOG CARD 2                               │   │
│  └────────────────────────────────────────────────┘   │
│  ┌────────────────────────────────────────────────┐   │
│  │  FOOD LOG CARD 3                               │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Layout Details:**
- Background: Light gray (#F5F7FA)
- Max width: 1152px, centered
- Spacing between sections: 20px
- Empty state: Shows "No foods logged yet" with "Log Your First Food" button

---

### Page 2: Add Food - `/add`
**File:** `app/add/page.tsx`

**Wireframe:**
```
┌────────────────────────────────────────────────────────┐
│  NAVIGATION BAR                                        │
├────────────────────────────────────────────────────────┤
│                                                         │
│  Add Food                                               │
│  Search and log a food item                             │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Smart Input (AI-Powered)                      │   │
│  │  [Smart Food Input Component]                  │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  ────────── OR SEARCH MANUALLY ──────────              │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Manual Search                                 │   │
│  │  [Food Search Component]                       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Selected Food (if food selected)              │   │
│  │  Food Name                                      │   │
│  │  Source: SR Legacy                              │   │
│  │                                                  │   │
│  │  Quantity (grams)                               │   │
│  │  [Input: 100]                                   │   │
│  │                                                  │   │
│  │  Nutrition Preview                              │   │
│  │  [Macro Display - Medium]                       │   │
│  │                                                  │   │
│  │  [Save Log]  [Cancel]                           │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Layout Details:**
- All sections in white cards
- Save button: Green (#28A745)
- Cancel button: Gray border
- Divider between AI and manual search
- Selected food section animates in when food chosen

---

### Page 3: Camera - `/camera`
**File:** `app/camera/page.tsx`

**Wireframe:**
```
┌────────────────────────────────────────────────────────┐
│  NAVIGATION BAR                                        │
├────────────────────────────────────────────────────────┤
│                                                         │
│  Camera Food Logger                                     │
│  Take a photo and let AI identify your foods            │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Capture or Upload                             │   │
│  │  [Food Camera Component]                       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  Detected Foods                            [3 ready]    │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Banana                        [85%]     [×]   │   │
│  │  Quantity (grams): [100]                       │   │
│  │  [Macro Display - Small]                       │   │
│  └────────────────────────────────────────────────┘   │
│  ┌────────────────────────────────────────────────┐   │
│  │  Apple                         [92%]     [×]   │   │
│  │  Quantity (grams): [150]                       │   │
│  │  [Macro Display - Small]                       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Total Nutrition                               │   │
│  │  [Macro Display - Large]                       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  [Save All (3 items)]  [Cancel]                        │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Layout Details:**
- Detected foods show confidence percentage
- Each food has editable quantity
- Remove button (×) on each detected food
- Total nutrition summary at bottom
- Save All button: Green

---

### Page 4: History - `/history`
**File:** `app/history/page.tsx`

**Wireframe:**
```
┌────────────────────────────────────────────────────────┐
│  NAVIGATION BAR                                        │
├────────────────────────────────────────────────────────┤
│                                                         │
│  History                                                │
│  View your food logs by date                            │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  Select Date                                   │   │
│  │  [Date Picker: 2025-12-27]      [Today]       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  NUTRITION SUMMARY                   [3 items] │   │
│  │  [Macro Display - Large]                       │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
│  Food Logs                                     [3]      │
│  December 27, 2025                                      │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │  FOOD LOG CARD 1                               │   │
│  └────────────────────────────────────────────────┘   │
│  ┌────────────────────────────────────────────────┐   │
│  │  FOOD LOG CARD 2                               │   │
│  └────────────────────────────────────────────────┘   │
│                                                         │
└────────────────────────────────────────────────────────┘
```

**Layout Details:**
- Date selector at top
- "Today" button for quick navigation
- Shows nutrition summary for selected date
- Lists all food logs for that date
- Empty state if no logs

---

## Design Principles

### 1. **Minimalist & Professional**
- No emojis or decorative icons
- Clean white cards on light gray background
- Subtle shadows and borders
- Professional blue color scheme

### 2. **Clear Hierarchy**
- Page title: Large, bold
- Section titles: Medium, semibold
- Card content: Organized with clear spacing
- Actions: Prominent buttons with clear labels

### 3. **Consistent Spacing**
- 24px page padding
- 20px card padding
- 12-20px gaps between elements
- 8px border radius throughout

### 4. **Accessible Colors**
- High contrast text (#1C2A3A on white)
- Clear focus states (blue ring)
- Distinct macro colors
- Status colors (green for success, red for danger)

### 5. **Responsive Interactions**
- Hover states on all interactive elements
- Loading spinners for async operations
- Smooth transitions (0.3s)
- Clear disabled states (gray, reduced opacity)

### 6. **Intuitive Navigation**
- Always visible top navigation
- Active state clearly indicated
- Consistent page layouts
- Clear call-to-action buttons

---

## Button States

### Primary Button (Blue)
- Default: #0072CE background, white text
- Hover: #005FA3 background
- Disabled: #D1D5DB background, cursor not-allowed

### Success Button (Green)
- Default: #28A745 background, white text
- Hover: #218838 background
- Disabled: #D1D5DB background

### Secondary Button (Outlined)
- Default: Gray border, gray text
- Hover: Light gray background
- Disabled: Reduced opacity

### Danger Button (Red)
- Text-only: #DC3545 text
- Hover: Light red background
- Small, unobtrusive

---

## Animation & Motion

### Fade In
- Duration: 0.3s
- Easing: ease-out
- Transform: translateY(8px) → translateY(0)
- Opacity: 0 → 1

### Loading Spinner
- Border animation
- 360° rotation
- Infinite loop
- Size varies by context (16-20px)

### Hover Transitions
- All transitions: 0.2-0.3s
- Properties: background-color, box-shadow, transform
- Subtle, not distracting

---

## Accessibility Features

1. **Semantic HTML**: Proper use of nav, main, button, label elements
2. **Focus Management**: Visible focus rings on interactive elements
3. **Color Contrast**: WCAG AA compliant contrast ratios
4. **Loading States**: Clear feedback during async operations
5. **Error Messages**: Prominent, easy to read
6. **Labels**: All inputs have associated labels
7. **Button Text**: Clear, descriptive action text

---

## Component File Structure

```
food-tracker/
├── app/
│   ├── page.tsx (Diary/Home)
│   ├── add/page.tsx (Add Food)
│   ├── camera/page.tsx (Camera Logger)
│   ├── history/page.tsx (History)
│   ├── layout.tsx (Root Layout)
│   └── globals.css (Global Styles)
├── components/
│   ├── Navigation.tsx
│   ├── MacroDisplay.tsx
│   ├── DailyTotalsCard.tsx
│   ├── FoodLogCard.tsx
│   ├── FoodSearch.tsx
│   ├── SmartFoodInput.tsx
│   └── FoodCamera.tsx
└── lib/
    ├── types.ts (TypeScript types)
    └── utils.ts (Helper functions)
```

---

## Implementation Notes

### Technology Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Hooks (useState, useEffect)

### Key Features
1. Manual food search via USDA database
2. AI-powered smart food input
3. Camera-based food detection
4. Daily nutrition tracking
5. Historical data viewing
6. CRUD operations on food logs

### Design System Implementation
- All colors defined as CSS custom properties in globals.css
- Consistent use of Tailwind utility classes
- Reusable component architecture
- Type-safe props with TypeScript interfaces
