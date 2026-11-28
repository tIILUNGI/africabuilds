import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Tooltip, Legend);

type Datum = { label: string; value: number; color?: string };

const palette = ['#1a293c', '#059669', '#0ea5e9', '#6366f1', '#f59e0b', '#ef4444', '#64748b', '#14b8a6'];

export const BarChart: React.FC<{
  data: Datum[];
  height?: number;
  horizontal?: boolean;
  onSelect?: (label: string) => void;
}> = ({ data, height = 180, horizontal = false, onSelect }) => {
  const chartData: ChartData<'bar'> = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        data: data.map((d) => d.value),
        backgroundColor: data.map((d, i) => d.color || palette[i % palette.length]),
        borderRadius: 6,
        borderSkipped: false,
        maxBarThickness: 42,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    indexAxis: horizontal ? 'y' : 'x',
    responsive: true,
    maintainAspectRatio: false,
    onClick: (_, elements) => {
      const idx = elements[0]?.index;
      if (idx !== undefined && onSelect) onSelect(data[idx].label);
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a293c',
        padding: 10,
        cornerRadius: 8,
        titleFont: { size: 12 },
        bodyFont: { size: 12, weight: 'bold' },
      },
    },
    scales: {
      x: {
        grid: { display: horizontal, color: 'rgba(148,163,184,0.12)' },
        ticks: { font: { size: 11 }, color: '#64748b' },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        grid: { display: !horizontal, color: 'rgba(148,163,184,0.12)' },
        ticks: { font: { size: 11 }, color: '#64748b', precision: 0 },
        border: { display: false },
      },
    },
  };

  return (
    <div style={{ height }} className="w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export const HorizontalBars: React.FC<{
  data: Datum[];
  onSelect?: (label: string) => void;
}> = ({ data, onSelect }) => {
  const height = Math.max(180, data.length * 44);
  return <BarChart data={data} height={height} horizontal onSelect={onSelect} />;
};

export const DonutChart: React.FC<{
  data: { label: string; value: number; color: string }[];
  size?: number;
  onSelect?: (label: string) => void;
}> = ({ data, size = 160, onSelect }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  const chartData: ChartData<'doughnut'> = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        data: data.map((d) => d.value),
        backgroundColor: data.map((d) => d.color),
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 6,
      },
    ],
  };

  const options: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    onClick: (_, elements) => {
      const idx = elements[0]?.index;
      if (idx !== undefined && onSelect) onSelect(data[idx].label);
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a293c',
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => {
            const v = Number(ctx.raw || 0);
            const pct = total ? Math.round((v / total) * 100) : 0;
            return ` ${v} (${pct}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <Doughnut data={chartData} options={options} />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-primary">{total}</span>
          <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Total</span>
        </div>
      </div>
      <ul className="space-y-2">
        {data.map((d) => (
          <li key={d.label}>
            <button
              type="button"
              onClick={() => onSelect?.(d.label)}
              className="flex items-center gap-2 text-left text-xs text-slate-600 hover:text-primary"
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
              <span className="font-medium">{d.label}</span>
              <span className="text-slate-400">
                {d.value} ({total ? Math.round((d.value / total) * 100) : 0}%)
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const SparkTrend: React.FC<{ values: number[]; color?: string }> = ({
  values,
  color = '#059669',
}) => {
  const data: ChartData<'line'> = {
    labels: values.map((_, i) => `${i + 1}`),
    datasets: [
      {
        data: values,
        borderColor: color,
        backgroundColor: 'rgba(5,150,105,0.08)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 3,
        borderWidth: 2,
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
      x: { display: false },
      y: { display: false, beginAtZero: true },
    },
  };

  return (
    <div className="h-9 w-28">
      <Line data={data} options={options} />
    </div>
  );
};