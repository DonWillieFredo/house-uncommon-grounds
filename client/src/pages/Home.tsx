import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Coffee, MapPin, BookOpen, ChevronRight } from 'lucide-react';
import { useLocation } from 'wouter';
import { products } from '@/lib/products';
import { motion } from 'framer-motion';

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');

  const featuredCoffees = products.slice(0, 3);

  const testimonials = [
    {
      quote: 'The best coffee subscription I\'ve ever had. The quality is consistently amazing, and I love discovering new roasts.',
      author: 'Sarah L.'
    },
    {
      quote: 'House of Uncommon Grounds has completely changed my morning routine. I can\'t imagine starting my day any other way.',
      author: 'Michael B.'
    },
    {
      quote: 'The attention to detail and commitment to ethical sourcing is what keeps me coming back. This is coffee you can feel good about.',
      author: 'Emily R.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-[var(--deep-roast)] via-[#3d2418] to-[var(--forest-green)] text-[var(--cream)] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] animate-pulse"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Find the Uncommon in Your Grounds.
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Artisanal coffee for the curious palate. Roasted with passion, sourced with purpose.
          </p>
          <Button 
            size="lg" 
            className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90 text-lg px-8 py-6"
            onClick={() => setLocation('/shop')}
          >
            Explore Our Roasts
            <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </section>

      {/* Featured Roasts Section */}
      <section className="py-20 px-4 bg-[var(--cream)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[var(--deep-roast)]">
              This Season's Uncommon Finds
            </h2>
            <p className="text-[var(--slate-gray)] max-w-2xl mx-auto">
              Discover our carefully curated selection of exceptional coffees from around the world.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCoffees.map((coffee, index) => (
              <motion.div
                key={coffee.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card 
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-none bg-white cursor-pointer"
                  onClick={() => setLocation('/shop')}
                >
                  <div className="h-48 bg-gradient-to-br from-[var(--golden-honey)] to-[var(--terracotta)] flex items-center justify-center text-8xl">
                    {coffee.image}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-2xl font-bold mb-2 text-[var(--deep-roast)]">
                      {coffee.name}
                    </h3>
                    <p className="text-[var(--terracotta)] font-medium mb-3">
                      {coffee.notes.join(' · ')}
                    </p>
                    <p className="text-[var(--slate-gray)] text-sm mb-4">
                      {coffee.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-[var(--deep-roast)]">${coffee.price}</span>
                      <Button className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90">
                        Shop Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-96 bg-gradient-to-br from-[var(--forest-green)] to-[var(--deep-roast)] rounded-lg flex items-center justify-center text-9xl"
            >
              ☕
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-[var(--deep-roast)]">
                More Than Coffee, It's a Craft.
              </h2>
              <p className="text-lg text-[var(--slate-gray)] mb-6 leading-relaxed">
                At House of Uncommon Grounds, we believe that every cup of coffee tells a story. From the high-altitude farms where our beans are ethically sourced to the meticulous care we put into every small-batch roast, our passion is present in every detail.
              </p>
              <p className="text-lg text-[var(--slate-gray)] mb-8 leading-relaxed">
                We're not just making coffee; we're cultivating experiences.
              </p>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-[var(--forest-green)] text-[var(--forest-green)] hover:bg-[var(--forest-green)] hover:text-white"
              >
                Our Story
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Subscription CTA Section */}
      <section className="py-20 px-4 bg-[var(--terracotta)] text-[var(--cream)]">
        <div className="container max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Never Run Out of Your Favorite Brew.
            </h2>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Experience the convenience of freshly roasted coffee delivered to your door. Our flexible subscription plans are designed to fit your life, ensuring you always have the perfect cup on hand.
            </p>
            <Button 
              size="lg" 
              className="bg-[var(--cream)] text-[var(--terracotta)] hover:bg-[var(--cream)]/90 text-lg px-8 py-6"
            >
              Explore Subscriptions
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-4 bg-[var(--cream)]">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl font-bold text-center mb-12 text-[var(--deep-roast)]"
          >
            From Our Community
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-none bg-white shadow-md">
                  <CardContent className="p-8">
                    <p className="text-[var(--slate-gray)] italic mb-4 text-lg leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                    <p className="text-[var(--deep-roast)] font-semibold">
                      — {testimonial.author}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brewing Guides Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-[var(--deep-roast)]">
                Brew Like a Pro.
              </h2>
              <p className="text-lg text-[var(--slate-gray)] mb-8 leading-relaxed">
                The perfect cup is within your reach. Our comprehensive brewing guides provide step-by-step instructions, tips, and tricks to help you unlock the full potential of your coffee.
              </p>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-[var(--forest-green)] text-[var(--forest-green)] hover:bg-[var(--forest-green)] hover:text-white"
              >
                <BookOpen className="mr-2 w-5 h-5" />
                Learn to Brew
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-96 bg-gradient-to-br from-[var(--golden-honey)] to-[var(--terracotta)] rounded-lg flex items-center justify-center text-9xl"
            >
              📖
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-20 px-4 bg-[var(--forest-green)] text-[var(--cream)]">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Visit Us.
            </h2>
            <p className="text-lg mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Experience the heart of House of Uncommon Grounds at one of our cafes. Enjoy a perfectly crafted beverage and immerse yourself in the world of specialty coffee.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {['Downtown', 'Midtown', 'Riverside'].map((location, index) => (
              <motion.div
                key={location}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="border-none bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors">
                  <CardContent className="p-6">
                    <MapPin className="w-8 h-8 mx-auto mb-3 text-[var(--golden-honey)]" />
                    <h3 className="text-xl font-bold mb-2">{location}</h3>
                    <Button variant="ghost" className="text-[var(--cream)] hover:text-[var(--golden-honey)] hover:bg-transparent">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-[var(--deep-roast)] text-[var(--cream)]">
        <div className="container max-w-2xl text-center">
          <h3 className="font-serif text-3xl font-bold mb-4">
            Join the House.
          </h3>
          <p className="mb-6 opacity-90">
            Be the first to know about new releases, exclusive offers, and upcoming events.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
            <Button className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90 whitespace-nowrap">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
