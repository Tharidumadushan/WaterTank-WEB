
import React from 'react';
import { SensorData, HistoryEntry } from '../types';
import { HistoryChart } from './HistoryChart';
import { InfoCard } from './InfoCard';
import { ThermometerIcon } from './Icons';

interface TemperatureInfoProps {
  data: SensorData;
  history: HistoryEntry[];
}

export const TemperatureInfo: React.FC<TemperatureInfoProps> = ({ data, history }) => {
  return (
    <div className="space-y-8">
      <div className="max-w-sm mx-auto">
         <InfoCard title="Temperature" value={data.temp} unit="°C" icon={<ThermometerIcon className="w-6 h-6"/>} />
      </div>
      <div className="bg-slate-800/70 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4 px-2">Temperature History</h3>
        <HistoryChart history={history} dataKey="temp" name="Temperature" unit="°C" color="#f87171" />
      </div>
    </div>
  );
};
