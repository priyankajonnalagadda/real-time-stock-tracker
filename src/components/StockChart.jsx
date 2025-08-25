import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function StockChart({ stockData }) {
  if (!stockData || stockData.length === 0) return <p>No data to display.</p>;

  const labels = stockData.map(stock => stock.symbol);
  const prices = stockData.map(stock => stock.c);

  const data = {
    labels,
    datasets: [
      {
        label: 'Current Price',
        data: prices,
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Stock Prices' },
    },
  };

  return <Line data={data} options={options} />;
}

export default StockChart;







