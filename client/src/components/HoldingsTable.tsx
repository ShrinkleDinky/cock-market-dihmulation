import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export interface Holding {
  id: string;
  symbol: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
}

interface HoldingsTableProps {
  holdings: Holding[];
  onSell?: (holding: Holding) => void;
}

export default function HoldingsTable({ holdings, onSell }: HoldingsTableProps) {
  const calculateGainLoss = (holding: Holding) => {
    const totalValue = holding.currentPrice * holding.shares;
    const totalCost = holding.avgPrice * holding.shares;
    const gainLoss = totalValue - totalCost;
    const percentage = ((gainLoss / totalCost) * 100);
    return { gainLoss, percentage };
  };

  return (
    <Card data-testid="card-holdings">
      <CardHeader>
        <h2 className="text-xl font-semibold">Holdings</h2>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Symbol</TableHead>
                <TableHead className="text-right">Shares</TableHead>
                <TableHead className="text-right">Avg Price</TableHead>
                <TableHead className="text-right">Current Price</TableHead>
                <TableHead className="text-right">Gain/Loss</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {holdings.map((holding) => {
                const { gainLoss, percentage } = calculateGainLoss(holding);
                const isPositive = gainLoss >= 0;
                
                return (
                  <TableRow key={holding.id} data-testid={`row-holding-${holding.symbol}`}>
                    <TableCell className="font-mono font-semibold" data-testid={`text-symbol-${holding.symbol}`}>
                      {holding.symbol}
                    </TableCell>
                    <TableCell className="text-right font-mono">{holding.shares}</TableCell>
                    <TableCell className="text-right font-mono">
                      ${holding.avgPrice.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right font-mono" data-testid={`text-price-${holding.symbol}`}>
                      ${holding.currentPrice.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className={`flex items-center justify-end gap-1 font-mono font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        <span>
                          ${Math.abs(gainLoss).toFixed(2)} ({percentage > 0 ? '+' : ''}{percentage.toFixed(2)}%)
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onSell?.(holding)}
                        data-testid={`button-sell-${holding.symbol}`}
                      >
                        Sell
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
