import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Coffee, ShoppingCart, Menu, X } from 'lucide-react';
import { useLocation } from 'wouter';
import { useCart } from '@/contexts/CartContext';
import CartDrawer from './CartDrawer';
import { Badge } from '@/components/ui/badge';

export default function Navigation() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems } = useCart();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '#about', label: 'About' },
    { href: '#locations', label: 'Locations' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[var(--deep-roast)] text-[var(--cream)] shadow-lg">
        <div className="container">
          <div className="flex justify-between items-center h-16">
            <button 
              onClick={() => setLocation('/')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <Coffee className="w-8 h-8" />
              <span className="font-serif text-xl font-bold hidden sm:inline">
                House of Uncommon Grounds
              </span>
              <span className="font-serif text-xl font-bold sm:hidden">
                Uncommon Grounds
              </span>
            </button>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    if (link.href.startsWith('#')) {
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setLocation(link.href);
                    }
                  }}
                  className={`hover:text-[var(--terracotta)] transition-colors ${
                    location === link.href ? 'text-[var(--terracotta)]' : ''
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => setCartOpen(true)}
                className="relative"
              >
                <Button variant="default" className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart
                  {totalItems > 0 && (
                    <Badge className="ml-2 bg-[var(--forest-green)] hover:bg-[var(--forest-green)]">
                      {totalItems}
                    </Badge>
                  )}
                </Button>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2"
              >
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-[var(--terracotta)] h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {totalItems}
                  </Badge>
                )}
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    if (link.href.startsWith('#')) {
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setLocation(link.href);
                    }
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-2 hover:text-[var(--terracotta)] ${
                    location === link.href ? 'text-[var(--terracotta)]' : ''
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16" />

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
