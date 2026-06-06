import { Mail, MapPin, Phone, Share2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-8 border-t border-zinc-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 text-2xl font-serif text-white font-bold">
              <ShoppingBag className="h-8 w-8 text-primary" />
              <span>Matir Porosh</span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              A platform built with love for the traditional earthen craft of Bangladesh. Directly from the artisan to your door.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span>01700-000000</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@matirposhara.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6 font-serif">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/story" className="hover:text-primary transition-colors">Artisan Story</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link to="/return-policy" className="hover:text-primary transition-colors">Return Policy</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6 font-serif">Categories</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/kitchen" className="hover:text-primary transition-colors">Kitchenware</Link></li>
              <li><Link to="/decor" className="hover:text-primary transition-colors">Home Decor</Link></li>
              <li><Link to="/garden" className="hover:text-primary transition-colors">Garden</Link></li>
              <li><Link to="/lighting" className="hover:text-primary transition-colors">Lighting</Link></li>
              <li><Link to="/gifts" className="hover:text-primary transition-colors">Gifts</Link></li>
              <li><Link to="/story" className="hover:text-primary transition-colors">Traditional Collection</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6 font-serif">Newsletter</h3>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
              Subscribe to get updates on new products and offers.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500 h-12 focus-visible:ring-primary"
              />
              <Button type="submit" className="w-full h-12 font-bold text-md">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-zinc-800 text-sm text-zinc-500 gap-4 text-center md:text-left">
          <span>© 2025 Matir Porosh. All rights reserved.</span>
          <span className="flex items-center gap-2">Made in Bangladesh, with love</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
