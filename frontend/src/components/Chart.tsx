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
import { AirQualityData } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ChartProps {
  data: AirQualityData[];
  parameter: string;
  loading: boolean;
}

const Chart: React.FC<ChartProps> = ({ data, parameter, loading }) => {
  if (loading) {
    return <div className="loading">Loading chart...</div>;
  }

  if (!data || data.length === 0) {
    return <div className="no-data">No data available for chart</div>;
  }

  const chartData = {
    labels: data.map(item => new Date(item.dateTime).toLocaleDateString()),
    datasets: [
      {
        label: parameter.toUpperCase(),
        data: data.map(item => item.value),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: `${parameter.toUpperCase()} Over Time`,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  return (
    <div className="chart-container">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
};

export default Chart;
