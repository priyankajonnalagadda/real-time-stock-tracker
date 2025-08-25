import axios from 'axios';

const API_KEY = 'd2m012hr01qgtft6ibvgd2m012hr01qgtft6ic00'; 
const BASE_URL = 'https://finnhub.io/api/v1/quote';

// Fetch stock data with fallback to dummy data
export const fetchStockData = async (symbols) => {
  try {
    const requests = symbols.map((symbol) =>
      axios
        .get(`${BASE_URL}?symbol=${symbol}&token=${API_KEY}`)
        .then((res) => ({ symbol, ...res.data }))
    );
    return await Promise.all(requests);
  } catch (err) {
    console.warn('API failed, using dummy data:', err);
    return symbols.map((symbol, index) => ({
      symbol,
      c: 100 + index,
      d: (Math.random() * 10 - 5).toFixed(2),
      dp: (Math.random() * 5 - 2.5).toFixed(2),
      h: 120 + index,
      l: 90 + index,
      o: 95 + index,
      pc: 98 + index,
      t: Date.now(),
    }));
  }
};




