import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getStocks } from './redux/stockSlice';
import Header from './components/Header';
import StockList from './components/StockList';
import StockChart from './components/StockChart';
import Watchlist from './components/Watchlist';

const stockSymbols = [
  'AAPL','MSFT','GOOGL','AMZN','TSLA','FB','NFLX','NVDA','ADBE','INTC',
  'CSCO','ORCL','IBM','SAP','BABA','V','MA','PYPL','SQ','SHOP',
  'CRM','QCOM','AMD','MU','TXN','AVGO','ASML','UBER','LYFT','TWTR',
  'SNAP','PINS','SPOT','DIS','NKE','SBUX','KO','PEP','MCD','GE',
  'BA','CAT','DE','F','GM','HPE','HPQ','CSX','NSC','LUV'
];

function App() {
  const dispatch = useDispatch();
  const stocks = useSelector((state) => state.stocks.data);

  useEffect(() => {
    dispatch(getStocks(stockSymbols));
  }, [dispatch]);

  return (
    <div>
      <Header />
      <StockList />
      <StockChart stockData={stocks} />
      <Watchlist />
    </div>
  );
}

export default App;













