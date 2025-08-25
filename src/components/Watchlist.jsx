import React, { useState } from 'react';
import { useSelector } from 'react-redux';

function Watchlist() {
  const watchlist = useSelector((state) => state.stocks.watchlist);
  const stocks = useSelector((state) => state.stocks.data);
  const [search, setSearch] = useState('');

  const filteredStocks = stocks
    .filter((stock) => watchlist.includes(stock.symbol))
    .filter((stock) => stock.symbol.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Watchlist</h2>
      <input
        type="text"
        placeholder="Search in Watchlist..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '5px', marginBottom: '10px', width: '200px' }}
      />
      <ul>
        {filteredStocks.length > 0 ? (
          filteredStocks.map((stock) => (
            <li key={stock.symbol}>
              {stock.symbol}: ${stock.c} ({stock.dp}%)
            </li>
          ))
        ) : (
          <li>No stocks found</li>
        )}
      </ul>
    </div>
  );
}

export default Watchlist;





