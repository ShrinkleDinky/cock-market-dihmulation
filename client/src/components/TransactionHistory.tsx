import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Transaction {
  id: string;
  date: string;
  type: 'buy' | 'sell';
  symbol: string;
  shares: number;
  price: number;
  total: number;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export default function TransactionHistory({ transactions }: TransactionHistoryProps) {
  return (
    <Card data-testid="card-transactions">
      <CardHeader>
        <h2 className="text-xl font-semibold">Transaction History</h2>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Symbol</TableHead>
                <TableHead className="text-right">Shares</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id} data-testid={`row-transaction-${transaction.id}`}>
                  <TableCell className="text-sm">{transaction.date}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={transaction.type === 'buy' ? 'default' : 'destructive'}
                      data-testid={`badge-type-${transaction.id}`}
                    >
                      {transaction.type.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono font-semibold">{transaction.symbol}</TableCell>
                  <TableCell className="text-right font-mono">{transaction.shares}</TableCell>
                  <TableCell className="text-right font-mono">${transaction.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    ${transaction.total.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
