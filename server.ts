import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("shahcent.db");

// Initialize Database
db.exec(`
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
`);

// Seed Products if empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (productCount.count === 0) {
  const insert = db.prepare(`
    INSERT INTO products (name, slug, description, price, image, top_notes, middle_notes, base_notes, category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const products = [
    ["AB42", "ab42", "A bold, aromatic blend for the modern leader.", 120.00, "/images/product-ab42.png", "Bergamot, Pink Pepper", "Lavender, Sage", "Patchouli, Vetiver", "Signature"],
    ["SHAHSAWAR", "shahsawar", "The scent of royalty and equestrian grace.", 150.00, "/images/product-shahsawar.png", "Saffron, Cardamom", "Rose, Agarwood", "Amber, Leather", "Premium"],
    ["SAM", "sam", "Minimalist elegance in a bottle. Pure and powerful.", 95.00, "/images/product-sam.png", "Sea Salt, Grapefruit", "Ambrette, Sage", "Musk, Seaweed", "Minimalist"],
    ["IB42", "ib42", "Intense, dark, and mysterious. For the night.", 135.00, "/images/product-ib42.png", "Blackberry, Cognac", "Tobacco, Honey", "Vanilla, Oakmoss", "Intense"],
    ["SHAH’s", "shahs", "The ultimate expression of the SHAHCENT legacy.", 180.00, "/images/product-shahs.png", "Oud, Incense", "Myrrh, Labdanum", "Sandalwood, Musk", "Legacy"]
  ];

  for (const p of products) {
    insert.run(...p);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products);
  });

  app.get("/api/products/:slug", (req, res) => {
    const product = db.prepare("SELECT * FROM products WHERE slug = ?").get(req.params.slug);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.post("/api/orders", (req, res) => {
    const { customer_name, phone, address, city, postal_code, payment_method, total, items } = req.body;
    try {
      const info = db.prepare(`
        INSERT INTO orders (customer_name, phone, address, city, postal_code, payment_method, total, items)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(customer_name, phone, address, city, postal_code, payment_method, total, JSON.stringify(items));
      res.json({ id: info.lastInsertRowid, status: "success" });
    } catch (error) {
      res.status(500).json({ error: "Failed to place order" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = process.env.PORT || 3000;
  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
