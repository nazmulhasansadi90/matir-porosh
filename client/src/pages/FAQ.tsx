import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useState } from 'react';

const faqs = [
    {
        q: 'পণ্য কি সত্যিই হাতে তৈরি?',
        a: 'হ্যাঁ ভাই, ১০০% হাতে তৈরি! কারিগর মামা রাত জেগে বানিয়েছেন। রোবট দিয়ে বানালে এত সুন্দর হতো না! 🤖❌',
    },
    {
        q: 'ডেলিভারি কতদিনে পাবো?',
        a: 'ঢাকার মধ্যে ১-২ দিন, ঢাকার বাইরে ৩-৫ দিন। তবে ট্রাফিক জ্যাম থাকলে কেও বলতে পারবে না! 🚗😅',
    },
    {
        q: 'পণ্য ভেঙে গেলে কী হবে?',
        a: 'ডেলিভারির সময় ভাঙলে আমরা বদলে দেব। কিন্তু আপনি নিজে ফেলে ভাঙলে... সেটা আপনার ব্যাপার! 😂 (তবে আমরা সাহায্য করার চেষ্টা করব)',
    },
    {
        q: 'ক্যাশ অন ডেলিভারি আছে?',
        a: 'জি আছে! টাকা না দিলে কিন্তু পণ্য দেব না — এটা ব্যবসার নিয়ম! 😄',
    },
    {
        q: 'রিটার্ন করা যাবে?',
        a: 'পণ্য পাওয়ার ৭ দিনের মধ্যে ফেরত দেওয়া যাবে, যদি অক্ষত থাকে। ব্যবহার করে ফেরত দিতে চাইলে... আমরা দুঃখিত! 🙏',
    },
    {
        q: 'একটা পণ্যের ছবি আর আসল পণ্য কি এক?',
        a: 'হ্যাঁ! আমরা Photoshop মারি না। হাতে তৈরি বলে একটু পার্থক্য থাকতে পারে, কিন্তু সেটাই আসল সৌন্দর্য! ✨',
    },
    {
        q: 'কাস্টম অর্ডার করা যাবে?',
        a: 'হ্যাঁ! আমাদের সাথে যোগাযোগ করুন। তবে কারিগর মামা ব্যস্ত থাকলে একটু সময় লাগতে পারে ⏰',
    },
    {
        q: 'অ্যাকাউন্ট না বানিয়ে অর্ডার করা যাবে?',
        a: 'অ্যাকাউন্ট বানানোই ভালো — তাহলে অর্ডার ট্র্যাক করতে পারবেন। অ্যাকাউন্ট বানানো ফ্রি, ভয় নেই! 😊',
    },
];

const FAQ = () => {
    const [open, setOpen] = useState<number | null>(null);

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <div className="text-center mb-12">
                <span className="text-5xl block mb-4">🤔</span>
                <h1 className="font-serif text-4xl font-bold text-primary mb-4">
                    সচরাচর জিজ্ঞাসা (FAQ)
                </h1>
                <p className="text-muted-foreground text-lg">
                    মাথায় প্রশ্ন ঘুরছে? এখানে উত্তর আছে!
                    তারপরও না পেলে আমাদের ফোন করুন — ঘুম ভাঙলে ধরব! 😴
                </p>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, i) => (
                    <div
                        key={i}
                        className="border rounded-xl overflow-hidden transition-all hover:border-primary/30"
                    >
                        <button
                            className="w-full flex items-center justify-between p-5 text-left bg-background hover:bg-muted/30 transition-colors gap-4"
                            onClick={() => setOpen(open === i ? null : i)}
                        >
                            <div className="flex items-center gap-3">
                                <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                                <span className="font-semibold text-foreground">{faq.q}</span>
                            </div>
                            {open === i
                                ? <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
                                : <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />}
                        </button>
                        {open === i && (
                            <div className="px-5 pb-5 pt-1 bg-muted/20 text-muted-foreground leading-relaxed border-t">
                                {faq.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-primary/5 rounded-2xl p-8 text-center border border-primary/10">
                <span className="text-4xl block mb-3">💬</span>
                <h3 className="font-serif font-bold text-xl text-foreground mb-2">
                    এখনো প্রশ্ন আছে?
                </h3>
                <p className="text-muted-foreground mb-4">
                    নিচের বাটন চাপুন — আমরা উত্তর দেব (ইনশাল্লাহ!) 🙏
                </p>
                <a href="/contact" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors">
                    যোগাযোগ করুন →
                </a>
            </div>
        </div>
    );
};

export default FAQ;
