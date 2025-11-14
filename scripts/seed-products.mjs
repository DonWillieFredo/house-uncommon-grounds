import { drizzle } from 'drizzle-orm/mysql2';
import { products } from '../drizzle/schema.js';
import 'dotenv/config';

const db = drizzle(process.env.DATABASE_URL);

const coffeeProducts = [
  {
    name: 'Midnight Bloom Espresso',
    description: 'A bold and complex blend, perfect for starting your day or as a rich after-dinner treat.',
    price: 2200, // $22.00 in cents
    image: '🌙',
    roastLevel: 'dark',
    origin: 'Brazil & Colombia',
    process: 'Natural',
    altitude: '1200-1400m',
    notes: JSON.stringify(['Dark Chocolate', 'Ripe Cherry', 'Toasted Almond']),
    flavorProfile: JSON.stringify(['chocolate', 'fruity', 'nutty']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Ethiopia Yirgacheffe Gedeb',
    description: 'A vibrant and floral coffee with a tea-like body and bright citrus acidity.',
    price: 2400,
    image: '🌸',
    roastLevel: 'light',
    origin: 'Ethiopia',
    process: 'Washed',
    altitude: '1800-2200m',
    notes: JSON.stringify(['Jasmine', 'Lemon Candy', 'Bergamot']),
    flavorProfile: JSON.stringify(['floral', 'citrus', 'tea-like']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Guatemala Antigua Reserve',
    description: 'Smooth and balanced with a sweet finish that lingers on the palate.',
    price: 2000,
    image: '🏔️',
    roastLevel: 'medium',
    origin: 'Guatemala',
    process: 'Washed',
    altitude: '1500-1700m',
    notes: JSON.stringify(['Caramel', 'Hazelnut', 'Brown Sugar']),
    flavorProfile: JSON.stringify(['sweet', 'nutty', 'balanced']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Kenya AA Nyeri',
    description: 'Complex and juicy with a wine-like acidity and fruity sweetness.',
    price: 2600,
    image: '🍇',
    roastLevel: 'light',
    origin: 'Kenya',
    process: 'Washed',
    altitude: '1600-1800m',
    notes: JSON.stringify(['Blackcurrant', 'Grapefruit', 'Wine']),
    flavorProfile: JSON.stringify(['fruity', 'bright', 'complex']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Colombia Huila Supremo',
    description: 'A classic Colombian coffee with bright citrus notes and chocolate undertones.',
    price: 2100,
    image: '🍊',
    roastLevel: 'medium',
    origin: 'Colombia',
    process: 'Washed',
    altitude: '1700-1900m',
    notes: JSON.stringify(['Orange', 'Milk Chocolate', 'Honey']),
    flavorProfile: JSON.stringify(['citrus', 'chocolate', 'balanced']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Sumatra Mandheling',
    description: 'Full-bodied and earthy with a syrupy mouthfeel and low acidity.',
    price: 2300,
    image: '🌿',
    roastLevel: 'dark',
    origin: 'Indonesia',
    process: 'Wet-hulled',
    altitude: '1100-1500m',
    notes: JSON.stringify(['Earth', 'Cedar', 'Dark Cocoa']),
    flavorProfile: JSON.stringify(['earthy', 'herbal', 'full-bodied']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Costa Rica Tarrazu',
    description: 'Clean and crisp with a honey sweetness and nutty finish.',
    price: 2200,
    image: '🍯',
    roastLevel: 'medium',
    origin: 'Costa Rica',
    process: 'Honey',
    altitude: '1200-1700m',
    notes: JSON.stringify(['Honey', 'Almond', 'Citrus']),
    flavorProfile: JSON.stringify(['sweet', 'nutty', 'clean']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Rwanda Bourbon',
    description: 'Sweet and creamy with bright berry notes and a smooth finish.',
    price: 2500,
    image: '🍓',
    roastLevel: 'light',
    origin: 'Rwanda',
    process: 'Washed',
    altitude: '1700-2000m',
    notes: JSON.stringify(['Strawberry', 'Vanilla', 'Cream']),
    flavorProfile: JSON.stringify(['fruity', 'sweet', 'creamy']),
    inventory: 100,
    active: 1
  },
  {
    name: 'House Blend',
    description: 'Our signature blend, perfectly balanced for everyday enjoyment.',
    price: 1800,
    image: '☕',
    roastLevel: 'medium',
    origin: 'Blend',
    process: 'Various',
    altitude: 'Various',
    notes: JSON.stringify(['Chocolate', 'Caramel', 'Nuts']),
    flavorProfile: JSON.stringify(['balanced', 'smooth', 'approachable']),
    inventory: 150,
    active: 1
  },
  {
    name: 'Decaf Colombia',
    description: 'All the flavor without the caffeine. Swiss Water Process decaf.',
    price: 2000,
    image: '🌙',
    roastLevel: 'medium',
    origin: 'Colombia',
    process: 'Swiss Water Decaf',
    altitude: '1400-1800m',
    notes: JSON.stringify(['Chocolate', 'Caramel', 'Smooth']),
    flavorProfile: JSON.stringify(['balanced', 'smooth', 'decaf']),
    inventory: 80,
    active: 1
  }
];

async function seed() {
  console.log('Seeding products...');
  
  for (const product of coffeeProducts) {
    await db.insert(products).values(product);
    console.log(`✓ Added: ${product.name}`);
  }
  
  console.log('✓ Seeding complete!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Error seeding products:', error);
  process.exit(1);
});
