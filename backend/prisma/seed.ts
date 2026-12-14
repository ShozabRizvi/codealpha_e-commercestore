import Database from 'better-sqlite3';
import path from 'node:path';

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

function main() {
  const dbPath = path.resolve(process.cwd(), 'dev.db');
  const db = new Database(dbPath);

  try {
    // Preserve existing order history. Only remove obsolete catalogue rows
    // that are not referenced by a saved order.
    const ids = products.map((product) => product.id);
    const placeholders = ids.map(() => '?').join(', ');
    db.prepare(
      `DELETE FROM "Product"
       WHERE id NOT IN (${placeholders})
       AND id NOT IN (SELECT DISTINCT productId FROM "OrderItem")`
    ).run(...ids);

    const insert = db.prepare(`
      INSERT INTO "Product"
        (id, name, description, price, imageUrl, category, rating, numReviews, countInStock, createdAt, updatedAt)
      VALUES
        (@id, @name, @description, @price, @imageUrl, @category, @rating, @numReviews, @countInStock, @createdAt, @updatedAt)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        description = excluded.description,
        price = excluded.price,
        imageUrl = excluded.imageUrl,
        category = excluded.category,
        rating = excluded.rating,
        numReviews = excluded.numReviews,
        countInStock = excluded.countInStock,
        updatedAt = excluded.updatedAt
    `);

    const now = new Date().toISOString();
    const seedProducts = db.transaction(() => {
      for (const product of products) {
        insert.run({ ...product, createdAt: now, updatedAt: now });
      }
    });

    seedProducts();
    console.log(`Seeded ${products.length} Koda catalogue products.`);
  } finally {
    db.close();
  }
}

main();
