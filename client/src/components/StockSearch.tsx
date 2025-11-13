import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, TrendingUp, TrendingDown } from "lucide-react";

export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

interface StockSearchProps {
  onSelectStock?: (stock: StockQuote) => void;
}

export default function StockSearch({ onSelectStock }: StockSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  
  const mockResults: StockQuote[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 182.45, change: 2.35, changePercent: 1.31 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 138.90, change: -1.20, changePercent: -0.86 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 395.20, change: 5.80, changePercent: 1.49 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 251.30, change: -3.45, changePercent: -1.35 },
  ];

  const filteredResults = searchQuery 
    ? mockResults.filter(stock => 
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockResults;

  return (
    <Card data-testid="card-stock-search">
      <CardHeader>
        <h2 className="text-xl font-semibold">Search Stocks</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by symbol or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-stock-search"
          />
        </div>
        
        <div className="space-y-2">
          {filteredResults.map((stock) => {
            const isPositive = stock.change >= 0;
            return (
              <div
                key={stock.symbol}
                className="flex items-center justify-between p-4 rounded-md border hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => onSelectStock?.(stock)}
                data-testid={`card-stock-${stock.symbol}`}
              >
                <div>
                  <div className="font-mono font-semibold">{stock.symbol}</div>
                  <div className="text-sm text-muted-foreground">{stock.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-bold">${stock.price.toFixed(2)}</div>
                  <div className={`flex items-center justify-end gap-1 text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span>{isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
