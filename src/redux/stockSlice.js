import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchStockData } from '../api/stockApi';

export const getStocks = createAsyncThunk(
  'stocks/getStocks',
  async (symbols) => {
    const data = await fetchStockData(symbols);
    return data;
  }
);

const stockSlice = createSlice({
  name: 'stocks',
  initialState: {
    data: [],
    watchlist: ['AAPL', 'MSFT', 'GOOGL'],
  },
  reducers: {
    addToWatchlist: (state, action) => {
      if (!state.watchlist.includes(action.payload)) state.watchlist.push(action.payload);
    },
    removeFromWatchlist: (state, action) => {
      state.watchlist = state.watchlist.filter(symbol => symbol !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getStocks.fulfilled, (state, action) => {
      state.data = action.payload;
    });
  },
});

export const { addToWatchlist, removeFromWatchlist } = stockSlice.actions;
export default stockSlice.reducer;









