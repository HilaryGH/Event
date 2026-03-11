## Event Ticketing MVP

A full‑stack event ticketing MVP built with **React (Vite)**, **TailwindCSS**, **React Router**, **Axios**, **Node.js/Express**, and **MongoDB/Mongoose**.

### Project structure

- **event-ticketing/**
  - `client/` – React + Vite frontend
  - `server/` – Express + MongoDB backend API

---

## Backend (server)

### 1. Install dependencies

From the `server` folder:

```bash
cd server
npm install
```

This installs:
- `express`, `mongoose`, `cors`, `dotenv`
- `nodemon` (dev)

### 2. Environment variables

Create a `.env` file in the `server` folder (same folder as `index.js`) with:

```bash
PORT=5000
MONGO_URI=your_mongodb_connection
CLIENT_ORIGIN=http://localhost:5173
```

- **PORT**: API port (default `5000`)
- **MONGO_URI**: your MongoDB connection string
  - Example (local): `mongodb://127.0.0.1:27017/event_ticketing`
  - Example (Atlas): `mongodb+srv://USER:PASS@cluster0.xxxx.mongodb.net/event_ticketing`
- **CLIENT_ORIGIN**: origin for CORS (Vite dev server by default)

### 3. Run the backend

From the `server` folder:

```bash
npm run dev
```

This starts the API with `nodemon` on `http://localhost:5000`.

### 4. Seed sample events

There is a simple seeding script that loads a few sample events into MongoDB.

From the `server` folder (after `.env` is configured):

```bash
npm run seed
```

This will:
- connect to `MONGO_URI`
- clear the `events` collection
- insert sample events from `sampleData/events.json`

### 5. API overview

Base URL (default): `http://localhost:5000/api`

**Events**

- `GET /api/events` – list events (supports optional `search` and `location` query params)
- `GET /api/events/:id` – get a single event
- `POST /api/events` – create event
- `PUT /api/events/:id` – update event
- `DELETE /api/events/:id` – delete event

**Orders**

- `POST /api/orders` – create ticket order
- `GET /api/orders` – list all orders

Controllers live in `server/controllers/` and models in `server/models/`.

---

## Frontend (client)

### 1. Install dependencies

From the `client` folder:

```bash
cd client
npm install
```

Key dependencies:
- `react`, `react-dom`
- `react-router-dom`
- `axios`
- `tailwindcss` (via `@tailwindcss/vite`)

### 2. Environment (optional)

The frontend uses Axios with this base URL by default:

```ts
http://localhost:5000/api
```

To override it, create `client/.env` and set:

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Run the frontend

From the `client` folder:

```bash
npm run dev
```

The app runs at `http://localhost:5173` by default.

Make sure the backend (`npm run dev` in `server`) is running so the UI can load and manage events.

---

## Frontend features

### Pages

- **Home page** (`/`)
  - Hero section with summary text
  - **Search bar** to search by title/description
  - **Location filter** dropdown
  - Responsive **event grid**:
    - image
    - title
    - date
    - location
    - price
    - “Buy Ticket” button (links to details)
  - Handles loading, error, and empty states.

- **Event details** (`/event/:id`)
  - Large hero image
  - Full description, date/time, location, price
  - **Ticket purchase form** with:
    - Name
    - Email
    - Number of tickets
    - Total price = tickets × event price
  - On submit:
    - Sends `POST /api/orders` with `{ name, email, tickets, eventId }`
    - Navigates to confirmation page with order + event info.

- **Confirmation** (`/confirmation`)
  - Shows:
    - Order ID
    - Event name
    - Ticket quantity
    - Total paid
  - Reads data from navigation state after a successful purchase.

- **Admin dashboard** (`/admin`)
  - No auth (MVP).
  - **Add event** form (`AdminEventForm`) with fields:
    - title
    - description
    - date (datetime-local)
    - location
    - price
    - image URL
  - **Edit event**:
    - Select an event from list and edit its fields
  - **Delete event**
  - Right-hand pane with events list (title, date, location, actions).

### Components

- `Navbar` – simple top nav with links to Events and Admin.
- `EventCard` – single event card (used in grid).
- `EventGrid` – grid layout with loading/error/empty states.
- `TicketForm` – ticket purchase form with calculated total.
- `AdminEventForm` – used for both create and edit in admin.
- `Footer` – simple site footer.
- `LoadingSpinner` – shared loading indicator.

### Styling

- TailwindCSS (via `@tailwindcss/vite`) with modern SaaS‑style design:
  - gradient backgrounds
  - rounded cards and buttons
  - responsive layout for mobile, tablet, desktop
  - smooth hover and transition states.

---

## How to run everything

1. **Start MongoDB**
   - Local: ensure `mongod` is running
   - Or use MongoDB Atlas and put the connection string into `server/.env`.

2. **Backend**
   ```bash
   cd server
   npm install        # first time only
   npm run dev
   ```

3. **Seed sample events (optional but recommended)**
   ```bash
   cd server
   npm run seed
   ```

4. **Frontend**
   ```bash
   cd client
   npm install        # first time only
   npm run dev
   ```

5. Open the app in your browser:
   - `http://localhost:5173`

You should see sample events on the homepage, be able to view details, purchase tickets, and manage events via the admin panel.

