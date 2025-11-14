import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useLocation } from 'wouter';
import { Lock, Truck, Package, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

export default function Checkout() {
  const { items, totalPrice } = useCart();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'overnight'>('standard');
  
  const shippingRates = {
    standard: { name: 'Standard Shipping (5-7 business days)', price: 8.00, icon: Package },
    express: { name: 'Express Shipping (2-3 business days)', price: 15.00, icon: Truck },
    overnight: { name: 'Overnight Shipping (1 business day)', price: 35.00, icon: Zap },
  };
  
  const subtotal = totalPrice;
  const shippingCost = subtotal >= 40 ? 0 : shippingRates[shippingMethod].price;
  const orderTotal = subtotal + shippingCost;

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  });

  const createCheckoutMutation = trpc.orders.createCheckoutSession.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.firstName || !formData.lastName || 
        !formData.address || !formData.city || !formData.state || !formData.zip) {
      toast.error('Please fill in all shipping information');
      return;
    }

    setIsProcessing(true);

    try {
      const checkoutItems = items.map(item => ({
        productId: parseInt(item.id),
        quantity: item.quantity,
        grind: item.grind || 'Whole Bean',
        size: item.size || '1 lb',
      }));

      const result = await createCheckoutMutation.mutateAsync({
        items: checkoutItems,
        shippingMethod,
        shippingInfo: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
        },
        customerEmail: formData.email,
      });

      if (result.url) {
        toast.success('Redirecting to secure checkout...');
        // Open Stripe Checkout in new tab
        window.open(result.url, '_blank');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast.error(error.message || 'Failed to create checkout session');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Your cart is empty</h2>
            <p className="text-[var(--slate-gray)] mb-6">Add some coffee to your cart before checking out.</p>
            <Button 
              onClick={() => setLocation('/shop')}
              className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
            >
              Browse Coffee
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-[var(--deep-roast)] mb-8 font-serif text-center">Checkout</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Forms */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Shipping Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Main St"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="CA"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP Code</Label>
                    <Input
                      id="zip"
                      name="zip"
                      value={formData.zip}
                      onChange={handleInputChange}
                      placeholder="12345"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Method */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Shipping Method</h2>
                <div className="space-y-3">
                  {Object.entries(shippingRates).map(([key, rate]) => {
                    const Icon = rate.icon;
                    return (
                      <label
                        key={key}
                        className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          shippingMethod === key
                            ? 'border-[var(--terracotta)] bg-[var(--terracotta)]/5'
                            : 'border-gray-200 hover:border-[var(--terracotta)]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={key}
                            checked={shippingMethod === key}
                            onChange={(e) => setShippingMethod(e.target.value as any)}
                            className="text-[var(--terracotta)]"
                          />
                          <Icon className="w-5 h-5 text-[var(--terracotta)]" />
                          <div>
                            <div className="font-medium text-[var(--deep-roast)]">{rate.name}</div>
                          </div>
                        </div>
                        <div className="font-bold text-[var(--deep-roast)]">
                          {subtotal >= 40 ? 'FREE' : `$${rate.price.toFixed(2)}`}
                        </div>
                      </label>
                    );
                  })}
                </div>
                {subtotal < 40 && (
                  <p className="text-sm text-[var(--slate-gray)] mt-4">
                    Add ${(40 - subtotal).toFixed(2)} more to qualify for free shipping!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-[var(--deep-roast)]">{item.name}</p>
                        <p className="text-sm text-[var(--slate-gray)]">
                          Qty: {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                        <p className="text-sm text-[var(--slate-gray)]">
                          {item.grind || 'Whole Bean'} • {item.size || '1 lb'}
                        </p>
                      </div>
                      <p className="font-medium text-[var(--deep-roast)]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-[var(--slate-gray)]">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--slate-gray)]">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-[var(--deep-roast)] pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>${orderTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="w-full mt-6 bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90 text-white py-6 text-lg"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock className="w-5 h-5" />
                      Proceed to Secure Payment
                    </span>
                  )}
                </Button>

                <p className="text-xs text-center text-[var(--slate-gray)] mt-4">
                  Secure checkout powered by Stripe
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
