import HoldingsTable from '../HoldingsTable';

export default function HoldingsTableExample() {
  const mockHoldings = [
    { id: '1', symbol: 'AAPL', shares: 50, avgPrice: 175.20, currentPrice: 182.45 },
    { id: '2', symbol: 'GOOGL', shares: 30, avgPrice: 142.80, currentPrice: 138.90 },
    { id: '3', symbol: 'MSFT', shares: 40, avgPrice: 380.50, currentPrice: 395.20 },
    { id: '4', symbol: 'TSLA', shares: 25, avgPrice: 245.60, currentPrice: 251.30 },
  ];

  return (
    <HoldingsTable 
      holdings={mockHoldings}
      onSell={(holding) => console.log('Sell clicked for', holding.symbol)}
    />
  );
}
