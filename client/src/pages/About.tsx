import { Award, Heart, Leaf, ShoppingBag, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
    return (
        <div className="pb-16">
            {/* Hero */}
            <section className="bg-gradient-to-br from-orange-800 via-orange-600 to-amber-500 text-white py-24 px-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <span className="text-6xl block mb-6">🏺</span>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                        আমাদের গল্প
                    </h1>
                    <p className="text-orange-100 text-lg md:text-xl leading-relaxed">
                        আমরা শুধু পণ্য বিক্রি করি না — আমরা বাংলাদেশের শত বছরের মাটির শিল্পকে
                        আপনার দরজায় পৌঁছে দিই। প্রতিটি হাড়ি, প্রতিটি ফুলদানিতে আছে
                        একজন কারিগরের ঘামের গল্প। 💪
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="font-serif text-3xl font-bold text-primary">কীভাবে শুরু হলো?</h2>
                        <div className="space-y-4 text-muted-foreground leading-relaxed">
                            <p>
                                একদিন আমাদের ফাউন্ডার সাহেব গ্রামের হাটে গেলেন পেঁয়াজ কিনতে,
                                কিন্তু ফিরলেন মাটির হাড়ির প্রেমে পড়ে! 🥰
                            </p>
                            <p>
                                দেখলেন কারিগররা কষ্ট করে অসাধারণ সব পণ্য বানাচ্ছেন,
                                কিন্তু ন্যায্য দাম পাচ্ছেন না। তখনই মাথায় এলো —
                                "আরে, ই-কমার্স বানাই!" (ধন্যবাদ পেঁয়াজকে!)
                            </p>
                            <p>
                                সেই থেকে <strong className="text-foreground">মাটির পরশ</strong> —
                                বাংলাদেশের কারিগরদের হাতের কাজ সরাসরি আপনার কাছে।
                                মাঝে কোনো দালাল নেই, কোনো ধোঁকা নেই! ✌️
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=1470&auto=format&fit=crop"
                            alt="Pottery artisan"
                            className="rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-lg hidden md:block border">
                            <p className="font-serif font-bold text-4xl text-primary mb-1">৫০+</p>
                            <p className="text-muted-foreground text-sm font-medium">Partner Artisans</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="bg-muted/30 py-16 px-4">
                <div className="container mx-auto">
                    <h2 className="font-serif text-3xl font-bold text-center text-primary mb-12">
                        আমরা কী বিশ্বাস করি
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: Heart, title: 'ভালোবাসা দিয়ে বানানো', desc: 'প্রতিটি পণ্যে আছে কারিগরের ভালোবাসা। মেশিনে না, হাতে তৈরি!', color: 'text-red-500', bg: 'bg-red-50' },
                            { icon: Leaf, title: 'পরিবেশ বান্ধব', desc: 'মাটি থেকে তৈরি, মাটিতেই মিলিয়ে যাবে। প্লাস্টিক? নাহ!', color: 'text-green-500', bg: 'bg-green-50' },
                            { icon: Users, title: 'কারিগরের ক্ষমতায়ন', desc: 'কারিগরদের ন্যায্য মূল্য দেওয়া আমাদের প্রতিশ্রুতি।', color: 'text-blue-500', bg: 'bg-blue-50' },
                            { icon: Star, title: 'মানের গ্যারান্টি', desc: 'প্রতিটি পণ্য যাচাই করা হয়। নইলে সেটা আপনার কাছে পাঠাতাম না!', color: 'text-yellow-500', bg: 'bg-yellow-50' },
                            { icon: ShoppingBag, title: 'সহজ কেনাকাটা', desc: 'ওয়েবসাইট এত সহজ যে চোখ বন্ধ করেও অর্ডার করতে পারবেন!', color: 'text-purple-500', bg: 'bg-purple-50' },
                            { icon: Award, title: 'ঐতিহ্যের সংরক্ষণ', desc: '৩০০ বছরের পুরনো শিল্প — আমরা ভুলতে দেব না!', color: 'text-orange-500', bg: 'bg-orange-50' },
                        ].map(({ icon: Icon, title, desc, color, bg }) => (
                            <Card key={title} className="border-none shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className={`p-3 rounded-xl ${bg} w-fit mb-4`}>
                                        <Icon className={`h-6 w-6 ${color}`} />
                                    </div>
                                    <h3 className="font-bold text-foreground mb-2">{title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 py-16 text-center">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    এখন কী করবেন?
                </h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                    গল্প পড়লেন, এখন কেনাকাটা করুন! কারিগর মামা আপনার অপেক্ষায় বসে আছেন 🙏
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                    <Button size="lg" asChild className="rounded-full h-14 px-8">
                        <Link to="/shop">
                            <ShoppingBag className="mr-2 h-5 w-5" /> পণ্য দেখুন
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="rounded-full h-14 px-8">
                        <Link to="/contact">আমাদের সাথে কথা বলুন</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default About;
