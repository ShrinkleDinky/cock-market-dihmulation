import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

export interface LeaderboardEntry {
  rank: number;
  username: string;
  portfolioValue: number;
  gainLoss: number;
  gainLossPercentage: number;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export default function Leaderboard({ entries }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
    return null;
  };
  
  return (
    <Card data-testid="card-leaderboard">
      <CardHeader>
        <h2 className="text-2xl font-bold">Leaderboard</h2>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-20">Rank</TableHead>
                <TableHead>Trader</TableHead>
                <TableHead className="text-right">Portfolio Value</TableHead>
                <TableHead className="text-right">Gain/Loss</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => {
                const isPositive = entry.gainLoss >= 0;
                return (
                  <TableRow key={entry.rank} data-testid={`row-leaderboard-${entry.rank}`}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getRankIcon(entry.rank)}
                        <span className="font-mono font-bold">#{entry.rank}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">{entry.username}</TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-bold text-lg">
                        ${entry.portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={isPositive ? 'default' : 'destructive'}>
                        <span className="font-mono">
                          {isPositive ? '+' : ''}${entry.gainLoss.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({isPositive ? '+' : ''}{entry.gainLossPercentage.toFixed(2)}%)
                        </span>
                      </Badge>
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
