
import React from 'react';
import { SensorData, HistoryEntry } from '../types';
import { HistoryChart } from './HistoryChart';
import { InfoCard } from './InfoCard';

const DistanceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" /></svg>;

interface RawDataInfoProps {
  data: SensorData;
  history: HistoryEntry[];
}

export const RawDataInfo: React.FC<RawDataInfoProps> = ({ data, history }) => {
  return (
    <div className="space-y-8">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard title="Sensor Distance" value={data.distance} unit="cm" icon={<DistanceIcon/>} />
        <InfoCard title="Filled Height" value={data.filledHeight} unit="cm" icon={<DistanceIcon/>} />
      </div>
      <div className="bg-slate-800/70 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4 px-2">Distance History</h3>
        <HistoryChart history={history} dataKey="distance" name="Distance" unit="cm" color="#a78bfa" />
      </div>
    </div>
  );
};
