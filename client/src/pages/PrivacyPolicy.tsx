import { ArrowLeft, Bell, Database, Eye, Lock, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const Section = ({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) => (
    <div className="mb-8 p-6 bg-muted/30 rounded-2xl border">
        <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
                <Icon className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-serif text-lg font-bold text-foreground">{title}</h2>
        </div>
        <div className="text-muted-foreground leading-relaxed space-y-3 text-sm">{children}</div>
    </div>
);

const PrivacyPolicy = () => (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
        <Button variant="ghost" asChild className="mb-6 gap-2">
            <Link to="/"><ArrowLeft className="h-4 w-4" /> হোমে ফিরুন</Link>
        </Button>

        <div className="text-center mb-10">
            <span className="text-5xl block mb-4">🔒</span>
            <h1 className="font-serif text-4xl font-bold text-primary mb-3">প্রাইভেসি পলিসি</h1>
            <p className="text-muted-foreground">
                আপনার তথ্য আমাদের কাছে আমানত। চুরি করা আমাদের কাজ না!
                <br />
                <span className="text-xs italic">(শেষ আপডেট: জুন ২০২৬)</span>
            </p>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-8 text-sm text-primary font-medium flex items-start gap-3">
            <Shield className="h-5 w-5 shrink-0 mt-0.5" />
            <span>সংক্ষেপে বলতে গেলে: আমরা আপনার তথ্য নিরাপদ রাখি, বিক্রি করি না, এবং যতটুকু দরকার ততটুকুই রাখি। বাকিটা নিচে পড়ুন!</span>
        </div>

        <Section icon={Database} title="আমরা কী তথ্য সংগ্রহ করি?">
            <p>আপনার অ্যাকাউন্ট তৈরির সময় নাম, ইমেইল এবং পাসওয়ার্ড নেওয়া হয়। অর্ডার করার সময় ঠিকানা ও ফোন নম্বর লাগে — না হলে পণ্য পাঠাব কোথায়? 🤔</p>
            <p>আমরা <strong className="text-foreground">ক্রেডিট কার্ড নম্বর, NID, বা অপ্রয়োজনীয় ব্যক্তিগত তথ্য সংগ্রহ করি না।</strong> শুধু যা দরকার, শুধু তাই!</p>
        </Section>

        <Section icon={Eye} title="তথ্য কীভাবে ব্যবহার করা হয়?">
            <ul className="space-y-2">
                {[
                    '✅ অর্ডার প্রসেস ও ডেলিভারি করতে',
                    '✅ অ্যাকাউন্ট পরিচালনায়',
                    '✅ গুরুত্বপূর্ণ আপডেট ও অফার জানাতে',
                    '❌ তৃতীয় পক্ষের কাছে বিক্রি করতে — কখনোই না!',
                    '❌ স্প্যাম পাঠাতে — আমরা স্প্যামার না!',
                ].map(item => <li key={item}>{item}</li>)}
            </ul>
        </Section>

        <Section icon={Lock} title="তথ্য কতটা নিরাপদ?">
            <p>আমরা ইন্ডাস্ট্রি-স্ট্যান্ডার্ড এনক্রিপশন ব্যবহার করি। পাসওয়ার্ড হ্যাশ করা থাকে — মানে আমরা নিজেরাও জানি না আপনার পাসওয়ার্ড কী! 😅</p>
            <p>তবে ইন্টারনেটে ১০০% নিরাপত্তার গ্যারান্টি কেউ দিতে পারে না, এমনকি NASA-ও না। তাই শক্তিশালী পাসওয়ার্ড ব্যবহার করুন!</p>
        </Section>

        <Section icon={Bell} title="কুকিজ ও ট্র্যাকিং">
            <p>আমরা সাইট উন্নত করতে কুকিজ ব্যবহার করি। এটা আপনাকে স্পাই করতে না, বরং আপনার অভিজ্ঞতা ভালো করতে! 🍪</p>
            <p>ব্রাউজার সেটিংস থেকে কুকিজ বন্ধ করতে পারেন — কিন্তু তাহলে কিছু ফিচার কাজ নাও করতে পারে।</p>
        </Section>

        <Section icon={Shield} title="আপনার অধিকার">
            <ul className="space-y-2">
                {[
                    '🔍 আপনার তথ্য দেখার অধিকার আছে',
                    '✏️ ভুল তথ্য সংশোধন করার অধিকার আছে',
                    '🗑️ অ্যাকাউন্ট মুছে ফেলার অধিকার আছে',
                    '📧 মার্কেটিং ইমেইল বন্ধ করার অধিকার আছে',
                ].map(item => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-3">এই অধিকার প্রয়োগ করতে <Link to="/contact" className="text-primary underline">আমাদের সাথে যোগাযোগ করুন</Link>।</p>
        </Section>

        <div className="text-center text-sm text-muted-foreground mt-8 p-4 border rounded-xl">
            এই পলিসি পরিবর্তন হলে আপনাকে জানানো হবে। প্রশ্ন থাকলে <Link to="/contact" className="text-primary underline">যোগাযোগ করুন</Link> — উত্তর দিতে আমরা সবসময় প্রস্তুত! 😊
        </div>
    </div>
);

export default PrivacyPolicy;
