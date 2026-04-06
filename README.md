# FinTrack - Finance Dashboard

A clean, interactive finance dashboard built with React + Vite + Tailwind CSS.

## Features

### Dashboard Overview
- Summary cards: Total Balance, Income, Expenses
- Balance trend chart (area chart over time)
- Spending breakdown by category (pie chart)

### Transactions
- Full transaction list with date, amount, category, type
- Search, filter by category, and filter by type
- Sort by any column (click header)
- CSV export
- Add/edit/delete transactions (admin only)

### Insights
- Top spending category
- Average transaction amount
- Savings rate calculation
- Monthly expense change tracking
- Monthly income vs expenses bar chart
- Category breakdown with progress bars

### Role-Based UI
- **Admin**: Can add, edit, and delete transactions
- **Viewer**: Read-only access
- Toggle roles via dropdown in header

### Additional Features
- Dark/light mode with system preference detection
- LocalStorage persistence
- Responsive design (mobile, tablet, desktop)
- Empty state handling
- Smooth animations

## Tech Stack

- **React 19** with hooks and context
- **Vite** for fast dev/build
- **Tailwind CSS v4** for utility styles
- **Recharts** for data visualization
- **Lucide React** for icons
- **useReducer + Context** for state management

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  data.js              # Mock data generation + colors
  store.jsx            # State management (Context + useReducer)
  App.jsx              # Root component with tab routing
  index.css            # Global styles + CSS variables + Tailwind
  components/
    Header.jsx         # Nav bar, role switcher, dark mode toggle
    SummaryCards.jsx    # Balance/income/expense cards
    Charts.jsx         # Area chart + pie chart
    Transactions.jsx   # Transaction list with filters/sort/CRUD
    TransactionForm.jsx # Add/edit transaction form
    Insights.jsx       # Analytics cards + bar chart + category bars
```

## Approach

- **Minimal dependencies**: Only React, Recharts, and Lucide icons beyond the Vite scaffold
- **CSS variables** for theming (light/dark), enabling smooth transitions
- **useReducer + Context** keeps state management simple yet scalable
- **Mock data generator** creates realistic transaction data across 9 categories
- **LocalStorage persistence** so data survives page reloads
- **Role simulation** via simple state toggle that conditionally renders admin controls
