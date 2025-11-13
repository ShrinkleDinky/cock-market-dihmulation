import TransactionHistory from '../TransactionHistory';

export default function TransactionHistoryExample() {
  const mockTransactions = [
    { id: '1', date: '2025-11-05 10:23 AM', type: 'buy' as const, symbol: 'AAPL', shares: 50, price: 175.20, total: 8760.00 },
    { id: '2', date: '2025-11-04 2:45 PM', type: 'buy' as const, symbol: 'GOOGL', shares: 30, price: 142.80, total: 4284.00 },
    { id: '3', date: '2025-11-03 11:15 AM', type: 'sell' as const, symbol: 'TSLA', shares: 15, price: 248.90, total: 3733.50 },
    { id: '4', date: '2025-11-02 9:30 AM', type: 'buy' as const, symbol: 'MSFT', shares: 40, price: 380.50, total: 15220.00 },
  ];

  return <TransactionHistory transactions={mockTransactions} />;
}
