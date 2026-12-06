# Shyam Enterprises

Full-stack web application for **Shyam Enterprises** — a commercial and heavy-vehicle spare parts hub for trucks, trailers, tractors, buses, and fleet workshops.

## Features

- **Parts Catalogue & Search:** Filter by category, vehicle type (`Truck`, `Trailer`, `Tractor`, `Bus`, `Heavy Vehicle`), OEM brand (`TATA`, `Ashok Leyland`, `BharatBenz`, `Eicher`, `Mahindra`), availability, and price sorting.
- **Workshop Quote List:** Add multiple parts, adjust quantities, view discounted totals, submit official quote requests, or send the parts list directly via WhatsApp.
- **Request a Part & Live Tracking:** Submit requests for unavailable/custom parts to get an `SE-XXXX` tracking code and check real-time sourcing updates.
- **Customer & Admin Accounts:**
  - **Customer Portal:** Register/sign in to auto-fill forms and view past quotes and part request statuses.
  - **Admin Console:** Manage spare parts inventory, toggle stock, update part request statuses/ETAs/quotes, and handle inquiries and desk messages.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide Icons
- **Backend:** Node.js, Express, Mongoose (MongoDB / MongoDB Atlas)

## Project Structure

```text
├── backend/       # Express API, Mongoose models, seed data
└── frontend/      # React + Vite storefront and Admin Console
```

## Local Setup

### 1. Backend
```bash
cd backend
cp .env.example .env   # Fill in MONGODB_URI and admin credentials
npm install
npm run dev
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env   # Default points to http://localhost:5000/api
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Deploying on Render

1. **Backend (Web Service):** Connect this repo with **Root Directory** = `backend`, **Build Command** = `npm install`, **Start Command** = `npm start`, and set `MONGODB_URI`, `FRONTEND_ORIGIN`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_TOKEN`, and `OWNER_EMAIL`.
2. **Frontend (Static Site):** Connect this repo with **Root Directory** = `frontend`, **Build Command** = `npm install && npm run build`, **Publish Directory** = `dist`, and set `VITE_API_BASE_URL` to `https://<your-backend>.onrender.com/api`.
