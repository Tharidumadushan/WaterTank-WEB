import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area } from 'recharts';
import { HistoryEntry } from '../types';

interface HistoryChartProps {
  history: HistoryEntry[];
  dataKey: keyof HistoryEntry;
  name: string;
  unit: string;
  color: string;
}

export const HistoryChart: React.FC<HistoryChartProps> = ({ history, dataKey, name, unit, color }) => {
  if (history.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        Waiting for historical data...
      </div>
    );
  }

  const gradientId = `gradient-${dataKey.toString()}`;

  return (
    <div className="w-full h-64 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={history}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={(time) => new Date(time).toLocaleTimeString()} 
            stroke="rgba(255, 255, 255, 0.7)"
          />
          <YAxis 
            stroke="rgba(255, 255, 255, 0.7)"
            label={{ value: unit, angle: -90, position: 'insideLeft', fill: 'rgba(255, 255, 255, 0.7)' }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: '1px solid rgba(255, 255, 255, 0.2)' }}
            labelStyle={{ color: '#cbd5e1' }}
            formatter={(value) => [`${Number(value).toFixed(2)} ${unit}`, name]}
            labelFormatter={(label) => new Date(label).toLocaleString()}
          />
          <Legend wrapperStyle={{ color: '#e2e8f0' }} />
          <Line type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
          {/* FIX: The 'stroke' prop expects a string, not a boolean. Using "none" to disable the stroke. */}
          <Area type="monotone" dataKey={dataKey} stroke="none" fillOpacity={1} fill={`url(#${gradientId})`} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};