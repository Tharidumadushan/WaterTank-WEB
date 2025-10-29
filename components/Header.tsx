import React from 'react';
import { ViewType } from '../types';
import { DashboardIcon, BatteryIcon, ThermometerIcon, ChartBarIcon, UsbIcon } from './Icons';

interface HeaderProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  isConnected: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

const NavButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
            isActive
                ? 'bg-sky-500/10 text-sky-300 border border-sky-500/50 shadow-md'
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
        }`}
    >
        {children}
    </button>
);


export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, isConnected, onConnect, onDisconnect }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-lg p-4 shadow-lg sticky top-0 z-50 border-b border-slate-700/50">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider">
          Water Tank Monitor
        </h1>
        <nav className="flex flex-wrap items-center gap-2">
            <NavButton onClick={() => setActiveView('dashboard')} isActive={activeView === 'dashboard'}><DashboardIcon className="w-5 h-5"/> Dashboard</NavButton>
            <NavButton onClick={() => setActiveView('battery')} isActive={activeView === 'battery'}><BatteryIcon className="w-5 h-5"/> Battery</NavButton>
            <NavButton onClick={() => setActiveView('temperature')} isActive={activeView === 'temperature'}><ThermometerIcon className="w-5 h-5"/> Temp</NavButton>
            <NavButton onClick={() => setActiveView('raw')} isActive={activeView === 'raw'}><ChartBarIcon className="w-5 h-5"/> Raw Data</NavButton>
        </nav>
        <button
            onClick={isConnected ? onDisconnect : onConnect}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg outline-none focus-visible:ring-2 ${
                isConnected ? 'bg-red-500 hover:bg-red-600 focus-visible:ring-red-400' : 'bg-green-500 hover:bg-green-600 focus-visible:ring-green-400'
            }`}
        >
          <UsbIcon className="w-6 h-6"/>
          {isConnected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
    </header>
  );
};