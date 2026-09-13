export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  sizes: string[];
  stock?: Record<string, number>;
  image: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Heavyweight Cotton T-Shirt',
    price: 45.00,
    description: 'A structured, relaxed fit cut from heavy 7oz carded cotton for a substantial drape.',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 5, 'M': 0, 'L': 2, 'XL': 10 },
    image: '/tshirt.jpg'
  },
  {
    id: '2',
    name: 'Selvedge Straight Jeans',
    price: 180.00,
    description: 'Constructed from Japanese raw selvedge denim. Mid-rise, straight leg, unwashed.',
    sizes: ['28', '30', '32', '34'],
    stock: { '28': 2, '30': 5, '32': 0, '34': 1 },
    image: '/jeans.jpg'
  },
  {
    id: '3',
    name: 'Minimalist Wool Overcoat',
    price: 350.00,
    description: 'A cleanly tailored topcoat crafted from a rich wool blend. Unstructured shoulder, concealed placket.',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 1, 'M': 1, 'L': 1, 'XL': 0 },
    image: '/overcoat.jpg'
  },
  {
    id: '4',
    name: 'Pleated Trousers',
    price: 210.00,
    description: 'High-waisted trousers with a single pleat and subtle taper. Woven in a versatile worsted wool.',
    sizes: ['28', '30', '32', '34'],
    stock: { '28': 0, '30': 0, '32': 3, '34': 4 },
    image: '/trousers.jpg'
  },
  {
    id: '5',
    name: 'Oxford Button-Down',
    price: 120.00,
    description: 'The definitive Oxford shirt. Soft collar roll, mother-of-pearl buttons, and a clean classic fit.',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 10, 'M': 15, 'L': 5, 'XL': 0 },
    image: '/oxford.jpg'
  },
  {
    id: '6',
    name: 'Cashmere Crewneck',
    price: 280.00,
    description: 'A plush, fine-gauge cashmere sweater. Ribbed cuffs and hem, designed for effortless layering.',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 2, 'M': 0, 'L': 0, 'XL': 1 },
    image: '/crewneck.jpg'
  }
];
