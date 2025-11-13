import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { StockQuote } from "./StockSearch";

interface TradeModalProps {
  stock: StockQuote | null;
  open: boolean;
  onClose: () => void;
  cashBalance: number;
  onTrade?: (type: 'buy' | 'sell', shares: number) => void;
}

export default function TradeModal({ stock, open, onClose, cashBalance, onTrade }: TradeModalProps) {
  const [shares, setShares] = useState<string>("");
  
  if (!stock) return null;
  
  const sharesNum = parseInt(shares) || 0;
  const totalCost = sharesNum * stock.price;
  const maxShares = Math.floor(cashBalance / stock.price);
  
  const handleTrade = (type: 'buy' | 'sell') => {
    if (sharesNum > 0) {
      onTrade?.(type, sharesNum);
      setShares("");
      onClose();
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-trade">
        <DialogHeader>
          <DialogTitle className="flex items-baseline gap-2">
            <span className="font-mono text-2xl">{stock.symbol}</span>
            <span className="text-base font-normal text-muted-foreground">{stock.name}</span>
          </DialogTitle>
          <DialogDescription className="text-2xl font-mono font-bold">
            ${stock.price.toFixed(2)}
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="buy" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy" data-testid="tab-buy">Buy</TabsTrigger>
            <TabsTrigger value="sell" data-testid="tab-sell">Sell</TabsTrigger>
          </TabsList>
          
          <TabsContent value="buy" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shares-buy">Shares</Label>
              <Input
                id="shares-buy"
                type="number"
                min="0"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                placeholder="Enter number of shares"
                data-testid="input-shares-buy"
              />
              <p className="text-sm text-muted-foreground">
                Max: {maxShares} shares (${cashBalance.toFixed(2)} available)
              </p>
            </div>
            
            <div className="p-4 bg-muted rounded-md space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shares</span>
                <span className="font-mono">{sharesNum}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price per share</span>
                <span className="font-mono">${stock.price.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>Total Cost</span>
                <span className="font-mono" data-testid="text-total-cost">${totalCost.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              className="w-full" 
              disabled={sharesNum <= 0 || totalCost > cashBalance}
              onClick={() => handleTrade('buy')}
              data-testid="button-confirm-buy"
            >
              Buy {sharesNum > 0 ? sharesNum : ''} Shares
            </Button>
          </TabsContent>
          
          <TabsContent value="sell" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shares-sell">Shares</Label>
              <Input
                id="shares-sell"
                type="number"
                min="0"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                placeholder="Enter number of shares"
                data-testid="input-shares-sell"
              />
            </div>
            
            <div className="p-4 bg-muted rounded-md space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shares</span>
                <span className="font-mono">{sharesNum}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price per share</span>
                <span className="font-mono">${stock.price.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>Total Value</span>
                <span className="font-mono">${totalCost.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              className="w-full" 
              variant="destructive"
              disabled={sharesNum <= 0}
              onClick={() => handleTrade('sell')}
              data-testid="button-confirm-sell"
            >
              Sell {sharesNum > 0 ? sharesNum : ''} Shares
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
