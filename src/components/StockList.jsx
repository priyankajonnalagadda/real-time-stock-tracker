import React from 'react';
import { useSelector } from 'react-redux';

function StockList() {
  const stocks = useSelector((state) => state.stocks.data);

  if (!stocks || stocks.length === 0) return <p>Loading stock data...</p>;

  return (
    <table border="1" style={{ marginTop: '20px', width: '100%', textAlign: 'center' }}>
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Current Price</th>
          <th>Change</th>
          <th>% Change</th>
        </tr>
      </thead>
      <tbody>
        {stocks.map((stock) => (
          <tr key={stock.symbol}>
            <td>{stock.symbol}</td>
            <td>{stock.c}</td>
            <td>{stock.d}</td>
            <td>{stock.dp}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StockList;





