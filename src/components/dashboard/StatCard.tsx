import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatCardProps {
    title: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon: LucideIcon;
    description?: string;
}

export function StatCard({ title, value, change, trend, icon: Icon, description }: StatCardProps) {
    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft hover:shadow-medium transition-all duration-300 group">
            <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{title}</h3>
                <div className="h-8 w-8 rounded-lg bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    <Icon className="h-4 w-4" />
                </div>
            </div>
            <div className="p-6 pt-0">
                <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
                {(change || description) && (
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                        {change && (
                            <span
                                className={cn(
                                    "px-1.5 py-0.5 rounded-md text-[10px] font-bold",
                                    trend === 'up'
                                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                                        : trend === 'down'
                                            ? "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                                            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                                )}
                            >
                                {change}
                            </span>
                        )}
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
