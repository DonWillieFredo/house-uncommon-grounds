export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  notes: string[];
  description: string;
  origin: string;
  roastLevel: 'light' | 'medium' | 'dark';
  process: string;
  altitude: string;
  varietal: string;
  flavorProfile: 'fruity' | 'balanced' | 'chocolaty';
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Midnight Bloom Espresso',
    price: 22,
    image: '🌙',
    notes: ['Dark Chocolate', 'Ripe Cherry', 'Toasted Almond'],
    description: 'A bold and complex blend, perfect for starting your day or as a rich after-dinner treat.',
    origin: 'Brazil & Colombia',
    roastLevel: 'dark',
    process: 'Natural',
    altitude: '1200-1400m',
    varietal: 'Bourbon, Caturra',
    flavorProfile: 'chocolaty'
  },
  {
    id: '2',
    name: 'Ethiopia Yirgacheffe Gedeb',
    price: 24,
    image: '🌸',
    notes: ['Jasmine', 'Lemon Candy', 'Bergamot'],
    description: 'A vibrant and floral coffee with a tea-like body and bright citrus acidity.',
    origin: 'Ethiopia',
    roastLevel: 'light',
    process: 'Washed',
    altitude: '1900-2100m',
    varietal: 'Heirloom',
    flavorProfile: 'fruity'
  },
  {
    id: '3',
    name: 'Guatemala Antigua Reserve',
    price: 20,
    image: '🏔️',
    notes: ['Caramel', 'Hazelnut', 'Brown Sugar'],
    description: 'Smooth and balanced with a sweet finish that lingers on the palate.',
    origin: 'Guatemala',
    roastLevel: 'medium',
    process: 'Washed',
    altitude: '1500-1700m',
    varietal: 'Bourbon',
    flavorProfile: 'balanced'
  },
  {
    id: '4',
    name: 'Kenya AA Nyeri',
    price: 26,
    image: '🍇',
    notes: ['Blackcurrant', 'Grapefruit', 'Wine'],
    description: 'Complex and juicy with a wine-like acidity and fruity sweetness.',
    origin: 'Kenya',
    roastLevel: 'light',
    process: 'Washed',
    altitude: '1700-1900m',
    varietal: 'SL28, SL34',
    flavorProfile: 'fruity'
  },
  {
    id: '5',
    name: 'Colombia Huila Supremo',
    price: 21,
    image: '🍊',
    notes: ['Orange', 'Milk Chocolate', 'Honey'],
    description: 'A classic Colombian coffee with bright citrus notes and chocolate undertones.',
    origin: 'Colombia',
    roastLevel: 'medium',
    process: 'Washed',
    altitude: '1700-2000m',
    varietal: 'Caturra, Castillo',
    flavorProfile: 'balanced'
  },
  {
    id: '6',
    name: 'Sumatra Mandheling',
    price: 23,
    image: '🌿',
    notes: ['Earth', 'Cedar', 'Dark Cocoa'],
    description: 'Full-bodied and earthy with a syrupy mouthfeel and low acidity.',
    origin: 'Indonesia',
    roastLevel: 'dark',
    process: 'Wet-hulled',
    altitude: '1100-1300m',
    varietal: 'Typica, Catimor',
    flavorProfile: 'chocolaty'
  },
  {
    id: '7',
    name: 'Costa Rica Tarrazu',
    price: 22,
    image: '🍯',
    notes: ['Honey', 'Almond', 'Citrus'],
    description: 'Clean and crisp with a honey sweetness and nutty finish.',
    origin: 'Costa Rica',
    roastLevel: 'medium',
    process: 'Honey',
    altitude: '1600-1800m',
    varietal: 'Caturra, Catuai',
    flavorProfile: 'balanced'
  },
  {
    id: '8',
    name: 'Rwanda Bourbon',
    price: 25,
    image: '🍓',
    notes: ['Strawberry', 'Vanilla', 'Cream'],
    description: 'Sweet and creamy with bright berry notes and a smooth finish.',
    origin: 'Rwanda',
    roastLevel: 'light',
    process: 'Washed',
    altitude: '1700-2000m',
    varietal: 'Red Bourbon',
    flavorProfile: 'fruity'
  },
  {
    id: '9',
    name: 'House Blend',
    price: 18,
    image: '☕',
    notes: ['Chocolate', 'Caramel', 'Nuts'],
    description: 'Our signature blend, perfectly balanced for everyday enjoyment.',
    origin: 'Multi-origin',
    roastLevel: 'medium',
    process: 'Various',
    altitude: '1200-1800m',
    varietal: 'Blend',
    flavorProfile: 'balanced'
  },
  {
    id: '10',
    name: 'Decaf Colombia',
    price: 20,
    image: '🌙',
    notes: ['Chocolate', 'Caramel', 'Smooth'],
    description: 'All the flavor without the caffeine. Swiss Water Process decaf.',
    origin: 'Colombia',
    roastLevel: 'medium',
    process: 'Swiss Water Decaf',
    altitude: '1500-1700m',
    varietal: 'Caturra',
    flavorProfile: 'balanced'
  }
];
