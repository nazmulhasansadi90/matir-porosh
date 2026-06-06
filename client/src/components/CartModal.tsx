import { useCart } from '../context/CartContext';
import { Button } from './ui/button';
import { X, ShoppingCart, Minus, Plus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { items, totalItems, subtotal, updateQty, removeItem } = useCart();
  const navigate = useNavigate();
  const delivery = subtotal >= 500 ? 0 : 60;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-all duration-300" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-background border-l shadow-2xl p-6 flex flex-col animate-in slide-in-from-right sm:max-w-sm md:max-w-md">
        
        <div className="flex items-center justify-between pb-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold font-serif">Your Cart</h2>
            <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full font-bold ml-2">{totalItems}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
              <ShoppingCart className="h-16 w-16 opacity-20" />
              <p className="font-medium text-lg">Your cart is empty</p>
              <Button variant="outline" onClick={onClose}>Start Shopping</Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.productId} className="flex gap-4 p-3 bg-muted/30 rounded-xl border border-border/50 items-center">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm line-clamp-1 mb-1">{item.name}</h4>
                  <div className="font-bold text-primary mb-3">৳{item.price}</div>
                  
                  <div className="flex items-center justify-between border border-input rounded-md w-24 h-8 bg-background">
                    <Button variant="ghost" size="icon" className="h-full w-8 rounded-none rounded-l-md hover:bg-muted" onClick={() => updateQty(item.productId, item.quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="font-semibold text-sm w-8 text-center">{item.quantity}</span>
                    <Button variant="ghost" size="icon" className="h-full w-8 rounded-none rounded-r-md hover:bg-muted" onClick={() => updateQty(item.productId, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => removeItem(item.productId)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-6 border-t mt-auto space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery Charge</span>
                <span className="font-medium text-primary">{delivery === 0 ? '✓ Free' : `৳${delivery}`}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t font-bold text-lg">
                <span>Total</span>
                <span className="text-primary text-xl">৳{subtotal + delivery}</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 pt-2">
              <Button size="lg" className="w-full text-md shadow-md" onClick={() => { onClose(); navigate('/checkout'); }}>
                Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="ghost" className="w-full" onClick={onClose}>
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
