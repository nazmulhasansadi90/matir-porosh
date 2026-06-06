import { ArrowLeft, Home } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';

const jokes = [
    'ভাই, এই পেজ কোনোদিন ছিলই না। আপনি কোথায় যাচ্ছিলেন? 🤔',
    'URL টা মনে হয় ঘুমের মধ্যে টাইপ করেছেন! 😴',
    'এই পেজ হারিয়ে গেছে। তদন্ত চলছে... 🕵️',
    'আরে ভাই! এখানে কিছু নেই, শুধু শূন্যতা আর আপনার কষ্ট! 😅',
    'Google Maps-ও এই জায়গা চেনে না! 🗺️',
];

const NotFound = () => {
    const navigate = useNavigate();
    const [joke, setJoke] = useState('');
    const [count, setCount] = useState(8);

    useEffect(() => {
        setJoke(jokes[Math.floor(Math.random() * jokes.length)]);
        const timer = setInterval(() => {
            setCount(c => {
                if (c <= 1) { clearInterval(timer); navigate('/'); }
                return c - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [navigate]);

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center gap-6 py-16">
            {/* Big 404 */}
            <div className="relative select-none">
                <p className="text-[10rem] font-black text-primary/10 leading-none">404</p>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl animate-bounce">🏺</span>
                </div>
            </div>

            <div className="space-y-3 max-w-md">
                <h1 className="text-3xl font-serif font-bold text-foreground">
                    পেজ খুঁজে পাওয়া যায়নি!
                </h1>
                <p className="text-muted-foreground text-lg">{joke}</p>
                <div className="bg-muted/60 rounded-xl px-4 py-3 text-sm text-muted-foreground border">
                    🔴 <span className="font-mono font-bold">Error 404:</span> পেজটা মাটির হাঁড়ির মতো — ভেঙে গেছে অথবা কখনো ছিলই না।
                </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
                <Button asChild size="lg" className="rounded-full">
                    <Link to="/"><Home className="mr-2 h-4 w-4" /> বাড়িতে ফিরুন</Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full" onClick={() => navigate(-1)}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> আগের পেজে যান
                </Button>
            </div>

            <p className="text-xs text-muted-foreground">
                😬 {count} সেকেন্ড পরে আপনাকে জোর করে হোমপেজে পাঠানো হবে...
            </p>
        </div>
    );
};

export default NotFound;
