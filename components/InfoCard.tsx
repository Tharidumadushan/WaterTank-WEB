import React from 'react';

interface InfoCardProps {
    title: string;
    value: string | number;
    unit: string;
    icon: React.ReactNode;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, value, unit, icon }) => (
    <div className="relative bg-slate-800/60 backdrop-blur-md rounded-xl shadow-lg border border-slate-700 group transition-all duration-300 hover:border-sky-400/30">
        <div className="absolute -inset-px bg-gradient-to-r from-sky-500 to-indigo-500 rounded-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300 blur-lg pointer-events-none"></div>
        <div className="relative p-6 flex items-center gap-4">
            <div className="text-sky-400 p-3 bg-slate-700/50 rounded-full border border-slate-600">
                {icon}
            </div>
            <div>
                <p className="text-slate-400 text-sm">{title}</p>
                <p className="text-2xl font-bold text-white">
                    {typeof value === 'number' ? value.toFixed(2) : value} 
                    <span className="text-lg text-slate-300 ml-1">{unit}</span>
                </p>
            </div>
        </div>
    </div>
);