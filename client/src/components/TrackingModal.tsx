import { useState } from 'react';
import api from '../api/axios';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Package, Search, CheckCircle2, Clock, Truck, CheckSquare } from 'lucide-react';

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TrackingModal: React.FC<TrackingModalProps> = ({ isOpen, onClose }) => {
  const [trackingId, setTrackingId] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!trackingId.trim()) {
      setError('Please enter your order number');
      return;
    }
    setLoading(true);
    try {
      setError('');
      const res = await api.get(`/orders/track/${trackingId}`);
      setResult(res.data);
    } catch {
      setError('Order not found. Please check if the number is correct.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setTrackingId('');
    setResult(null);
    setError('');
    onClose();
  };

  const statuses = [
    { id: 'pending', label: 'Order Received', icon: Clock },
    { id: 'confirmed', label: 'Confirmed', icon: CheckSquare },
    { id: 'processing', label: 'Packaging', icon: Package },
    { id: 'shipped', label: 'Shipped', icon: Truck },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle2 },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live Tracking</span>
          </div>
          <DialogTitle className="text-2xl font-serif text-primary">Track Your Order</DialogTitle>
          <DialogDescription>
            Know the real-time location and current status of your product.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 my-4">
          <Input
            type="text"
            placeholder="Order Number (e.g. 66a2b...)"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1"
          />
          <Button onClick={handleSearch} disabled={loading} className="shrink-0">
            {loading ? <Clock className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
            {loading ? '' : 'Search'}
          </Button>
        </div>

        {error && <p className="text-sm font-medium text-destructive mb-4">{error}</p>}

        <div className="bg-muted/30 rounded-xl p-4 min-h-[200px] border">
          {result ? (
            <div className="space-y-6 pt-2 pb-4 px-2">
              <div className="flex items-center justify-between mb-4 border-b pb-4">
                <span className="text-sm font-semibold text-muted-foreground">Order ID: <span className="text-foreground">{result.trackingId || result._id}</span></span>
              </div>
              
              <div className="relative pl-6 border-l-2 border-muted space-y-8">
                {statuses.map((s, idx) => {
                  let orderStatus = result.status;
                  if (orderStatus === 'packaging') orderStatus = 'processing';
                  
                  const statusIds = statuses.map(x => x.id);
                  const currentIndex = statusIds.indexOf(orderStatus) >= 0 ? statusIds.indexOf(orderStatus) : 0;
                  const stepIndex = idx;
                  const completed = stepIndex <= currentIndex;
                  const active = stepIndex === currentIndex;

                  return (
                    <div key={s.id} className="relative">
                      <div className={`absolute -left-[35px] h-6 w-6 rounded-full flex items-center justify-center border-4 border-background ${
                        active ? 'bg-primary text-primary-foreground scale-125' : 
                        completed ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      } transition-all duration-300`}>
                        {completed && !active ? <CheckCircle2 className="h-3 w-3" /> : <span className="h-2 w-2 rounded-full bg-current"></span>}
                      </div>
                      <div className={`${active ? 'text-foreground' : completed ? 'text-foreground/80' : 'text-muted-foreground'}`}>
                        <h4 className={`font-semibold flex items-center gap-2 ${active ? 'text-primary text-lg' : 'text-md'}`}>
                          <s.icon className={`h-4 w-4 ${active ? 'text-primary' : ''}`} />
                          {s.label}
                        </h4>
                        <p className="text-sm mt-0.5">
                          {active ? 'Currently at this stage' : completed ? 'Completed' : 'Pending'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-8 text-center text-muted-foreground">
              <Package className="h-12 w-12 mb-4 opacity-20" />
              <h3 className="text-lg font-bold text-foreground mb-1">Enter Order Number</h3>
              <p className="text-sm max-w-[250px]">Enter your order number in the box above and click "Search".</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TrackingModal;
