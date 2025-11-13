import PortfolioOverview from '../PortfolioOverview';

export default function PortfolioOverviewExample() {
  return (
    <PortfolioOverview
      totalValue={52450.75}
      cashBalance={25320.50}
      holdingsValue={27130.25}
      gainLoss={2450.75}
      gainLossPercentage={4.91}
    />
  );
}
