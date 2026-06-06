import { AlertTriangle, ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-8">
        <h2 className="font-serif text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full inline-block" />
            {title}
        </h2>
        <div className="text-muted-foreground leading-relaxed space-y-3">{children}</div>
    </div>
);

const ReturnPolicy = () => (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
        <Button variant="ghost" asChild className="mb-6 gap-2">
            <Link to="/"><ArrowLeft className="h-4 w-4" /> হোমে ফিরুন</Link>
        </Button>

        <div className="text-center mb-10">
            <span className="text-5xl block mb-4">↩️</span>
            <h1 className="font-serif text-4xl font-bold text-primary mb-3">রিটার্ন পলিসি</h1>
            <p className="text-muted-foreground">
                আমরা চাই আপনি খুশি থাকুন। খুশি না হলে — বলুন, ঠিক করব!
                <br />
                <span className="text-xs italic">(তবে নাটক করলে ধরা পড়বেন 😄)</span>
            </p>
        </div>

        {/* Quick summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
                { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50', title: '৭ দিনের মধ্যে', desc: 'রিটার্ন করতে পারবেন' },
                { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50', title: 'ক্ষতিগ্রস্ত পণ্য', desc: 'বদলে দেওয়া হবে' },
                { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', title: 'ব্যবহৃত পণ্য', desc: 'ফেরত নেওয়া হবে না' },
            ].map(({ icon: Icon, color, bg, title, desc }) => (
                <div key={title} className={`${bg} rounded-xl p-4 text-center border`}>
                    <Icon className={`h-8 w-8 ${color} mx-auto mb-2`} />
                    <p className="font-bold text-foreground text-sm">{title}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
            ))}
        </div>

        <div className="prose-sm max-w-none">
            <Section title="কখন রিটার্ন করতে পারবেন?">
                <p>পণ্য পাওয়ার <strong className="text-foreground">৭ কার্যদিবসের মধ্যে</strong> রিটার্নের আবেদন করতে হবে। ৭ দিন পরে এসে বললে আমরা সত্যিই কিছু করতে পারব না — মন খারাপ না করলেই ভালো! 😅</p>
            </Section>

            <Section title="কোন কারণে রিটার্ন করা যাবে?">
                <ul className="space-y-2">
                    {[
                        ['✅', 'ডেলিভারির সময় পণ্য ভেঙে বা ক্ষতিগ্রস্ত হলে'],
                        ['✅', 'ভুল পণ্য পাঠানো হলে (আমাদের ভুল!)'],
                        ['✅', 'পণ্যে কারখানাগত ত্রুটি থাকলে'],
                        ['❌', 'মন পরিবর্তন হলে (দুঃখিত, আমরা মনের ডাক্তার না!)'],
                        ['❌', 'ব্যবহার করার পরে রিটার্ন করতে চাইলে'],
                        ['❌', 'নিজে ফেলে ভাঙলে (এটা নিজের দায়িত্ব!)'],
                    ].map(([icon, text]) => (
                        <li key={text} className="flex items-start gap-2">
                            <span>{icon}</span>
                            <span>{text}</span>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="রিটার্ন প্রক্রিয়া কীভাবে কাজ করে?">
                <ol className="list-decimal list-inside space-y-2">
                    <li>আমাদের সাথে <Link to="/contact" className="text-primary underline">যোগাযোগ করুন</Link> এবং সমস্যা জানান</li>
                    <li>পণ্যের ছবি পাঠান (প্রমাণ লাগবে, না হলে কে বিশ্বাস করবে? 😅)</li>
                    <li>আমরা যাচাই করব এবং রিটার্ন অনুমোদন দেব</li>
                    <li>পণ্য ফেরত পাঠান — শিপিং চার্জ আমরা বহন করব</li>
                    <li>নতুন পণ্য বা রিফান্ড পাবেন ৫-৭ কার্যদিবসের মধ্যে</li>
                </ol>
            </Section>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                    <p className="font-semibold text-amber-800 mb-1">মনে রাখবেন!</p>
                    <p className="text-amber-700 text-sm">মাটির পণ্য একটু নাজুক — যত্ন করুন। ভালোবাসা দিয়ে তৈরি, ভালোবাসা দিয়ে রাখুন! 🏺❤️</p>
                </div>
            </div>
        </div>
    </div>
);

export default ReturnPolicy;
