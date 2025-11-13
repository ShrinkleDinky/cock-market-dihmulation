import { useState } from 'react';
import TradeModal from '../TradeModal';
import { Button } from '@/components/ui/button';

export default function TradeModalExample() {
  const [open, setOpen] = useState(true);
  
  const mockStock = {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 182.45,
    change: 2.35,
    changePercent: 1.31
  };

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)} data-testid="button-open-trade">
        Open Trade Modal
      </Button>
      <TradeModal
        stock={mockStock}
        open={open}
        onClose={() => setOpen(false)}
        cashBalance={25000}
        onTrade={(type, shares) => console.log(`${type} ${shares} shares`)}
      />
    </div>
  );
}
