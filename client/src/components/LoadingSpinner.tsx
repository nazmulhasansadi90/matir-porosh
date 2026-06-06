import { useEffect, useState } from 'react';

const messages = [
    { emoji: '🏺', text: 'মাটি মাখানো হচ্ছে... একটু সবুর করুন!' },
    { emoji: '🐢', text: 'কচ্ছপের গতিতে লোড হচ্ছে, কিন্তু লোড হচ্ছে!' },
    { emoji: '☕', text: 'এক কাপ চা খান, আমরা আসছি...' },
    { emoji: '🧑‍🏭', text: 'কারিগর মামা হাড়ি বানাচ্ছেন, একটু অপেক্ষা!' },
    { emoji: '🐌', text: 'শামুকের চেয়ে দ্রুত আছি... বিশ্বাস করুন!' },
    { emoji: '🌀', text: 'ডেটা খুঁজে পাচ্ছি না, তবে হাল ছাড়ি নাই!' },
    { emoji: '🔥', text: 'সার্ভার একটু গরম হয়ে গেছে... ঠান্ডা করছি!' },
    { emoji: '🧱', text: 'পিক্সেল দিয়ে মাটির হাড়ি বানাচ্ছি...' },
    { emoji: '📡', text: 'ইন্টারনেটের তার টানছি... আসছি আসছি!' },
    { emoji: '🎯', text: 'প্রায় হয়ে গেছে, আর ৫ মিনিট... মানে ৫ সেকেন্ড!' },
];

interface LoadingSpinnerProps {
    fullPage?: boolean;
    text?: string;
}

const LoadingSpinner = ({ fullPage = false, text }: LoadingSpinnerProps) => {
    const [msgIndex, setMsgIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMsgIndex(i => (i + 1) % messages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const current = messages[msgIndex];

    if (fullPage) {
        return (
            <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm gap-6">
                <div className="relative">
                    <div className="h-20 w-20 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                    <span className="absolute inset-0 flex items-center justify-center text-3xl animate-bounce">
                        {current.emoji}
                    </span>
                </div>
                <div className="text-center space-y-2 max-w-xs px-4">
                    <p className="text-lg font-bold text-foreground transition-all duration-500">
                        {text ?? current.text}
                    </p>
                    <div className="flex justify-center gap-1 pt-1">
                        {[0, 1, 2].map(i => (
                            <span key={i} className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="relative">
                <div className="h-14 w-14 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <span className="absolute inset-0 flex items-center justify-center text-2xl">
                    {current.emoji}
                </span>
            </div>
            <p className="text-sm text-muted-foreground text-center max-w-[200px]">
                {text ?? current.text}
            </p>
        </div>
    );
};

export default LoadingSpinner;
