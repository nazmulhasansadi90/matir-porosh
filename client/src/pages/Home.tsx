import { ArrowRight, Award, CreditCard, Gift, Heart, Home as HomeIcon, Leaf, Lightbulb, Mail, PlayCircle, Quote, RefreshCcw, ShieldCheck, ShoppingBag, Sparkles, Star, Truck, Utensils } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';

interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  discount?: number;
  isNewArrival?: boolean;
  category?: string;
}

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, newRes] = await Promise.all([
          api.get('/products?featured=true'),
          api.get('/products?isNew=true'),
        ]);
        setFeaturedProducts(featuredRes.data);
        setNewProducts(newRes.data);
      } catch (err) {
        console.error('Error loading products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* ========================= HERO ========================= */}
      <section className="relative overflow-hidden mx-4 mt-6 rounded-[2rem] bg-gradient-to-br from-[#3a1a0a] via-[#7a2e0f] to-[#c4501a] shadow-2xl">

        {/* Static grid overlay (no animation) */}
        <div className="absolute inset-0 hero-grid-bg opacity-30 pointer-events-none"></div>

        <div className="relative z-10 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">

          {/* ---------- LEFT: Copy ---------- */}
          <div className="flex flex-col items-start text-left max-w-2xl">

            {/* Trust pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-amber-50 shadow-lg">
              <span className="h-2 w-2 rounded-full bg-amber-300"></span>
              Handcrafted in Bangladesh · Loved by 10,000+ homes
            </div>

            {/* Heading */}
            <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-lg">
              Earthen Beauty,
              <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                Soulfully Crafted.
              </span>
            </h1>

            {/* Sub */}
            <p className="mt-6 text-lg sm:text-xl text-orange-50/90 leading-relaxed max-w-xl">
              From the riverbanks of Bengal to your living room — discover{' '}
              <span className="font-semibold text-amber-200">timeless terracotta</span> shaped by hands, not machines.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button
                size="lg"
                asChild
                className="group h-14 px-8 rounded-full bg-white text-orange-800 hover:bg-amber-50 font-bold text-base shadow-xl shadow-black/20 transition-colors"
              >
                <a href="#featured">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="group h-14 px-8 rounded-full border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white hover:border-white/60 font-semibold text-base transition-colors"
              >
                <a href="#new">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Explore the Story
                </a>
              </Button>
            </div>

            {/* Stat strip */}
            <div className="mt-12 grid grid-cols-3 gap-6 w-full max-w-md border-t border-white/15 pt-6">
              <div>
                <p className="font-serif text-3xl font-bold text-white">50+</p>
                <p className="text-xs uppercase tracking-wider text-amber-200/80 mt-1">Artisans</p>
              </div>
              <div className="border-l border-white/15 pl-6">
                <p className="font-serif text-3xl font-bold text-white">200+</p>
                <p className="text-xs uppercase tracking-wider text-amber-200/80 mt-1">Products</p>
              </div>
              <div className="border-l border-white/15 pl-6">
                <p className="font-serif text-3xl font-bold text-white flex items-center gap-1">
                  4.9 <Star className="h-5 w-5 fill-amber-300 text-amber-300" />
                </p>
                <p className="text-xs uppercase tracking-wider text-amber-200/80 mt-1">Rating</p>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT: Clean framed image ---------- */}
          <div className="relative hidden md:block">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <img
                src="https://villagedecor.in/cdn/shop/files/DSC04071_1.jpg?v=1746593942"
                alt="Handcrafted terracotta"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Subtle bottom gradient for label legibility */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent"></div>

              {/* In-image label */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[11px] uppercase tracking-[0.2em] text-amber-200">Featured Craft</p>
                <p className="font-serif text-2xl font-bold mt-1">মাটির হ্যাঙ্গিং পট</p>
              </div>
            </div>

            {/* Static info card — top-left, overlapping */}
            <div className="absolute -top-4 -left-4 hidden lg:flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-black/5">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0">
                <Award className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground leading-tight">Award-winning</p>
                <p className="text-sm font-bold text-foreground leading-tight">Authentic Craft</p>
              </div>
            </div>

            {/* Static info card — bottom-right, overlapping */}
            <div className="absolute -bottom-4 -right-4 hidden lg:flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-black/5">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-rose-400 to-orange-500 flex items-center justify-center shrink-0">
                <Heart className="h-5 w-5 text-white fill-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground leading-tight">Loved by</p>
                <p className="text-sm font-bold text-foreground leading-tight">10K+ customers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom marquee strip — brand values */}
        <div className="relative z-10 border-t border-white/10 bg-black/30 overflow-hidden">
          <div className="flex w-max animate-marquee py-4">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-12 px-6 shrink-0">
                {[
                  '✦ 100% Handmade',
                  '✦ Eco-friendly Clay',
                  '✦ Free Shipping over ৳500',
                  '✦ Made in Bangladesh',
                  '✦ Empowering Rural Artisans',
                  '✦ 7-Day Easy Returns',
                  '✦ Cash on Delivery',
                ].map((txt, i) => (
                  <span key={i} className="text-sm font-medium tracking-wide text-amber-100/80 whitespace-nowrap">
                    {txt}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ======================= /HERO ======================= */}

      {/* CATEGORIES */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="h-px w-12 bg-primary/30"></span>
          <h2 className="text-3xl font-serif font-bold text-primary text-center">
            Shop by Category
          </h2>
          <span className="h-px w-12 bg-primary/30"></span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: Utensils, name: 'Kitchenware', link: '/kitchen', color: 'text-amber-600', bg: 'bg-amber-100' },
            { icon: HomeIcon, name: 'Home Decor', link: '/decor', color: 'text-rose-600', bg: 'bg-rose-100' },
            { icon: Leaf, name: 'Garden', link: '/garden', color: 'text-green-600', bg: 'bg-green-100' },
            { icon: Lightbulb, name: 'Lighting', link: '/lighting', color: 'text-yellow-600', bg: 'bg-yellow-100' },
            { icon: Gift, name: 'Gifts', link: '/gifts', color: 'text-purple-600', bg: 'bg-purple-100' },
            { icon: Sparkles, name: 'New Arrivals', link: '/new', color: 'text-blue-600', bg: 'bg-blue-100' },
          ].map((cat) => (
            <Link key={cat.name} to={cat.link} className="group block">
              <Card className="h-full transition-all duration-300 hover:shadow-md hover:border-primary/30 hover:-translate-y-1">
                <CardContent className="p-6 flex flex-col items-center justify-center gap-4">
                  <div className={`p-4 rounded-full ${cat.bg} group-hover:scale-110 transition-transform duration-300`}>
                    <cat.icon className={`h-8 w-8 ${cat.color}`} />
                  </div>
                  <span className="font-semibold text-foreground text-center">{cat.name}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* PREMIUM COLLECTIONS (NEW SECTION) */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative group overflow-hidden rounded-2xl aspect-[16/9] sm:aspect-[21/9] md:aspect-auto md:h-[350px]">
            <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1470&auto=format&fit=crop" alt="Premium Dining Set" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8">
              <span className="text-amber-400 font-medium mb-2 tracking-wider text-sm uppercase">Signature Collection</span>
              <h3 className="text-white text-3xl font-serif font-bold mb-4">The Heritage Dining</h3>
              <Button asChild variant="outline" className="w-max bg-transparent text-white border-white hover:bg-white hover:text-black">
                <Link to="/kitchen">Explore Collection <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-2xl aspect-[16/9] sm:aspect-[21/9] md:aspect-auto md:h-[350px]">
            <img src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1470&auto=format&fit=crop" alt="Aesthetic Vases" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8">
              <span className="text-orange-400 font-medium mb-2 tracking-wider text-sm uppercase">Handcrafted Decor</span>
              <h3 className="text-white text-3xl font-serif font-bold mb-4">Aesthetic Vases</h3>
              <Button asChild variant="outline" className="w-max bg-transparent text-white border-white hover:bg-white hover:text-black">
                <Link to="/decor">Shop Decor <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section id="featured" className="container mx-auto px-4 scroll-m-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Star className="h-8 w-8 text-yellow-500 fill-yellow-500" />
            <h2 className="text-3xl font-serif font-bold text-primary">Featured Products</h2>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link to="/shop">View All &rarr;</Link>
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner text="জনপ্রিয় পণ্য আনছি... একটু সবুর!" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
        <div className="mt-6 flex justify-center sm:hidden">
          <Button variant="outline" asChild className="w-full">
            <Link to="/shop">View All</Link>
          </Button>
        </div>
      </section>

      {/* NEW PRODUCTS */}
      <section id="new" className="container mx-auto px-4 scroll-m-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-blue-500 fill-blue-500/20" />
            <h2 className="text-3xl font-serif font-bold text-primary">New Arrivals</h2>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link to="/shop?sort=newest">View All &rarr;</Link>
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner text="নতুন পণ্য খুঁজে আনছি... ⌛" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
        <div className="mt-6 flex justify-center sm:hidden">
          <Button variant="outline" asChild className="w-full">
            <Link to="/shop?sort=newest">View All</Link>
          </Button>
        </div>
      </section>

      {/* OUR CRAFTSMANSHIP (NEW SECTION) */}
      <section className="bg-primary/5 py-16 mt-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Preserving the Heritage of Bengal's Clay Art
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every piece in our collection is meticulously handcrafted by skilled artisans who have inherited this timeless craft across generations. We use naturally sourced, eco-friendly clay that not only brings a piece of earth to your home but also supports a sustainable lifestyle.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-center gap-3 text-muted-foreground"><ShieldCheck className="text-primary h-5 w-5" /> 100% Authentic Handcrafted Items</li>
                <li className="flex items-center gap-3 text-muted-foreground"><Leaf className="text-primary h-5 w-5" /> Eco-friendly and Sustainable Materials</li>
                <li className="flex items-center gap-3 text-muted-foreground"><HomeIcon className="text-primary h-5 w-5" /> Empowering Local Rural Artisans</li>
              </ul>
              <div className="pt-4">
                <Button size="lg" asChild>
                  <Link to="/story">Read Our Story</Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-square sm:aspect-video lg:aspect-square overflow-hidden rounded-2xl shadow-xl">
                <img src="https://bholamritshilpa.com/wp-content/uploads/2021/01/136-1-1-300x300.png" alt="Artisan making pottery" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg hidden md:block">
                <p className="font-serif font-bold text-4xl text-primary mb-1">50+</p>
                <p className="text-muted-foreground font-medium">Partner Artisans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (NEW SECTION) */}
      <section className="container mx-auto px-4 mt-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-serif font-bold text-primary mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg">We are proud to serve thousands of happy customers who appreciate authentic craftsmanship.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Tahmina Akter", role: "Home Maker", review: "The clay dining set I ordered is absolutely stunning. The finishing is premium and it gives a wonderful earthy feel to our meals." },
            { name: "Sajid Hasan", role: "Interior Designer", review: "I always source my terracotta decor from Matir Porosh. The quality is unmatched and they always deliver in pristine condition." },
            { name: "Farhana Zaman", role: "Regular Customer", review: "Their customer service is excellent. I received a broken vase during shipping and they replaced it within 2 days with no extra charge." }
          ].map((item, idx) => (
            <Card key={idx} className="bg-white border-primary/10 shadow-md hover:shadow-lg transition-shadow relative pt-6">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/10 rotate-180" />
              <CardContent className="pt-4">
                <div className="flex gap-1 text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-muted-foreground italic mb-6 leading-relaxed">"{item.review}"</p>
                <div className="flex items-center gap-3 border-t pt-4">
                  <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* USP Section */}
      <section className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Free Delivery', desc: 'On orders over 500 BDT', color: 'text-blue-500' },
            { icon: RefreshCcw, title: 'Easy Returns', desc: '7-days return policy', color: 'text-green-500' },
            { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every product is quality tested', color: 'text-purple-500' },
            { icon: CreditCard, title: 'Secure Payment', desc: 'Cash on delivery available', color: 'text-orange-500' },
          ].map((usp) => (
            <Card key={usp.title} className="bg-muted/50 border-none shadow-sm">
              <CardContent className="p-6 text-center flex flex-col items-center">
                <div className={`p-3 rounded-full bg-background shadow-sm mb-4 ${usp.color}`}>
                  <usp.icon className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-lg mb-2">{usp.title}</h3>
                <p className="text-sm text-muted-foreground">{usp.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* NEWSLETTER (NEW SECTION) */}
      <section className="container mx-auto px-4 mt-8">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-primary-foreground relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <Mail className="h-12 w-12 mx-auto opacity-90" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Join Our Community</h2>
            <p className="text-lg opacity-90 pb-4">
              Subscribe to our newsletter to get updates on new artisan collections, exclusive offers, and behind-the-scenes stories.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus-visible:ring-white h-12"
              />
              <Button type="submit" variant="secondary" className="h-12 px-8 font-bold text-primary hover:bg-white/90">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
