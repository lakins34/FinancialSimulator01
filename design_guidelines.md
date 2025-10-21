# Design Guidelines: Financial Life Simulation Game

## Design Approach
**Reference-Based with Retro Gaming Aesthetic**

Drawing inspiration from accessible educational games like *Stardew Valley*, *Animal Crossing*, and classic *Oregon Trail* - combining nostalgic pixel-art charm with modern usability. The retro aesthetic makes financial concepts feel approachable and game-like rather than intimidating.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary)**
- Background: 45 15% 95% (warm cream, easy on eyes)
- Primary: 210 80% 50% (friendly blue for positive actions)
- Success/Growth: 140 60% 45% (money green for savings/earnings)
- Warning/Temptation: 25 85% 55% (warm orange for impulse buys)
- Danger/Expense: 0 65% 50% (red for bills/unexpected costs)
- Neutral: 220 15% 30% (charcoal for text)
- Surface: 45 20% 98% (slightly off-white cards)

**Dark Mode**
- Background: 220 20% 12%
- Primary: 210 90% 60%
- Success: 140 55% 50%
- Warning: 25 80% 60%
- Danger: 0 60% 55%
- Neutral: 220 10% 85%
- Surface: 220 18% 18%

**Accent Colors**
- Gold/Achievement: 45 95% 55% (rewards, milestones)
- Purple/Dreams: 270 60% 60% (goal visualization)

### B. Typography

**Font Stack**
- Primary (UI): 'Press Start 2P' (Google Fonts) for headers/game elements - pixelated retro feel
- Secondary (Body): 'Inter' (Google Fonts) for readable content, stats, and descriptions
- Monospace: 'Roboto Mono' for currency amounts

**Hierarchy**
- Game Title: text-4xl font-bold (Press Start 2P)
- Section Headers: text-2xl font-semibold (Press Start 2P)
- Body Text: text-base (Inter)
- Currency/Stats: text-lg font-mono
- Small Labels: text-sm

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Component padding: p-4 or p-6
- Section margins: my-8 or my-12
- Grid gaps: gap-4 or gap-6
- Large sections: p-8 or p-12

**Container Strategy**
- Embedded game container: max-w-5xl mx-auto (optimized for embedding)
- Card components: full width within container
- Mobile-first responsive: single column on mobile, multi-column on desktop

### D. Component Library

**Core Game UI**
1. **Character/Avatar Display**: Pixel-art style character representation with current emotional state (happy, stressed, excited)
2. **Goal Progress Bar**: Large, prominent visual showing progress toward dream goal with percentage and amount remaining
3. **Current Balance Display**: Bold, prominent currency counter with animated changes
4. **Decision Cards**: Choice cards with icon, description, cost/benefit, and emotion indicator (temptation level)
5. **Event Notifications**: Toast-style popups for unexpected events (bills, windfalls) with retro game message box aesthetic
6. **Timeline/Calendar**: Visual representation of game time passing (days/months)

**Navigation**
- Fixed bottom navigation bar with pixel icons (Dashboard, Goals, History, Settings)
- Hamburger menu for secondary options

**Forms & Inputs**
- Retro-styled buttons with slight border and pixel corners
- Input fields with chunky borders (border-2)
- Range sliders for allocation decisions (styled as progress bars)

**Data Displays**
- Budget breakdown: Donut chart or stacked bar with category colors
- Spending history: Simple list with icons and color-coded transactions
- Achievement badges: Grid of unlockable pixel-art badges

**Modals & Overlays**
- Tutorial popups: Friendly message boxes with retro game styling
- Decision dialogs: Full-screen choice overlays with dramatic presentation
- Goal selection: Card-based selection with images of dream goals

### E. Animations

Use sparingly for impact:
- Currency counter: Number rolling animation when balance changes
- Achievement unlock: Celebratory bounce animation
- Progress bar: Smooth fill animation
- Card selection: Subtle scale on hover (scale-105)
- Notification entry: Slide-in from top

## Images

**No Large Hero Image** - This is an embedded game application, not a marketing site

**Required Game Images**
1. **Goal Images** (6-8 different dreams):
   - Trip to Europe (passport/plane)
   - Starting a business (storefront)
   - Buying a car (vehicle)
   - College savings (graduation cap)
   - Gaming PC (computer setup)
   - Concert/experience (tickets)
   - Place as: Card backgrounds in goal selection screen, small icons in progress tracker

2. **Event/Decision Icons** (pixel-art style, 32x32px):
   - Coffee cup (daily temptation)
   - Gift box (unexpected expense/gift)
   - Piggy bank (savings)
   - Briefcase (work/income)
   - Sale tag (impulse buy)
   - Place as: Left side of decision cards, in transaction history

3. **Character Emotion States** (simple pixel art, 64x64px):
   - Happy (green border)
   - Stressed (orange border)
   - Excited (gold sparkles)
   - Place as: Top-left corner of main game interface

**Image Style**: Consistent pixel-art or flat illustration style, vibrant but not overwhelming, maintain retro gaming aesthetic throughout

## Special Considerations

**Educational Elements**
- Tooltip explanations for financial terms
- Celebratory feedback for good decisions
- Gentle guidance (not punishment) for learning moments

**Accessibility**
- High contrast ratios throughout (WCAG AA minimum)
- Large touch targets (min 44px) for mobile
- Clear visual feedback for all interactions
- Color-blind friendly palette (never rely on color alone)

**Embeddable Optimization**
- Responsive from 320px to 1200px width
- No fixed viewport heights
- Self-contained styling (scoped to avoid conflicts)
- Minimal external dependencies