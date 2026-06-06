import { Home, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const ErrorPage = ({ message }: { message?: string }) => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center gap-6 py-16">
            <div className="relative select-none">
                <p className="text-[10rem] font-black text-destructive/10 leading-none">500</p>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl animate-spin" style={{ animationDuration: '3s' }}>💥</span>
                </div>
            </div>

            <div className="space-y-3 max-w-lg">
                <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive border border-destructive/20 rounded-full px-4 py-1.5 text-sm font-semibold">
                    ⚠️ সার্ভার ক্র্যাশ অ্যালার্ট
                </div>
                <h1 className="text-3xl font-serif font-bold text-foreground">
                    সার্ভারে ইঁদুর ঢুকেছে! 🐀
                </h1>
                <p className="text-muted-foreground text-base leading-relaxed">
                    কোডিংয়ের তার ছিঁড়ে একাকার অবস্থা! তাই বাধ্য হয়ে ডেভলপার মামা লুঙ্গি কষা দিয়ে জোড়াতালি দেওয়ার মিশন শুরু করেছে।
                    কিছুক্ষণ খোঁচাখুঁচি বন্ধ রাখুন, নাহলে মোবাইল ভাইব্রেট করতে করতে পকেট থেকে উধাও হতে পারে!
                </p>
                {message && (
                    <div className="bg-zinc-950 text-green-400 font-mono text-xs rounded-xl p-4 text-left border border-zinc-800">
                        <span className="text-zinc-500">$ error: </span>{message}
                    </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm">
                    {[
                        { emoji: '🔧', title: 'কাজকাম বন্ধ', desc: 'ডেভলপার ঘুমাচ্ছে' },
                        { emoji: '☕', title: 'চা বানাচ্ছে', desc: 'ফিরতে একটু দেরি' },
                        { emoji: '🛠️', title: 'হাতুড়ি-বল্টু', desc: 'নিয়ে কাজ চলছে' },
                    ].map(item => (
                        <div key={item.title} className="bg-muted/50 rounded-xl p-3 border">
                            <div className="text-2xl mb-1">{item.emoji}</div>
                            <p className="font-semibold text-foreground">{item.title}</p>
                            <p className="text-muted-foreground text-xs">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" className="rounded-full" onClick={() => window.location.reload()}>
                    <RefreshCw className="mr-2 h-4 w-4" /> আবার চেষ্টা করুন
                </Button>
                <Button variant="outline" size="lg" className="rounded-full" asChild>
                    <Link to="/"><Home className="mr-2 h-4 w-4" /> হোমপেজে যান</Link>
                </Button>
            </div>

            <p className="text-xs text-muted-foreground max-w-sm">
                😅 আসলে সাইটের ব্যাকএন্ডে বিশাল একটা প্রিমিয়াম ধামাকা সেট করা হচ্ছে।
                হাতুড়ি-বল্টু নিয়ে কাজ চলছে, বেশি খোঁচাখুঁচি করলে কারেন্ট শট করতে পারে! একটু চা খেয়ে আসুন, আমরা খুবই দ্রুত ফিরছি। ☕
            </p>
        </div>
    );
};

export default ErrorPage;
