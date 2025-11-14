import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Package, Truck } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useCart } from '@/contexts/CartContext';

export default function OrderConfirmation() {
  const [, setLocation] = useLocation();
  const { clearCart } = useCart();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Get session_id from URL
    const params = new URLSearchParams(window.location.search);
    const sid = params.get('session_id');
    if (sid) {
      setSessionId(sid);
      clearCart(); // Clear cart after successful payment
    }
  }, [clearCart]);

  const { data: order, isLoading } = trpc.orders.getOrderBySessionId.useQuery(
    { sessionId: sessionId || '' },
    { enabled: !!sessionId }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[var(--terracotta)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--deep-roast)]">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Order not found</h2>
            <p className="text-[var(--slate-gray)] mb-6">We couldn't find your order. Please check your email for confirmation.</p>
            <Button 
              onClick={() => setLocation('/')}
              className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
            >
              Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardContent className="p-12">
            <div className="text-center mb-8">
              <CheckCircle2 className="w-20 h-20 text-[var(--forest-green)] mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-[var(--deep-roast)] mb-4 font-serif">
                Order Confirmed!
              </h1>
              <p className="text-xl text-[var(--slate-gray)] mb-2">
                Thank you for your order
              </p>
              <p className="text-lg text-[var(--slate-gray)]">
                Order #{order.orderNumber}
              </p>
            </div>

            <div className="bg-[var(--cream)] rounded-lg p-6 mb-8">
              <p className="text-[var(--deep-roast)] mb-4">
                We've sent a confirmation email to <strong>{order.customerEmail}</strong>
              </p>
              <p className="text-[var(--slate-gray)] text-sm">
                Your coffee will be freshly roasted and shipped within 2-3 business days.
              </p>
            </div>

            {/* Order Details */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h2 className="text-2xl font-bold text-[var(--deep-roast)] mb-4 font-serif">Order Details</h2>
              
              <div className="space-y-4 mb-6">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-medium text-[var(--deep-roast)]">{item.productName}</p>
                      <p className="text-sm text-[var(--slate-gray)]">
                        {item.grind} • {item.size}
                      </p>
                      <p className="text-sm text-[var(--slate-gray)]">
                        Qty: {item.quantity} × ${(item.productPrice / 100).toFixed(2)}
                      </p>
                    </div>
                    <p className="font-medium text-[var(--deep-roast)]">
                      ${((item.productPrice * item.quantity) / 100).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-[var(--slate-gray)]">
                  <span>Subtotal</span>
                  <span>${(order.subtotal / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--slate-gray)]">
                  <span>Shipping</span>
                  <span>{order.shippingCost === 0 ? 'FREE' : `$${(order.shippingCost / 100).toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[var(--deep-roast)] pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>${(order.total / 100).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="border-t border-gray-200 pt-6 mb-8">
              <h3 className="text-xl font-bold text-[var(--deep-roast)] mb-3 font-serif">Shipping Address</h3>
              <div className="text-[var(--slate-gray)]">
                <p>{order.shippingFirstName} {order.shippingLastName}</p>
                <p>{order.shippingAddress}</p>
                <p>{order.shippingCity}, {order.shippingState} {order.shippingZip}</p>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-[var(--terracotta)]/10 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-[var(--deep-roast)] mb-4 font-serif flex items-center gap-2">
                <Package className="w-5 h-5" />
                What's Next?
              </h3>
              <ul className="space-y-3 text-[var(--slate-gray)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--terracotta)] font-bold">1.</span>
                  <span>We'll roast your coffee fresh to order</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--terracotta)] font-bold">2.</span>
                  <span>Your order will be carefully packaged</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--terracotta)] font-bold">3.</span>
                  <span>You'll receive a shipping notification with tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <Truck className="w-5 h-5 text-[var(--terracotta)] flex-shrink-0 mt-0.5" />
                  <span>Estimated delivery: 5-7 business days</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button 
                onClick={() => setLocation('/')}
                variant="outline"
                className="flex-1"
              >
                Return Home
              </Button>
              <Button 
                onClick={() => setLocation('/shop')}
                className="flex-1 bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
              >
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
