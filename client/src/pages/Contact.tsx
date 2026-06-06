import { Clock, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        toast.success('বার্তা পাঠানো হয়েছে! ডেভলপার মামা ঘুম থেকে উঠলেই জবাব দেবেন 😄');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSent(false), 5000);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="inline-block text-5xl mb-4">📞</span>
                <h1 className="font-serif text-4xl font-bold text-primary mb-4">যোগাযোগ করুন</h1>
                <p className="text-muted-foreground text-lg">
                    প্রশ্ন আছে? সমস্যা হয়েছে? অথবা শুধু আমাদের সাথে গল্প করতে চান?
                    আমরা সবসময় আছি! (অন্তত চা বিরতি ছাড়া 😄)
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Info Cards */}
                <div className="space-y-4">
                    {[
                        {
                            icon: Phone,
                            title: 'ফোন করুন',
                            lines: ['01700-000000', 'সকাল ৯টা – রাত ১০টা'],
                            note: '(রিং করলেই ধরবো, ঘুমিয়ে থাকলে নাও ধরতে পারি 😴)',
                            color: 'text-green-500',
                            bg: 'bg-green-50',
                        },
                        {
                            icon: Mail,
                            title: 'ইমেইল করুন',
                            lines: ['info@matirporosh.com'],
                            note: '(২৪ ঘণ্টার মধ্যে রিপ্লাই, নাকি ৪৮? বলা মুশকিল 🤷)',
                            color: 'text-blue-500',
                            bg: 'bg-blue-50',
                        },
                        {
                            icon: MapPin,
                            title: 'ঠিকানা',
                            lines: ['ঢাকা, বাংলাদেশ'],
                            note: '(Google Maps-এ দিলে পাবেন, নইলে পাবেন না 😅)',
                            color: 'text-red-500',
                            bg: 'bg-red-50',
                        },
                        {
                            icon: Clock,
                            title: 'অফিস সময়',
                            lines: ['শনি–বৃহস্পতি', 'সকাল ৯টা – রাত ১০টা'],
                            note: '(শুক্রবার আমরাও মানুষ 🙏)',
                            color: 'text-orange-500',
                            bg: 'bg-orange-50',
                        },
                    ].map(({ icon: Icon, title, lines, note, color, bg }) => (
                        <Card key={title} className="border-none shadow-sm">
                            <CardContent className="p-4 flex items-start gap-4">
                                <div className={`p-3 rounded-xl ${bg} shrink-0`}>
                                    <Icon className={`h-5 w-5 ${color}`} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground mb-1">{title}</h3>
                                    {lines.map(l => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
                                    <p className="text-xs text-muted-foreground mt-1 italic">{note}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <Card className="shadow-md">
                        <CardContent className="p-6 md:p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <MessageSquare className="h-6 w-6 text-primary" />
                                <h2 className="text-xl font-bold font-serif">বার্তা পাঠান</h2>
                            </div>

                            {sent ? (
                                <div className="text-center py-12 space-y-4">
                                    <span className="text-6xl block animate-bounce">🎉</span>
                                    <h3 className="text-xl font-bold text-foreground">বার্তা পাঠানো হয়েছে!</h3>
                                    <p className="text-muted-foreground">ডেভলপার মামা চা শেষ করেই দেখবেন ☕</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <Label>আপনার নাম *</Label>
                                            <Input required placeholder="যেমন: মোঃ কেউ একজন" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                                        </div>
                                        <div className="space-y-1">
                                            <Label>ইমেইল *</Label>
                                            <Input required type="email" placeholder="yourname@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <Label>বিষয় *</Label>
                                        <Input required placeholder="যেমন: হাড়ি ভেঙে গেছে 😭" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                                    </div>
                                    <div className="space-y-1">
                                        <Label>বার্তা *</Label>
                                        <textarea required className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm min-h-[140px] focus:outline-none focus:ring-1 focus:ring-ring resize-none" placeholder="এখানে লিখুন... যা মনে চায় তাই লিখতে পারেন (ভদ্র ভাষায়! 😇)" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                                    </div>
                                    <Button type="submit" size="lg" className="w-full gap-2">
                                        <Send className="h-4 w-4" /> পাঠিয়ে দিন!
                                    </Button>
                                    <p className="text-xs text-center text-muted-foreground">
                                        🔒 আপনার তথ্য আমাদের কাছে নিরাপদ। আমরা স্প্যাম পাঠাই না (পাঠালেও ধরা পড়বো 😅)
                                    </p>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Contact;
