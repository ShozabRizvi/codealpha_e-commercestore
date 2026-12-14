import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  throw new Error('Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN before running the remote seed.');
}

const client = createClient({ url, authToken });

const products = [
  {
    id: '1',
    name: 'Heavyweight Cotton T-Shirt',
    description: 'A structured, relaxed-fit essential made for everyday wear.',
    price: 45,
    imageUrl: 'https://images.pexels.com/photos/6046231/pexels-photo-6046231.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Tops',
    rating: 4.8,
    numReviews: 0,
    countInStock: 17,
  },
  {
    id: '2',
    name: 'Selvedge Straight Jeans',
    description: 'A timeless straight-leg denim profile with a considered, versatile fit.',
    price: 180,
    imageUrl: 'https://images.pexels.com/photos/17858294/pexels-photo-17858294.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Denim',
    rating: 4.7,
    numReviews: 0,
    countInStock: 8,
  },
  {
    id: '3',
    name: 'Minimalist Wool Overcoat',
    description: 'A cleanly tailored outer layer designed for a refined everyday wardrobe.',
    price: 350,
    imageUrl: 'https://images.pexels.com/photos/17050928/pexels-photo-17050928.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Outerwear',
    rating: 4.9,
    numReviews: 0,
    countInStock: 3,
  },
  {
    id: '4',
    name: 'Pleated Trousers',
    description: 'A relaxed tailored silhouette with a single pleat and subtle taper.',
    price: 210,
    imageUrl: 'https://images.pexels.com/photos/9464625/pexels-photo-9464625.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Bottoms',
    rating: 4.6,
    numReviews: 0,
    countInStock: 7,
  },
  {
    id: '5',
    name: 'Oxford Button-Down',
    description: 'A versatile wardrobe staple with a soft collar and classic button front.',
    price: 120,
    imageUrl: 'https://images.pexels.com/photos/7563499/pexels-photo-7563499.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Shirts',
    rating: 4.8,
    numReviews: 0,
    countInStock: 30,
  },
  {
    id: '6',
    name: 'Cashmere Crewneck',
    description: 'A fine-gauge knit designed for comfortable layering across seasons.',
    price: 280,
    imageUrl: 'https://images.pexels.com/photos/3826501/pexels-photo-3826501.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Knitwear',
    rating: 4.7,
    numReviews: 0,
    countInStock: 3,
  },
];

const schemaStatements = [
  `CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email")`,
  `CREATE TABLE IF NOT EXISTS "Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "rating" REAL NOT NULL DEFAULT 0,
    "numReviews" INTEGER NOT NULL DEFAULT 0,
    "countInStock" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS "Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "shippingAddress" TEXT,
    "totalPrice" REAL NOT NULL,
    "taxPrice" REAL NOT NULL DEFAULT 0,
    "shippingPrice" REAL NOT NULL DEFAULT 0,
    "isPaid" BOOLEAN NOT NULL DEFAULT false,
    "paidAt" DATETIME,
    "isDelivered" BOOLEAN NOT NULL DEFAULT false,
    "deliveredAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS "OrderItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "qty" INTEGER NOT NULL,
    "price" REAL NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "size" TEXT,
    CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE
  )`,
];

async function main() {
  try {
    for (const sql of schemaStatements) {
      await client.execute(sql);
    }

    const now = new Date().toISOString();
    for (const product of products) {
      await client.execute({
        sql: `INSERT INTO "Product"
          ("id", "name", "description", "price", "imageUrl", "category", "rating", "numReviews", "countInStock", "createdAt", "updatedAt")
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT("id") DO UPDATE SET
            "name" = excluded."name",
            "description" = excluded."description",
            "price" = excluded."price",
            "imageUrl" = excluded."imageUrl",
            "category" = excluded."category",
            "rating" = excluded."rating",
            "numReviews" = excluded."numReviews",
            "countInStock" = excluded."countInStock",
            "updatedAt" = excluded."updatedAt"`,
        args: [
          product.id,
          product.name,
          product.description,
          product.price,
          product.imageUrl,
          product.category,
          product.rating,
          product.numReviews,
          product.countInStock,
          now,
          now,
        ],
      });
    }

    console.log(`Prepared Turso schema and seeded ${products.length} Koda catalogue products.`);
  } finally {
    client.close();
  }
}

main().catch((error) => {
  console.error('Remote database setup failed:', error);
  process.exitCode = 1;
});
