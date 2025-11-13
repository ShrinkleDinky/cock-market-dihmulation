import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface PortfolioOverviewProps {
  totalValue: number;
  cashBalance: number;
  holdingsValue: number;
  gainLoss: number;
  gainLossPercentage: number;
}

export default function PortfolioOverview({
  totalValue,
  cashBalance,
  holdingsValue,
  gainLoss,
  gainLossPercentage
}: PortfolioOverviewProps) {
  const isPositive = gainLoss >= 0;
  
  return (
    <Card data-testid="card-portfolio-overview">
      <CardHeader>
        <h2 className="text-xl font-semibold">Portfolio Overview</h2>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Total Value</p>
          <div className="flex items-baseline gap-3">
            <p className="text-5xl font-mono font-bold" data-testid="text-total-value">
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className={`flex items-center gap-1 text-lg font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {isPositive ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
              <span data-testid="text-gain-loss">
                ${Math.abs(gainLoss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({gainLossPercentage > 0 ? '+' : ''}{gainLossPercentage.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-muted rounded-md">
            <p className="text-sm text-muted-foreground mb-1">Cash Balance</p>
            <p className="text-2xl font-mono font-bold" data-testid="text-cash-balance">
              ${cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="p-4 bg-muted rounded-md">
            <p className="text-sm text-muted-foreground mb-1">Holdings Value</p>
            <p className="text-2xl font-mono font-bold" data-testid="text-holdings-value">
              ${holdingsValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
