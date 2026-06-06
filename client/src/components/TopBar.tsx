import { Gift } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-primary text-primary-foreground text-center py-2 px-4 text-xs sm:text-sm font-medium tracking-wide flex items-center justify-center gap-2">
      <Gift className="h-4 w-4" /> <span className="font-bold">Special Offer:</span> Free shipping on orders over 500 BDT! <span className="hidden sm:inline">| Hotline: <span className="font-bold">01700-000000</span> | 9 AM - 10 PM</span>
    </div>
  );
};

export default TopBar;
