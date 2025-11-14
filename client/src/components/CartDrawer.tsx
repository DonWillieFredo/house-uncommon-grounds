import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useLocation } from 'wouter';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const [, setLocation] = useLocation();

  const handleCheckout = () => {
    onClose();
    setLocation('/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-[var(--terracotta)]" />
            <h2 className="text-2xl font-bold text-[var(--deep-roast)] font-serif">
              Shopping Cart
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-[var(--slate-gray)] hover:text-[var(--deep-roast)] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-[var(--slate-gray)] mb-4 opacity-50" />
              <p className="text-[var(--slate-gray)] text-lg mb-2">Your cart is empty</p>
              <p className="text-[var(--slate-gray)] text-sm mb-6">Add some delicious coffee to get started!</p>
              <Button 
                onClick={() => {
                  onClose();
                  setLocation('/shop');
                }}
                className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90"
              >
                Browse Coffee
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-[var(--cream)] rounded-lg p-4">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-[var(--golden-honey)] to-[var(--terracotta)] rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
                      {item.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[var(--deep-roast)] mb-1 truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[var(--slate-gray)] mb-2">
                        {item.grind && <span className="capitalize">{item.grind.replace('-', ' ')}</span>}
                        {item.grind && item.size && ' · '}
                        {item.size}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-white rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[var(--cream)] rounded transition-colors"
                          >
                            <Minus className="w-4 h-4 text-[var(--deep-roast)]" />
                          </button>
                          <span className="w-8 text-center font-semibold text-[var(--deep-roast)]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[var(--cream)] rounded transition-colors"
                          >
                            <Plus className="w-4 h-4 text-[var(--deep-roast)]" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[var(--deep-roast)]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="mt-3 text-sm text-[var(--terracotta)] hover:text-[var(--deep-roast)] transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between items-center text-lg">
              <span className="text-[var(--slate-gray)]">Subtotal ({totalItems} items)</span>
              <span className="font-bold text-[var(--deep-roast)] text-2xl">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <Button 
              size="lg" 
              className="w-full bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90 text-lg py-6"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
            <button
              onClick={onClose}
              className="w-full text-center text-[var(--slate-gray)] hover:text-[var(--deep-roast)] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
