import StockSearch from '../StockSearch';

export default function StockSearchExample() {
  return (
    <StockSearch 
      onSelectStock={(stock) => console.log('Selected stock:', stock.symbol)}
    />
  );
}
