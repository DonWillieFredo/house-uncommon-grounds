import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { products } from '../drizzle/schema.ts';
import 'dotenv/config';

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL is not set in environment variables');
  process.exit(1);
}

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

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
  },
  {
    name: 'Panama Geisha',
    description: 'An exotic and rare coffee with incredibly complex floral and tropical notes.',
    price: 4500, // $45.00 - Premium pricing for specialty geisha
    image: '🏆',
    roastLevel: 'light',
    origin: 'Panama',
    process: 'Washed',
    altitude: '1600-1800m',
    notes: JSON.stringify(['Jasmine', 'Mango', 'Peach', 'Honeysuckle']),
    flavorProfile: JSON.stringify(['floral', 'tropical', 'complex']),
    inventory: 30,
    active: 1
  },
  {
    name: 'Brazil Yellow Bourbon',
    description: 'Sweet and creamy with notes of peanut brittle and caramel.',
    price: 1900,
    image: '🥜',
    roastLevel: 'medium',
    origin: 'Brazil',
    process: 'Natural',
    altitude: '1000-1200m',
    notes: JSON.stringify(['Peanut Brittle', 'Caramel', 'Brown Sugar']),
    flavorProfile: JSON.stringify(['sweet', 'nutty', 'creamy']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Peru Cajamarca',
    description: 'Smooth and sweet with a clean finish and mild acidity.',
    price: 2100,
    image: '⛰️',
    roastLevel: 'medium',
    origin: 'Peru',
    process: 'Washed',
    altitude: '1300-1800m',
    notes: JSON.stringify(['Apple', 'Honey', 'Cocoa']),
    flavorProfile: JSON.stringify(['fruity', 'sweet', 'mild']),
    inventory: 100,
    active: 1
  },
  {
    name: 'Cold Brew Blend',
    description: 'Specially crafted for cold brewing with bold chocolate and caramel notes.',
    price: 2000,
    image: '🧊',
    roastLevel: 'medium-dark',
    origin: 'Blend',
    process: 'Various',
    altitude: 'Various',
    notes: JSON.stringify(['Dark Chocolate', 'Caramel', 'Vanilla']),
    flavorProfile: JSON.stringify(['bold', 'sweet', 'cold-brew']),
    inventory: 120,
    active: 1
  },
  {
    name: 'Espresso Roast',
    description: 'Rich and intense with a creamy body, perfect for espresso and milk drinks.',
    price: 2100,
    image: '💪',
    roastLevel: 'dark',
    origin: 'Blend',
    process: 'Various',
    altitude: 'Various',
    notes: JSON.stringify(['Dark Chocolate', 'Molasses', 'Roasted Nuts']),
    flavorProfile: JSON.stringify(['bold', 'rich', 'intense']),
    inventory: 150,
    active: 1
  }
];

async function seed() {
  console.log('🌱 Seeding products...\n');

  try {
    // Check if products already exist
    const existingProducts = await db.select().from(products);

    if (existingProducts.length > 0) {
      console.log(`⚠️  Found ${existingProducts.length} existing products.`);
      console.log('   To re-seed, first delete existing products or use a fresh database.\n');

      // Show existing products
      console.log('Existing products:');
      existingProducts.forEach(p => {
        console.log(`   - ${p.name} ($${(p.price / 100).toFixed(2)})`);
      });

      process.exit(0);
    }

    // Insert products
    let count = 0;
    for (const product of coffeeProducts) {
      await db.insert(products).values(product);
      count++;
      console.log(`✓ ${count}/${coffeeProducts.length} Added: ${product.name} ($${(product.price / 100).toFixed(2)})`);
    }

    console.log(`\n✅ Successfully seeded ${count} products!`);
    console.log('\nProduct Summary:');
    console.log(`   Light Roast: ${coffeeProducts.filter(p => p.roastLevel === 'light').length}`);
    console.log(`   Medium Roast: ${coffeeProducts.filter(p => p.roastLevel === 'medium' || p.roastLevel === 'medium-dark').length}`);
    console.log(`   Dark Roast: ${coffeeProducts.filter(p => p.roastLevel === 'dark').length}`);
    console.log(`   Price Range: $${Math.min(...coffeeProducts.map(p => p.price)) / 100} - $${Math.max(...coffeeProducts.map(p => p.price)) / 100}`);

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding products:', error.message);
    throw error;
  }
}

seed().catch((error) => {
  console.error('Error seeding products:', error);
  process.exit(1);
});
