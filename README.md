# 👑 SHAHCENT — Luxury Fragrance E-Commerce Platform

> **Luxury in Every Drop. Crafted for Presence. Designed for Power.**

SHAHCENT is a **full-stack luxury fragrance e-commerce MVP** built with React, TypeScript, Express, and SQLite.

The platform provides a premium shopping experience with dynamically loaded products, fragrance profiles, persistent shopping carts, and backend-powered order processing.

🌐 **[Live Demo — SHAHCENT](https://shahcent.onrender.com/)**

---

## 🎯 About the Project

SHAHCENT was built to explore the development of a complete e-commerce experience rather than a static frontend mock-up.

The application combines a modern React interface with an Express REST API and persistent SQLite storage.

Users can:

* Browse dynamically loaded fragrance products
* Search and filter the product catalog
* Explore detailed fragrance profiles
* Add products to a persistent shopping cart
* Modify quantities and calculate totals
* Complete a checkout form
* Submit orders that are persisted in the database

The project is intentionally positioned as an **MVP/prototype** rather than a production commercial store.

---

## ✨ Features

### 👑 Luxury UI & UX

* Premium dark-and-gold visual design
* Glassmorphism-inspired components
* Responsive layouts
* Custom animations
* Framer Motion interactions
* Dynamic particle effects
* Smooth navigation and transitions

### 🧴 Dynamic Product Catalog

Products are loaded from the backend database rather than being hardcoded into the frontend.

Users can:

* Browse the fragrance collection
* Search products
* Filter by category
* Sort by price
* View individual product details

Supported categories include:

```text
Signature
Premium
Intense
Minimalist
```

### 🧪 Fragrance Profiles

Each fragrance can include an olfactory breakdown:

```text
Top Notes
    ↓
Heart / Middle Notes
    ↓
Base Notes
```

This provides users with more information than a standard product listing.

### 🛒 Persistent Shopping Cart

The cart uses React Context API for global state management.

Features include:

* Add products
* Remove products
* Update quantities
* Automatic total calculation
* Browser persistence through `localStorage`

Cart contents remain available after refreshing the page.

### 📦 Backend-Powered Checkout

Checkout information is submitted to the Express API and stored permanently in SQLite.

The checkout process supports:

* Customer information
* Address details
* City
* Postal code
* Payment method selection
* Order total
* Ordered items

### 🔌 REST API

The frontend communicates with the Express backend through REST endpoints.

Current API endpoints include:

| Method | Endpoint              | Purpose                     |
| ------ | --------------------- | --------------------------- |
| `GET`  | `/api/products`       | Retrieve all products       |
| `GET`  | `/api/products/:slug` | Retrieve a product by slug  |
| `POST` | `/api/orders`         | Create and persist an order |

---

## 🏗️ Architecture

SHAHCENT uses a unified Node.js application containing the React frontend, Express API, and SQLite database.

```text
┌───────────────────────────────────────┐
│             React Frontend            │
│          React + TypeScript           │
│                                       │
│  Home • Products • Details • Cart     │
│             • Checkout                │
└──────────────────┬────────────────────┘
                   │
              REST / JSON
                   │
                   ▼
┌───────────────────────────────────────┐
│          Express REST API             │
│             server.ts                 │
│                                       │
│      Product & Order Endpoints        │
└──────────────────┬────────────────────┘
                   │
              better-sqlite3
                   │
                   ▼
┌───────────────────────────────────────┐
│             SQLite Database           │
│                                       │
│        Products + Orders              │
└───────────────────────────────────────┘
```

### Development & Production

The application integrates Express with Vite.

* **Development:** Vite provides the development server and HMR while Express handles API requests.
* **Production:** The application builds the React frontend and serves the production assets alongside the REST API.

---

## 🗄️ Database

SHAHCENT uses **SQLite** through `better-sqlite3`.

The database contains two primary tables.

### Products

```sql
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image TEXT,
    top_notes TEXT,
    middle_notes TEXT,
    base_notes TEXT,
    category TEXT
);
```

### Orders

```sql
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    total REAL NOT NULL,
    items TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🛠️ Technology Stack

### Frontend

* **React 19**
* **TypeScript**
* **Vite 6**
* **Tailwind CSS v4**
* **Framer Motion**
* **Lucide React**

### Backend

* **Node.js**
* **Express.js**
* **TypeScript**
* **tsx**

### Database

* **SQLite 3**
* **better-sqlite3**

### Deployment

* **Render**

🌐 **[Live Application](https://shahcent.onrender.com/)**

---

## 📁 Repository Structure

```text
shahcent-luxury-fragrance/
│
├── public/
│   └── images/                 # Product and hero imagery
│
├── src/
│   ├── components/             # Reusable UI components
│   ├── pages/                  # Application pages
│   ├── App.tsx                 # Main application router
│   ├── CartContext.tsx         # Global cart state
│   ├── index.css               # Design system and animations
│   ├── main.tsx                # React entry point
│   └── types.ts                # TypeScript interfaces
│
├── server.ts                   # Express API & database setup
├── shahcent.db                 # SQLite database
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Local Development

### Prerequisites

* Node.js 18+
* npm 9+

### 1. Clone the Repository

```bash
git clone https://github.com/mhishaambinsaghir-tech/SHAHCENT.git
cd SHAHCENT/shahcent-luxury-fragrance
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

### 4. Build for Production

```bash
npm run build
```

### 5. Run Production Build

```bash
npm run start
```

---

## ⚠️ Current Project Scope

SHAHCENT is a **functional e-commerce MVP**, but it does not currently implement several features required for a production commercial store.

| Feature                 | Status            |
| ----------------------- | ----------------- |
| Product catalog         | ✅ Implemented     |
| Product details         | ✅ Implemented     |
| Search & filtering      | ✅ Implemented     |
| Shopping cart           | ✅ Implemented     |
| Cart persistence        | ✅ Implemented     |
| Order persistence       | ✅ Implemented     |
| REST API                | ✅ Implemented     |
| Responsive UI           | ✅ Implemented     |
| Customer authentication | ❌ Not implemented |
| Admin dashboard         | ❌ Not implemented |
| Real payment gateway    | ❌ Not implemented |
| Guest checkout          | ✅ Implemented     |

### Payment Processing

The checkout interface provides payment-method selection, but **no real payment gateway is connected**.

Credit-card fields are therefore demonstration inputs rather than a live payment-processing system.

---

## 💡 What This Project Demonstrates

SHAHCENT demonstrates how a modern e-commerce application can combine:

```text
React UI
   ↓
State Management
   ↓
REST API
   ↓
Business Logic
   ↓
SQLite Persistence
   ↓
Order Processing
   ↓
Production Deployment
```

The project focuses particularly on:

* Full-stack application architecture
* REST API development
* React state management
* Database persistence
* TypeScript development
* Responsive UI engineering
* E-commerce workflows
* Production deployment

---

## 📌 Project Status

🟢 **Functional Full-Stack MVP**

The application is deployed and available for demonstration.

🌐 **[Visit SHAHCENT](https://shahcent.onrender.com/)**

📂 **[View Source Code](https://github.com/mhishaambinsaghir-tech/SHAHCENT)**

---

## 👤 Author

**Muhammad Hisham**

AI & Software Developer

[GitHub](https://github.com/mhishaambinsaghir-tech)
