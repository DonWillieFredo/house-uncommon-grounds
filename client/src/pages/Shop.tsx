import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { products, Product } from '@/lib/products';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, Filter } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Shop() {
  const { addToCart } = useCart();
  const [roastFilter, setRoastFilter] = useState<string>('all');
  const [flavorFilter, setFlavorFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [grind, setGrind] = useState('whole-bean');
  const [size, setSize] = useState('12oz');

  const filteredProducts = products.filter(product => {
    if (roastFilter !== 'all' && product.roastLevel !== roastFilter) return false;
    if (flavorFilter !== 'all' && product.flavorProfile !== flavorFilter) return false;
    return true;
  });

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: `${product.id}-${grind}-${size}`,
      name: product.name,
      price: product.price,
      image: product.image,
      notes: product.notes.join(', '),
      grind,
      size
    });
    toast.success(`${product.name} added to cart!`);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      {/* Header */}
      <div className="bg-[var(--deep-roast)] text-[var(--cream)] py-16">
        <div className="container">
          <h1 className="text-5xl font-bold font-serif mb-4">Our Roasts</h1>
          <p className="text-xl opacity-90">Discover exceptional coffees from around the world</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b">
        <div className="container py-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-[var(--slate-gray)]" />
              <span className="font-semibold text-[var(--deep-roast)]">Filter by:</span>
            </div>
            
            <Select value={roastFilter} onValueChange={setRoastFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Roast Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roasts</SelectItem>
                <SelectItem value="light">Light Roast</SelectItem>
                <SelectItem value="medium">Medium Roast</SelectItem>
                <SelectItem value="dark">Dark Roast</SelectItem>
              </SelectContent>
            </Select>

            <Select value={flavorFilter} onValueChange={setFlavorFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Flavor Profile" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Flavors</SelectItem>
                <SelectItem value="fruity">Fruity & Floral</SelectItem>
                <SelectItem value="balanced">Sweet & Balanced</SelectItem>
                <SelectItem value="chocolaty">Rich & Chocolaty</SelectItem>
              </SelectContent>
            </Select>

            <div className="ml-auto text-sm text-[var(--slate-gray)]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <Card 
              key={product.id} 
              className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-none bg-white cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="h-48 bg-gradient-to-br from-[var(--golden-honey)] to-[var(--terracotta)] flex items-center justify-center text-8xl">
                {product.image}
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold text-[var(--deep-roast)] font-serif">
                    {product.name}
                  </h3>
                  <Badge variant="outline" className="capitalize">
                    {product.roastLevel}
                  </Badge>
                </div>
                <p className="text-[var(--terracotta)] font-medium mb-3">
                  {product.notes.join(' · ')}
                </p>
                <p className="text-[var(--slate-gray)] text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-[var(--deep-roast)]">${product.price}</span>
                  <Button 
                    className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-[var(--deep-roast)] font-serif mb-2">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-[var(--terracotta)] font-medium text-lg">
                    {selectedProduct.notes.join(' · ')}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="text-[var(--slate-gray)] hover:text-[var(--deep-roast)]"
                >
                  ✕
                </button>
              </div>

              <div className="h-64 bg-gradient-to-br from-[var(--golden-honey)] to-[var(--terracotta)] flex items-center justify-center text-9xl rounded-lg mb-6">
                {selectedProduct.image}
              </div>

              <p className="text-[var(--slate-gray)] mb-6">{selectedProduct.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-[var(--cream)] rounded-lg">
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Origin</p>
                  <p className="font-semibold text-[var(--deep-roast)]">{selectedProduct.origin}</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Roast Level</p>
                  <p className="font-semibold text-[var(--deep-roast)] capitalize">{selectedProduct.roastLevel}</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Process</p>
                  <p className="font-semibold text-[var(--deep-roast)]">{selectedProduct.process}</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--slate-gray)]">Altitude</p>
                  <p className="font-semibold text-[var(--deep-roast)]">{selectedProduct.altitude}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-[var(--deep-roast)] mb-2">
                    Grind
                  </label>
                  <Select value={grind} onValueChange={setGrind}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whole-bean">Whole Bean</SelectItem>
                      <SelectItem value="espresso">Espresso</SelectItem>
                      <SelectItem value="drip">Drip</SelectItem>
                      <SelectItem value="french-press">French Press</SelectItem>
                      <SelectItem value="pour-over">Pour Over</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[var(--deep-roast)] mb-2">
                    Size
                  </label>
                  <Select value={size} onValueChange={setSize}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12oz">12 oz - ${selectedProduct.price}</SelectItem>
                      <SelectItem value="2lb">2 lb - ${Math.round(selectedProduct.price * 2.5)}</SelectItem>
                      <SelectItem value="5lb">5 lb - ${Math.round(selectedProduct.price * 5.5)}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-3xl font-bold text-[var(--deep-roast)]">
                  ${selectedProduct.price}
                </span>
                <Button 
                  size="lg"
                  className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
                  onClick={() => handleAddToCart(selectedProduct)}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
