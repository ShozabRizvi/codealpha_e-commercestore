import Database from 'better-sqlite3';
import path from 'path';

const products = [
  {
    name: 'XIST Quantum Core v1',
    description: 'High-performance quantum processor with integrated neural networking capabilities. Designed for advanced AI workloads and secure encrypted communications.',
    price: 899.99,
    imageUrl: 'https://picsum.photos/seed/quantum/400/300',
    category: 'Processors',
    rating: 4.8,
    numReviews: 42,
    countInStock: 15
  },
  {
    name: 'Neural Interface Headset',
    description: 'Direct brain-to-machine interface for seamless thought-based coding and environment control.',
    price: 1249.00,
    imageUrl: 'https://picsum.photos/seed/neural/400/300',
    category: 'Peripherals',
    rating: 4.5,
    numReviews: 18,
    countInStock: 8
  },
  {
    name: 'Haptic Feedback Gloves',
    description: 'Tactile gloves for virtual manipulation of 3D objects and code structure visualization in VR.',
    price: 299.50,
    imageUrl: 'https://picsum.photos/seed/haptic/400/300',
    category: 'VR Accessories',
    rating: 4.2,
    numReviews: 55,
    countInStock: 30
  },
  {
    name: 'Titanium Mechanical Keyboard',
    description: 'Aerospace-grade titanium chassis with custom linear switches and holographic keycaps.',
    price: 450.00,
    imageUrl: 'https://picsum.photos/seed/titanium/400/300',
    category: 'Keyboards',
    rating: 4.9,
    numReviews: 120,
    countInStock: 5
  },
  {
    name: 'AI-Assisted Debugging Drone',
    description: 'Physical drone companion that hovers and projects holographic debug logs and architecture diagrams.',
    price: 799.00,
    imageUrl: 'https://picsum.photos/seed/drone/400/300',
    category: 'Companions',
    rating: 4.6,
    numReviews: 34,
    countInStock: 12
  },
  {
    name: 'Zero-Latency Cyberdeck',
    description: 'Portable, ultra-rugged cyberdeck for field operations and penetration testing.',
    price: 1899.99,
    imageUrl: 'https://picsum.photos/seed/cyberdeck/400/300',
    category: 'Systems',
    rating: 4.7,
    numReviews: 22,
    countInStock: 3
  },
  {
    name: 'Retinal Display Lenses',
    description: 'Smart contact lenses that overlay AR interfaces and IDE environments directly onto your vision.',
    price: 599.99,
    imageUrl: 'https://picsum.photos/seed/retinal/400/300',
    category: 'Wearables',
    rating: 4.4,
    numReviews: 89,
    countInStock: 25
  },
  {
    name: 'Optic Fiber Node Router',
    description: 'Next-gen routing node capable of handling terabit-per-second local network speeds.',
    price: 349.99,
    imageUrl: 'https://picsum.photos/seed/router/400/300',
    category: 'Networking',
    rating: 4.8,
    numReviews: 67,
    countInStock: 40
  }
];

function generateUUID() {
    let dt = new Date().getTime();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        let r = (dt + Math.random()*16)%16 | 0;
        dt = Math.floor(dt/16);
        return (c=='x' ? r : (r&0x3|0x8)).toString(16);
    });
}

async function main() {
  console.log('Seeding database using better-sqlite3...');
  
  const dbPath = path.resolve(process.cwd(), 'dev.db');
  const db = new Database(dbPath);

  // Clear existing products and orders (simplistic clear)
  db.prepare('DELETE FROM "OrderItem"').run();
  db.prepare('DELETE FROM "Order"').run();
  db.prepare('DELETE FROM "Product"').run();

  const insert = db.prepare(`
    INSERT INTO "Product" (id, name, description, price, imageUrl, category, rating, numReviews, countInStock, updatedAt)
    VALUES (@id, @name, @description, @price, @imageUrl, @category, @rating, @numReviews, @countInStock, @updatedAt)
  `);

  const insertMany = db.transaction((products) => {
    for (const p of products) {
      insert.run({
        id: generateUUID(),
        name: p.name,
        description: p.description,
        price: p.price,
        imageUrl: p.imageUrl,
        category: p.category,
        rating: p.rating,
        numReviews: p.numReviews,
        countInStock: p.countInStock,
        updatedAt: new Date().toISOString()
      });
    }
  });

  insertMany(products);

  console.log('Seeding completed. Added 8 sample products.');
}

main().catch(console.error);
