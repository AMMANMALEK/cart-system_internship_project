# SmartCart — React E-Commerce App

## Project Overview
A small e-commerce application built with React that lets users browse products, manage a shopping cart, and complete checkout with automatic discount calculations.

## Features Implemented
- Product listing with search, category filter, and sort
- Add to cart with stock validation and max-qty (10) enforcement
- Cart page with quantity controls, bulk badge (qty ≥ 5), and remove
- Checkout page with full discount breakdown
- Persistent cart via localStorage
- Lazy-loaded Cart and Checkout pages with Suspense fallback
- React Router for page navigation
- Context API + useReducer for cart state

## Discount Rules
- Rule 1: 10% off any product's subtotal when qty ≥ 3
- Rule 2: 5% off total cart when cart value > ₹5000
- Individual Rule (Option B): 50% off the cheapest item in cart

## Assumptions Made
- Product data is served from a local JSON file (no backend required)
- "Cheapest item" discount applies to one unit of the lowest-priced product
- Discounts stack in order: Rule 1 → Rule 2 → Option B

## Challenges Faced
- Stacking multiple discount rules while keeping the breakdown readable
- Ensuring quantity limits are enforced both in ProductCard and CartItem

## Known Issues
- Product images rely on Unsplash URLs; may fail on slow connections (fallback placeholder shown)

## Future Improvements
- Backend API integration
- User authentication
- Order history page
- Toast notifications for cart actions
- Dark mode toggle

## Running the App
```bash
npm install
npm run dev
```
