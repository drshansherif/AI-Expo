# NEURAL-CLAW 2K26 Event OS - Complete System Architecture

## Overview

This document describes the complete three-module event management operating system built for NEURAL-CLAW 2K26. The system provides role-based access to distinct workflows for **Attendees**, **Exhibitors**, and **Admins**.

---

## 🎯 Core Architecture

### Entry Point: Role Selector
- **Location**: `app/page.tsx`
- **Function**: Users select their role (Attendee, Exhibitor, or Admin) to access the appropriate module
- **State Management**: Context API (`OSStateContext`) for shared state across all modules

### Global State Management
- **Provider**: `OSStateProvider` (from `hooks/useOSState.ts`)
- **Data**: Attendees, Booths, Sponsors, Transactions
- **Methods**: `addAttendee()`, `updateBoothStatus()`, `addTransaction()`

---

## 📱 Module 1: Attendee Module

### Purpose
Enables attendees to purchase tickets, view digital tickets, and access a mobile-optimized handheld OS for event navigation.

### Components & Flow

```
AttendeeModule
├── HeroSection → Introduction & CTA
├── TicketTiers → Browse 3 ticket tiers
├── SmartCart → Purchase & tax calculation
├── DigitalTicket → View purchased ticket with QR code
└── MobileHandheldOS → Mobile-optimized venue navigation
```

### Key Features

#### 1. **TicketTiers** Component
- **3 Tier Options**:
  - 🔵 Neural Explorer: $199 - General admission
  - 🟣 Core Developer: $599 - Technical workshops + VIP lounge
  - 🟠 Synapse Executive: $1,499 - Private roundtables + exclusive dinner
- **Interactive Cards**: Hover effects, feature lists, "Select" CTAs
- **Design**: Glassmorphism styling with gradient highlights

#### 2. **SmartCart** Component
- **Cart Management**: Stores selected tier and quantity
- **Tax Calculation**: 10% tax added automatically
- **Order Summary**: Shows subtotal, tax, and total
- **Actions**: Purchase (creates transaction, adds attendee) or Back to browse

#### 3. **DigitalTicket** Component
- **Unique QR ID**: Generated for each attendee (`generateQRId()`)
- **Pass Details**: 
  - Attendee name and email
  - Ticket tier with benefits
  - Venue location and date
  - Entry instructions
- **Animation**: Pulsing glow effect on QR code
- **CTAs**: 
  - "Save to Home Screen" (PWA feature)
  - "View Mobile Mode"

#### 4. **MobileHandheldOS** Component (Updated Design)
- **Purpose**: Mobile-optimized interface simulating on-device experience
- **Phone Frame**: Realistic iPhone frame with bezel and status bar
- **Features**:
  - ✅ Event Map with interactive venue visualization
  - ✅ Nearby Booths Discovery
  - ✅ Schedule View Access
  - ✅ Integrated Digital Pass Display
  - ✅ Back to Desktop Navigation
- **Venue Map**:
  - SVG grid background with booth nodes
  - Animated pulse effects on active booths
  - Real-time booth location indicators
  - Booth accessibility information

### Data Flow
```
User selects tier → SmartCart processes → Tax calculated → 
Purchase creates Transaction + Attendee → DigitalTicket displays → 
MobileHandheldOS for venue access
```

---

## 🏢 Module 2: Exhibitor Module

### Purpose
Provides booth marketplace, floor plan management, and P2P secondary trading for exhibition spaces.

### Components & Flow

```
ExhibitorModule (Tab-based navigation)
├── DynamicSpaceMarket → Live booth availability & pricing
├── FloorPlanMapper → Interactive SVG floor plan visualization
└── P2PTradingDashboard → Secondary booth trading with 5% gas fees
```

### Key Features

#### 1. **DynamicSpaceMarket** Component
- **Real-time Booth Status**:
  - 🟢 Available: Book now for primary market
  - 🟠 Reserved: In process of booking
  - 🔴 Sold: No longer available
- **Booth Cards** (Available only):
  - Booth name & location
  - Price display
  - "Reserve Now" CTA with animation
- **Status Grouping**: Organized by availability tier
- **Statistics**: Count and total value per tier

#### 2. **FloorPlanMapper** Component
- **Interactive SVG Floor Plan** (800x600):
  - Grid background for reference
  - Hall outline boundary
  - Booth visualization with color-coded status
  - Booth IDs and sizing
- **Interactivity**:
  - Hover effects on booths
  - Status indicators with animations
  - Legend showing status colors
- **Benefits Guide**: Detailed information on each tier

#### 3. **P2PTradingDashboard** Component
- **Secondary Market Trading**:
  - Select available booth to trade
  - Automatic gas fee calculation (5%)
  - Trade execution with transaction logging
- **Trading Network Stats**:
  - Total P2P trades executed
  - Network gas collected
  - Liquidity pool (available booths)
- **Recent Trade History**:
  - Displays last 5 P2P trades
  - Timestamp and amount tracking
- **Fee Transparency**: Clear 5% fee disclosure

### Key Calculations
```
Booth Price: User selects → Network Gas (5%): calculated → 
Total = Price + Gas → Transaction logged → Booth status updated
```

### Integration Points
- Uses `updateBoothStatus()` to change booth availability
- Uses `addTransaction()` for P2P trade logging
- Reads from `booths` and `transactions` in global state

---

## 👨‍💼 Module 3: Admin Module

### Purpose
Complete event management dashboard with financial analytics, sponsor oversight, and multi-signature authorization.

### Components & Flow

```
AdminModule (Tab-based navigation)
├── FinancialDashboard → Revenue analytics & insights
├── SponsorManagement → Sponsorship tier management & approvals
└── MultiSigAuthorization → 3-of-3 transaction authorization
```

### Key Features

#### 1. **FinancialDashboard** Component
- **Key Metrics** (4-card grid):
  - 💰 Total Revenue: Sum of all revenue streams
  - 🎫 Ticket Sales: Revenue from ticket purchases
  - 🏢 Booth Revenue: Only from sold booths
  - 👥 Sponsors: Count of active sponsors
- **Revenue Timeline Chart**:
  - Line chart showing revenue growth over time
  - Three data series: Tickets, Booths, Sponsors
  - Interactive tooltip with formatted currency
- **Revenue Mix Pie Chart**:
  - Donut chart showing revenue distribution
  - Color-coded segments
  - Detailed breakdown legend
- **Recent Transactions Table**:
  - Last 10 transactions reversed (newest first)
  - Description, timestamp, and amount
  - Real-time data updates

#### 2. **SponsorManagement** Component
- **Sponsor Tier Overview** (3-column grid):
  - **Titanium** ($150,000):
    - Logo on all materials, 20x20 booth, 4 VIP passes
  - **Cobalt** ($65,000):
    - Logo on website, 10x10 booth, 2 VIP passes
  - **Silicon** ($25,000):
    - Logo in program, table placement, 1 VIP pass
- **Current Sponsors List**:
  - Company name with tier designation
  - Commitment amount display
  - Status badges (Pending/Approved/Paid)
  - Action buttons (Approve/Reject for pending)
- **Benefits Guide**:
  - Expandable tier details
  - All benefits listed per tier
  - Formatted commitment amounts

#### 3. **MultiSigAuthorization** Component
- **Authorized Signatories** (3-of-3 system):
  - Alice Chen (Finance Lead) 🔐
  - Bob Martinez (Event Director) ⚙️
  - Carol Singh (Operations) 🛡️
  - Status indicator: All ACTIVE
- **Pending Authorizations**:
  - High-value transaction list
  - Approval progress bars showing n/3 approvals
  - Visual signer status (approved vs. locked)
  - Approval/Reject actions
- **Authorization Policy**:
  - < $10K: 1 approval
  - $10K - $50K: 2 of 3 approvals
  - > $50K: 3 of 3 approvals (all signatories)
  - 72-hour completion window

### Revenue Calculations
```
Ticket Revenue: SUM(attendee tier prices × quantity)
Booth Revenue: SUM(booth.price WHERE status = 'sold')
Sponsor Revenue: SUM(sponsor.amount WHERE status IN ['paid', 'approved'])
Total Revenue: Tickets + Booths + Sponsors
```

---

## 🔧 Technical Stack

### Core Dependencies
- **React 19.2.4** with TypeScript
- **Next.js 16.2.0** - App Router
- **Framer Motion 11.0.0** - Animations
- **Recharts 2.15.0** - Data visualization
- **Tailwind CSS 4.2.0** - Styling
- **Lucide React 0.564.0** - Icons

### State Management
- Context API (`OSStateContext`)
- React Hooks (`useState`, `useCallback`)
- Custom hooks (`useRole`, `useOSState`)

### Styling System
- Glassmorphism effects
- Gradient backgrounds
- Text glow animations
- Responsive design (mobile-first)
- Tailwind semantic tokens

---

## 📊 Data Models

### Attendee
```typescript
{
  id: string              // Unique identifier
  name: string            // Full name
  email: string           // Email address
  tier: string            // 'explorer' | 'developer' | 'executive'
  qrId: string            // Unique QR code
  purchasedAt: Date       // Purchase timestamp
  quantity: number        // Number of tickets
}
```

### Booth
```typescript
{
  id: string              // booth-1, booth-2, etc.
  name: string            // Booth name
  status: string          // 'available' | 'reserved' | 'sold'
  price: number           // Booth cost
  x: number, y: number    // SVG coordinates
  size: number            // Booth dimensions
}
```

### Sponsor
```typescript
{
  id: string              // sponsor-1, sponsor-2, etc.
  company: string         // Company name
  tier: string            // 'titanium' | 'cobalt' | 'silicon'
  amount: number          // Sponsorship amount
  status: string          // 'pending' | 'approved' | 'paid'
}
```

### Transaction
```typescript
{
  id: string              // txn-001, txn-002, etc.
  type: string            // 'ticket' | 'booth' | 'sponsor' | 'p2p_trade'
  amount: number          // Transaction amount
  timestamp: Date         // Transaction time
  description: string     // Human-readable description
}
```

---

## 🎨 Design System

### Color Scheme
- **Primary Accent**: #00f3ff (Cyan - text-accent)
- **Secondary**: #7c3aed (Purple - text-purple-400)
- **Tertiary**: #06b6d4 (Teal - text-cyan-400)
- **Success**: #10b981 (Green)
- **Warning**: #f97316 (Orange)
- **Danger**: #ef4444 (Red)
- **Neutrals**: Background, foreground, muted, card

### Typography
- **Headings**: Bold with text-glow effect
- **Body**: Regular weight, 14px+ minimum
- **Accents**: Font-mono for technical details
- **Emphasis**: text-balance for optimal line breaks

### Components
- Glassmorphism cards with accent borders
- Smooth animations (200-800ms)
- Responsive grid layouts
- Mobile-optimized forms
- Interactive hover/focus states

---

## 🔄 User Flows

### Attendee Journey
```
1. Role Selection → Select "Attendee"
2. Hero Section → View event details
3. Browse Tiers → Choose ticket tier
4. Smart Cart → Add to cart, review total
5. Digital Ticket → View purchased ticket with QR
6. Mobile OS → Explore venue map (optional)
```

### Exhibitor Journey
```
1. Role Selection → Select "Exhibitor"
2. Space Market → View available/reserved/sold booths
3. Floor Plan (alt) → See venue layout
4. P2P Trading (alt) → Secondary market booth trading
5. Transaction History → Track all trades
```

### Admin Journey
```
1. Role Selection → Select "Admin"
2. Financial Dashboard → Revenue overview & charts
3. Sponsor Management → View and approve sponsorships
4. Multi-Sig Authorization → Approve high-value transactions
```

---

## 🚀 Usage Instructions

### Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Building
```bash
npm run build
npm start
```

### Deployment
- Built for Vercel deployment
- Includes analytics integration
- Next.js 16 optimizations enabled
- Dark theme enforced

---

## 📝 Future Enhancements

1. **Database Integration**: Replace mock data with real database
2. **Authentication**: Implement user login/signup
3. **Email Notifications**: Transactional emails for purchases
4. **Real QR Codes**: Dynamic QR generation for mobile tickets
5. **Payment Gateway**: Stripe/Paddle integration
6. **Analytics**: Detailed event metrics and reporting
7. **Mobile App**: Native iOS/Android applications
8. **Real-time Updates**: WebSocket for live data sync

---

## 📄 Files Structure

```
project/
├── app/
│   ├── page.tsx                    # Main entry point
│   ├── layout.tsx                  # Root layout with providers
│   └── globals.css                 # Tailwind configuration
├── components/
│   ├── attendee/                   # Attendee module components
│   │   ├── attendee-module.tsx
│   │   ├── hero-section.tsx
│   │   ├── ticket-tiers.tsx
│   │   ├── smart-cart.tsx
│   │   ├── digital-ticket.tsx
│   │   └── mobile-handheld-os.tsx
│   ├── exhibitor/                  # Exhibitor module components
│   │   ├── exhibitor-module.tsx
│   │   ├── dynamic-space-market.tsx
│   │   ├── floor-plan-mapper.tsx
│   │   └── p2p-trading-dashboard.tsx
│   ├── admin/                      # Admin module components
│   │   ├── admin-module.tsx
│   │   ├── financial-dashboard.tsx
│   │   ├── sponsor-management.tsx
│   │   └── multi-sig-authorization.tsx
│   ├── navigation/                 # Navigation components
│   └── ui/                         # Shadcn UI components
├── hooks/
│   ├── useRole.ts                  # Role management hook
│   └── useOSState.ts               # Global state hook
├── lib/
│   ├── mock-data.ts                # Mock data & type definitions
│   ├── calculations.ts             # Utility calculations
│   └── utils.ts                    # Helper functions
└── package.json
```

---

## ✅ Implementation Checklist

- [x] Attendee Module with 3 ticket tiers
- [x] Smart shopping cart with tax calculation
- [x] Digital ticket with QR code display
- [x] Mobile-optimized handheld OS view
- [x] Exhibitor marketplace with booth listing
- [x] Interactive SVG floor plan
- [x] P2P booth trading with 5% gas fees
- [x] Financial analytics dashboard
- [x] Sponsor management system
- [x] Multi-signature authorization panel
- [x] Global state management (Context API)
- [x] Framer Motion animations
- [x] Recharts data visualization
- [x] Responsive design
- [x] Dark theme with glassmorphism
- [x] TypeScript type safety

---

## 📞 Support

For questions or issues, refer to the component-specific documentation in each module file. Each component includes detailed comments explaining functionality and data flow.

**System Version**: 1.0.0  
**Last Updated**: 2026-03-24  
**Built with**: Next.js 16, React 19, TypeScript 5
