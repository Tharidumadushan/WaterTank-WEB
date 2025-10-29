
import React from 'react';
import { SensorData, HistoryEntry } from '../types';
import { HistoryChart } from './HistoryChart';
import { InfoCard } from './InfoCard';

const VoltageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const CurrentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l7 7-7 7z" /></svg>;
const PowerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11.414 15H9.586a1 1 0 01-.707-.293L7 12.828m3-3l2.293-2.293a1 1 0 011.414 0L15.414 9" /></svg>;


interface BatteryInfoProps {
  data: SensorData;
  history: HistoryEntry[];
}

export const BatteryInfo: React.FC<BatteryInfoProps> = ({ data, history }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InfoCard title="Voltage" value={data.voltage} unit="V" icon={<VoltageIcon/>} />
        <InfoCard title="Current" value={data.current} unit="mA" icon={<CurrentIcon/>} />
        <InfoCard title="Power" value={data.power} unit="mW" icon={<PowerIcon/>} />
      </div>
      <div className="bg-slate-800/70 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4 px-2">Voltage History</h3>
        <HistoryChart history={history} dataKey="voltage" name="Voltage" unit="V" color="#38bdf8" />
      </div>
    </div>
  );
};
