import Leaderboard from "@/components/Leaderboard";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { LogOut, TrendingUp, LayoutDashboard } from "lucide-react";
import { Link } from "wouter";

export default function LeaderboardPage() {
  const mockEntries = [
    { rank: 1, username: 'trader_john', portfolioValue: 65420.50, gainLoss: 15420.50, gainLossPercentage: 30.84 },
    { rank: 2, username: 'investor_sarah', portfolioValue: 57650.25, gainLoss: 7650.25, gainLossPercentage: 15.30 },
    { rank: 3, username: 'day_trader_mike', portfolioValue: 55700.00, gainLoss: 5700.00, gainLossPercentage: 11.40 },
    { rank: 4, username: 'portfolio_emma', portfolioValue: 52800.75, gainLoss: 2800.75, gainLossPercentage: 5.60 },
    { rank: 5, username: 'hodler_alex', portfolioValue: 51200.00, gainLoss: 1200.00, gainLossPercentage: 2.40 },
    { rank: 6, username: 'swing_trader', portfolioValue: 49800.50, gainLoss: -200.50, gainLossPercentage: -0.40 },
    { rank: 7, username: 'value_investor', portfolioValue: 48300.00, gainLoss: -1700.00, gainLossPercentage: -3.40 },
    { rank: 8, username: 'options_pro', portfolioValue: 47500.25, gainLoss: -2499.75, gainLossPercentage: -5.00 },
  ];
  
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">TradeSim</h1>
            </div>
            <Link href="/dashboard">
              <Button variant="ghost" data-testid="link-dashboard">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Dashboard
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
        <Leaderboard entries={mockEntries} />
      </main>
    </div>
  );
}
