import { useState } from "react";
import PortfolioOverview from "@/components/PortfolioOverview";
import HoldingsTable, { type Holding } from "@/components/HoldingsTable";
import StockSearch, { type StockQuote } from "@/components/StockSearch";
import TradeModal from "@/components/TradeModal";
import TransactionHistory, { type Transaction } from "@/components/TransactionHistory";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { LogOut, TrendingUp, Trophy } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const [selectedStock, setSelectedStock] = useState<StockQuote | null>(null);
  const [tradeModalOpen, setTradeModalOpen] = useState(false);
  
  const mockHoldings: Holding[] = [
    { id: '1', symbol: 'AAPL', shares: 50, avgPrice: 175.20, currentPrice: 182.45 },
    { id: '2', symbol: 'GOOGL', shares: 30, avgPrice: 142.80, currentPrice: 138.90 },
    { id: '3', symbol: 'MSFT', shares: 40, avgPrice: 380.50, currentPrice: 395.20 },
    { id: '4', symbol: 'TSLA', shares: 25, avgPrice: 245.60, currentPrice: 251.30 },
  ];
  
  const mockTransactions: Transaction[] = [
    { id: '1', date: '2025-11-05 10:23 AM', type: 'buy', symbol: 'AAPL', shares: 50, price: 175.20, total: 8760.00 },
    { id: '2', date: '2025-11-04 2:45 PM', type: 'buy', symbol: 'GOOGL', shares: 30, price: 142.80, total: 4284.00 },
    { id: '3', date: '2025-11-03 11:15 AM', type: 'sell', symbol: 'TSLA', shares: 15, price: 248.90, total: 3733.50 },
    { id: '4', date: '2025-11-02 9:30 AM', type: 'buy', symbol: 'MSFT', shares: 40, price: 380.50, total: 15220.00 },
  ];
  
  const handleStockSelect = (stock: StockQuote) => {
    setSelectedStock(stock);
    setTradeModalOpen(true);
  };
  
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">TradeSim</h1>
            </div>
            <Link href="/leaderboard">
              <Button variant="ghost" data-testid="link-leaderboard">
                <Trophy className="w-4 h-4 mr-2" />
                Leaderboard
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button variant="outline" data-testid="button-logout">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <PortfolioOverview
              totalValue={52450.75}
              cashBalance={25320.50}
              holdingsValue={27130.25}
              gainLoss={2450.75}
              gainLossPercentage={4.91}
            />
          </div>
          <div>
            <StockSearch onSelectStock={handleStockSelect} />
          </div>
        </div>
        
        <div className="space-y-6">
          <HoldingsTable 
            holdings={mockHoldings}
            onSell={(holding) => {
              const stock: StockQuote = {
                symbol: holding.symbol,
                name: `${holding.symbol} Inc.`,
                price: holding.currentPrice,
                change: 0,
                changePercent: 0
              };
              setSelectedStock(stock);
              setTradeModalOpen(true);
            }}
          />
          
          <TransactionHistory transactions={mockTransactions} />
        </div>
      </main>
      
      <TradeModal
        stock={selectedStock}
        open={tradeModalOpen}
        onClose={() => setTradeModalOpen(false)}
        cashBalance={25320.50}
        onTrade={(type, shares) => {
          console.log(`${type} ${shares} shares of ${selectedStock?.symbol}`);
        }}
      />
    </div>
  );
}
