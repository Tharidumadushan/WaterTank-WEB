
import React from 'react';
import { SensorData } from '../types';
import { WaterTank } from './WaterTank';
import { InfoCard } from './InfoCard';

const DropletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a5 5 0 01-.5-10C9.5 2.5 12 0 12 0s2.5 2.5 5.5 6a5 5 0 01-.5 10h-11z" /></svg>;
const RulerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" /></svg>;
const StatusIcon: React.FC<{ level: number }> = ({ level }) => {
    let color = "text-green-400";
    if (level < 20) color = "text-red-400";
    else if (level < 50) color = "text-yellow-400";
    return <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}

interface DashboardProps {
  data: SensorData;
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const getStatusText = (level: number) => {
    if (level < 20) return "Critically Low";
    if (level < 50) return "Low";
    if (level > 95) return "Full";
    return "Normal";
  };
  
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 p-4">
      <WaterTank level={data.level} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 w-full max-w-md lg:max-w-xs">
        <InfoCard title="Current Capacity" value={data.capacityL} unit="L" icon={<DropletIcon />} />
        <InfoCard title="Filled Height" value={data.filledHeight} unit="cm" icon={<RulerIcon />} />
        <div className="sm:col-span-2 lg:col-span-1">
          <InfoCard title="Tank Status" value={getStatusText(data.level)} unit="" icon={<StatusIcon level={data.level} />} />
        </div>
      </div>
    </div>
  );
};
