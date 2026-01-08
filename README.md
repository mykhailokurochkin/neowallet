# NeoWallet

A modern, mobile-first wallet application built with **Next.js 15**, **React**, **TypeScript**, and **Tailwind CSS**.

🔗 **Live Demo:** [neowallet-roan.vercel.app](https://neowallet-roan.vercel.app/)

## 🚀 Features

- **Transaction List**: View your latest transactions with smart date formatting (Today, Yesterday, Day Name, Date).
- **Transaction Details**: Thorough breakdown of each transaction with status, card info, and totals.
- **Smart Daily Points**: Intelligent points calculation that adapts to the current season and day.
- **Dynamic Icons**: Auto-generated transaction icons with consistent color mapping.
- **Card Balance**: Real-time visualization of card balance and available limit.
- **Responsive Design**: Mobile-optimized interface with a clean, modern aesthetic.

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [FontAwesome](https://fontawesome.com/)
- **Deployment**: Vercel ready

## 🏃‍♂️ Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd neowallet
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open within browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📐 Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── page.tsx         # Main Dashboard
│   ├── layout.tsx       # Root Layout
│   └── transaction/[id] # Dynamic Transaction Detail Page
├── components/          # Reusable UI Components
│   ├── CardBalance.tsx
│   ├── DailyPoints.tsx
│   └── TransactionList.tsx
├── utils/               # Business Logic & Helpers
│   ├── dailyPoints.ts   # Points calculation algorithm
│   ├── dateFormat.ts    # Date formatting logic
│   └── iconGenerator.ts # Color generation for icons
└── types.ts             # TypeScript interfaces
```

## 🧠 Business Logic

### Daily Points Calculation
Points are calculated based on the current season (Spring, Summer, Autumn, Winter):
- Day 1 of season: **2 points**
- Day 2 of season: **3 points**
- Day 3+: **100% of previous day + 60% of day before previous**

For amounts > 1000, points are formatted with "K" (e.g., 14.5K).

## 🎨 Design Decisions

- **Mobile First**: Designed specifically for mobile constraints (max-width: 512px).
- **Tailwind CSS**: Utilized for utility-first consistent styling.
- **Clean UI**: Minimized clutter, focused on data readability.
