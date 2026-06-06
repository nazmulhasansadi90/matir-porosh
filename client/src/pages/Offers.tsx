import { Clock, Gift, ShoppingBag, Tag, Truck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const deals = [
    {
        badge: '🔥 সীমিত সময়',
        title: '৫০০+ টাকায় ফ্রি ডেলিভারি!',
        desc: 'আজ থেকেই শুরু। যতক্ষণ স্টক আছে, ততক্ষণ আছে। স্টক ফুরালে দোষ আমাদের না! 😅',
        color: 'from-orange-500 to-amber-500',
        icon: Truck,
        cta: 'এখনই কিনুন',
        link: '/shop',
    },
    {
        badge: '✨ নতুন সংগ্রহ',
        title: 'নতুন মাটির পণ্য এসে গেছে!',
        desc: 'একদম তাজা মাটির গন্ধ এখনো আছে। কারিগর মামা রাত জেগে বানিয়েছেন।',
        color: 'from-blue-500 to-indigo-500',
        icon: Zap,
        cta: 'দেখুন',
        link: '/new',
    },
    {
        badge: '🎁 উপহার বিশেষ',
        title: 'প্রিয়জনকে দিন মাটির উপহার!',
        desc: 'দামি iPhone না, একটা হাতে তৈরি মাটির হাড়ি দিন। সবাই বলবে "বাহ, ভিন্নধর্মী!" 🎨',
        color: 'from-purple-500 to-pink-500',
        icon: Gift,
        cta: 'গিফট দেখুন',
        link: '/gifts',
    },
];

const Offers = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-5xl block mb-4">🏷️</span>
                <h1 className="font-serif text-4xl font-bold text-primary mb-4">বিশেষ অফার</h1>
                <p className="text-muted-foreground text-lg">
                    ডিসকাউন্ট, অফার আর ধামাকা ডিল — সব এক জায়গায়!
                    তবে দ্রুত করুন, স্টক ফুরিয়ে গেলে কাঁদলেও লাভ নেই 😭
                </p>
            </div>

            {/* Top offer banner */}
            <div className="bg-gradient-to-r from-primary to-amber-500 rounded-3xl p-8 md:p-12 text-white text-center mb-12 relative overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
                <div className="relative z-10">
                    <Badge className="bg-white/20 text-white border-white/30 mb-4 text-sm px-4 py-1">
                        🔥 এখনই শেষ হয়ে যাচ্ছে!
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                        ৫০০ টাকার বেশি কিনলে<br />ডেলিভারি একদম ফ্রি! 🚚
                    </h2>
                    <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                        হ্যাঁ, ঠিকই পড়েছেন। শিপিং চার্জ শূন্য টাকা, জিরো, ZERO!
                        আমরা পাগল হইনি — এটা সত্যিকারের অফার!
                    </p>
                    <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90 font-bold text-lg h-14 px-10 rounded-full shadow-lg">
                        <Link to="/shop">
                            <ShoppingBag className="mr-2 h-5 w-5" />
                            কেনাকাটা শুরু করুন
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Offer cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {deals.map((deal) => (
                    <Card key={deal.title} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className={`bg-gradient-to-br ${deal.color} p-6 text-white`}>
                            <Badge className="bg-white/20 text-white border-white/30 text-xs mb-3">
                                {deal.badge}
                            </Badge>
                            <deal.icon className="h-10 w-10 mb-3 opacity-90" />
                            <h3 className="font-serif font-bold text-xl mb-2">{deal.title}</h3>
                        </div>
                        <CardContent className="p-5">
                            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{deal.desc}</p>
                            <Button asChild className="w-full rounded-full">
                                <Link to={deal.link}>{deal.cta}</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Promo code section */}
            <div className="bg-muted/50 rounded-3xl p-8 text-center border-2 border-dashed border-primary/20">
                <Tag className="h-10 w-10 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-serif font-bold mb-3">প্রমো কোড আছে?</h2>
                <p className="text-muted-foreground mb-4">
                    চেকআউটের সময় প্রমো কোড দিন। কোড না থাকলে ভাই, আমরা কী করব?
                    <br />
                    <span className="text-xs italic">(প্রমো কোড পেতে আমাদের ফেসবুক পেজ ফলো করুন!)</span>
                </p>
                <div className="flex justify-center gap-3 flex-wrap">
                    <Button asChild size="lg" className="rounded-full">
                        <Link to="/shop">
                            <Clock className="mr-2 h-4 w-4" /> অফার শেষ হওয়ার আগেই কিনুন!
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Offers;
