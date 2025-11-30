type StockProps = {
  price: string;
  symbol: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
};

export const Stock = ({ price, symbol, change, changePercent, isPositive }: StockProps) => {
  return (
    <div className="stock-card">
      <div className="stock-header">
        <h3>{symbol}</h3>
        <span className="stock-icon">📈</span>
      </div>
      <div className="stock-main">
        <div className="stock-price">${price}</div>
        <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '↑' : '↓'} {change} ({changePercent}%)
        </div>
      </div>
      <div className="stock-footer">
        <span className="stock-label">Current Price</span>
      </div>
    </div>
  );
};

