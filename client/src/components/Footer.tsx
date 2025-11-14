export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-[var(--deep-roast)] text-[var(--cream)] border-t border-white/10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="/shop" className="hover:text-[var(--terracotta)]">Our Roasts</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Subscriptions</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Equipment</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Gift Cards</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:text-[var(--terracotta)]">About Us</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Wholesale</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Careers</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:text-[var(--terracotta)]">Contact</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">FAQ</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:text-[var(--terracotta)]">Instagram</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Facebook</a></li>
              <li><a href="#" className="hover:text-[var(--terracotta)]">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-sm opacity-60 pt-8 border-t border-white/10">
          <p>© 2025 House of Uncommon Grounds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
