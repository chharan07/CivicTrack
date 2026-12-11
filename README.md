# CivicTrack frontend

React + Vite multi-page frontend for a location-aware civic issue reporting demo.

## Requirements
- Node.js 20 LTS or newer
- npm
- VS Code (recommended)

## Install and run
```bash
npm install
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).

## Demo accounts
- User: `user@civictrack.demo` / `Civic123!`
- Admin: `admin@civictrack.demo` / `Admin123!`

You can register another demo account. **Demo authentication is only for local UI testing**: it stores demo data in browser localStorage and is not secure. Replace it with server-side authentication before deployment.

## Pages
`/` home · `/login` · `/register` · `/dashboard` · `/report` · `/complaints` · `/map` · `/profile` · `/admin`

## Backend integration
Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to Member 2's FastAPI address. Replace methods in `src/services/api.js` and the demo auth logic in `src/context/AuthContext.jsx` with real API requests. Any `VITE_` variable is visible in the browser; never store secrets there.

## Location and map
The browser requests GPS only when the user clicks **Use GPS** on the report form. Users can type a location if they decline. Coordinates and reports are stored in localStorage in this prototype; they are not sent to a server yet. Leaflet displays OpenStreetMap tiles and needs internet access. Follow the tile provider's usage policy when deploying.

## Build
```bash
npm run build
npm run preview
```

Before production: add HTTPS, server-side authentication and role checks, input validation, safe image uploads, privacy controls, rate limiting and database persistence.
