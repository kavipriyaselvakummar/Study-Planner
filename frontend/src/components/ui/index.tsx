import React from 'react';

export const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm ${className}`}>
        {children}
    </div>
);

export const Button = ({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button
        className={`px-4 py-2 rounded-xl font-bold transition-all transform active:scale-95 disabled:opacity-50 ${className}`}
        {...props}
    >
        {children}
    </button>
);

export const StatCard = ({ label, value, icon: Icon, colorClass, trend }: { label: string, value: string | number, icon: any, colorClass: string, trend?: string }) => (
    <Card className="p-6">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{label}</p>
                <h3 className="text-3xl font-black mt-2 text-slate-800 dark:text-white">{value}</h3>
                {trend && <p className="text-xs font-bold mt-2 text-emerald-500">{trend}</p>}
            </div>
            <div className={`p-3 rounded-2xl ${colorClass}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
        </div>
    </Card>
);
