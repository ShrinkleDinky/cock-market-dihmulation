import Leaderboard from '../Leaderboard';

export default function LeaderboardExample() {
  const mockEntries = [
    { rank: 1, username: 'trader_john', portfolioValue: 65420.50, gainLoss: 15420.50, gainLossPercentage: 30.84 },
    { rank: 2, username: 'investor_sarah', portfolioValue: 57650.25, gainLoss: 7650.25, gainLossPercentage: 15.30 },
    { rank: 3, username: 'day_trader_mike', portfolioValue: 55700.00, gainLoss: 5700.00, gainLossPercentage: 11.40 },
    { rank: 4, username: 'portfolio_emma', portfolioValue: 52800.75, gainLoss: 2800.75, gainLossPercentage: 5.60 },
    { rank: 5, username: 'hodler_alex', portfolioValue: 51200.00, gainLoss: 1200.00, gainLossPercentage: 2.40 },
    { rank: 6, username: 'swing_trader', portfolioValue: 49800.50, gainLoss: -200.50, gainLossPercentage: -0.40 },
  ];

  return <Leaderboard entries={mockEntries} />;
}
