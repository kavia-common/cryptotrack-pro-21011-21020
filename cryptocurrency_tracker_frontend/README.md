# CryptoTrack Pro (Frontend)

A React-based cryptocurrency tracker using the CoinGecko API. It provides a dashboard, market list with coin detail modal and chart, portfolio tracking with local persistence, and price alerts with polling.

## Features
- Ocean Professional dark theme with bold accents
- Routing: /, /markets, /portfolio, /alerts
- Markets table from CoinGecko with coin details modal and chart (Recharts)
- Debounced search using CoinGecko search endpoint
- Portfolio CRUD persisted to localStorage
- Portfolio summary calculated from live prices
- Alerts creation and polling-based in-app notifications
- Sensible env defaults so the app runs without a .env

## Getting started
1. Install dependencies:
   - npm install
2. Run dev:
   - npm start
3. Open http://localhost:3000

## Environment variables
See .env.example. All of these have sensible defaults embedded in code:
- REACT_APP_COINGECKO_BASE_URL (default: https://api.coingecko.com/api/v3)
- REACT_APP_VS_CURRENCY (default: usd)
- REACT_APP_POLL_INTERVAL_MS (default: 15000)
- REACT_APP_ENABLE_DEMO_DATA (default: true)

## Notes
- Public APIs only; no keys required.
- Data stored in localStorage with prefix ctpro:.
- This UI is built without large UI libraries to keep it lightweight.
