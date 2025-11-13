# Design Guidelines: Stock Market Trading Simulator

## Design Approach

**Selected Approach:** Design System + Fintech Reference Hybrid

Drawing inspiration from modern fintech applications (Robinhood, Webull, Interactive Brokers) combined with Material Design principles for data-dense interfaces. The design prioritizes clarity, real-time data visibility, and rapid decision-making while maintaining a professional, trustworthy aesthetic.

**Core Principles:**
- Data First: Information hierarchy optimized for quick scanning
- Trust & Professionalism: Clean, confident layouts that inspire user confidence
- Real-time Clarity: Clear visual indicators for live data updates
- Efficiency: Minimal clicks to execute trades

## Typography

**Font Stack:**
- Primary: Inter (via Google Fonts) - for UI elements, numbers, labels
- Secondary: JetBrains Mono - for stock prices, ticker symbols, numerical data

**Hierarchy:**
- Hero Headlines: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Dashboard Titles: text-2xl, font-semibold
- Body/Data Labels: text-base, font-medium
- Stock Prices/Numbers: text-xl to text-3xl, font-mono, font-bold
- Small Data/Metadata: text-sm, font-medium

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-6
- Tight data rows: space-y-2

**Grid Structure:**
- Dashboard: 12-column responsive grid
- Portfolio cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Admin table: Full-width with fixed column widths
- Stock detail: 2-column layout (chart + info panel)

## Component Library

### Landing Page
**Hero Section:**
- Full-width hero (h-screen) with abstract financial graph background image (blurred, subtle)
- Centered headline: "Master Trading with $50,000 Virtual Portfolio"
- Subheadline describing real-time market data
- Dual CTA buttons: "Sign in with Google" and "Sign in with Apple" with blurred backgrounds
- Live ticker strip below hero showing scrolling stock prices

**Features Section:**
- 3-column grid showcasing: Real-time Data, Virtual Portfolio, Transaction History
- Icons from Heroicons (chart-bar, wallet, clock)
- Feature cards with p-8, subtle borders

**Social Proof:**
- Single row stats: "X Active Traders", "X Trades Executed", "Real Market Data"
- Large numbers with text-4xl font-mono

### Authentication
- Centered card layout (max-w-md)
- Logo/branding at top
- OAuth buttons stacked vertically with provider icons
- Clean, minimal forms with generous spacing (space-y-6)

### Main Dashboard
**Layout:**
- Top navigation bar with logo, search, profile menu
- Sidebar navigation (fixed left): Dashboard, Trade, History, Portfolio
- Main content area with grid layout

**Portfolio Overview Card:**
- Large balance display: text-5xl font-mono font-bold
- Gain/loss indicator with percentage
- Small chart sparkline showing portfolio performance
- Quick stats grid: Cash, Holdings Value, Total Value

**Holdings Table:**
- Sortable columns: Symbol, Shares, Avg Price, Current Price, Gain/Loss, Actions
- Row hover states
- Inline "Sell" button per row

**Watchlist Section:**
- Compact card grid of followed stocks
- Real-time price updates with flash animations on change
- Mini charts with trend indicators

### Trading Interface
**Stock Detail Page:**
- 2-column split: Chart (70%) + Info Panel (30%)
- Large price display at top: text-6xl font-mono
- Interactive price chart (candlestick/line toggle)
- Buy/Sell action panel with input fields
- Order preview before confirmation

**Quick Trade Modal:**
- Overlay with backdrop blur
- Stock info summary
- Quantity input with max shares indicator
- Real-time cost calculation
- Confirm/Cancel buttons

### Transaction History
- Full-width table with filters
- Columns: Date, Type (Buy/Sell), Symbol, Shares, Price, Total, Status
- Pagination controls
- Export functionality button

### Admin Dashboard
**Access:**
- Separate route (/admin) with password-protected login
- Clean login form matching auth style

**Admin Layout:**
- Dark sidebar with admin-specific navigation
- Main panel with tabs: Users, System, Logs

**User Management Table:**
- Searchable/filterable user list
- Columns: Username, Email, Balance, Holdings Value, Join Date, Actions
- Inline edit icons for balance/username
- Modal for detailed user editing
- Bulk actions toolbar

**System Controls:**
- API status indicators
- Database stats cards
- Reset user demo button
- Global settings toggles

## Animations

**Strategic Use Only:**
- Price change flash: Brief green/red highlight on value updates
- Chart transitions: Smooth line/candlestick animations
- Modal enter/exit: Gentle fade + scale
- Loading states: Subtle pulse on data refresh

**No Animations:**
- Page transitions
- Scroll effects
- Decorative movements

## Images

**Hero Section:**
- Abstract stock market graph visualization (blurred, low opacity)
- Suggested: Candlestick chart pattern or abstract data visualization
- Position: Background, full-width, with gradient overlay for text readability

**Landing Feature Sections:**
- Screenshot mockups of dashboard interface (if available)
- Otherwise: Use illustrative icons from Heroicons

## Accessibility

- All interactive elements: min-height of h-10 to h-12
- Form inputs: Consistent h-12 with clear labels
- Focus states: Ring-2 with appropriate offset
- Color contrast for green/red indicators must meet WCAG AA
- Screen reader labels for all icon-only buttons
- Keyboard navigation throughout admin and trading interfaces