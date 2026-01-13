import React from 'react';
import { MessageSquare, Users, DollarSign, Activity, Calendar, Smartphone, ArrowUpRight, ArrowDownRight, UserPlus, Clock } from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { ActivityChart } from '../components/dashboard/ActivityChart';
import { useApp } from '../context/AppContext';

export function Dashboard() {
    const { connectedNumbers } = useApp();

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-500 overflow-y-auto p-8 h-full bg-slate-50/30 dark:bg-slate-950/30">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Analytics Overview</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Welcome back to your AI OS control center.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="inline-flex items-center justify-center rounded-xl text-sm font-bold transition-all border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-soft h-10 px-5 active:scale-95">
                        <Calendar className="mr-2 h-4 w-4" />
                        Last 30 Days
                    </button>
                    <button className="inline-flex items-center justify-center rounded-xl text-sm font-bold transition-all bg-blue-600 hover:bg-blue-700 text-white shadow-premium h-10 px-6 active:scale-95">
                        Download Report
                    </button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Connected Numbers"
                    value={connectedNumbers.length.toString()}
                    change="+1"
                    trend="up"
                    description="active lines"
                    icon={Smartphone}
                />
                <StatCard
                    title="Messages Sent"
                    value="14,231"
                    change="+12.5%"
                    trend="up"
                    description="past 30 days"
                    icon={MessageSquare}
                />
                <StatCard
                    title="Active Conversations"
                    value="573"
                    change="+8.2%"
                    trend="up"
                    description="currently active"
                    icon={Activity}
                />
                <StatCard
                    title="Leads Captured"
                    value="129"
                    change="+24%"
                    trend="up"
                    description="via Intent AI"
                    icon={UserPlus}
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 lg:col-span-12 xl:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 leading-none">Message Volume</h3>
                            <p className="text-slate-500 text-sm mt-1 font-medium">Real-time interaction tracking</p>
                        </div>
                        <div className="flex gap-2">
                            <span className="w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-500/10"></span>
                            <span className="w-3 h-3 rounded-full bg-purple-500 ring-4 ring-purple-500/10"></span>
                        </div>
                    </div>
                    <ActivityChart />
                </div>

                <div className="col-span-3 lg:col-span-12 xl:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft p-8">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-6">Pending Follow-ups</h3>
                    <div className="space-y-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-start gap-4 pb-4 last:pb-0 border-b border-slate-100 dark:border-slate-800 last:border-0 group transition-all cursor-pointer">
                                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">Booking Reminder</p>
                                    <p className="text-xs font-medium text-slate-500 mt-1">For +1 (555) 123-456{i}</p>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tight">
                                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">Today</span>
                                        <span className="text-blue-600 dark:text-blue-400">14:30 PM</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full text-xs font-bold text-slate-400 hover:text-blue-600 mt-4 uppercase tracking-widest transition-colors">View all pending items</button>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-soft group hover:border-emerald-200 transition-all">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 group-hover:text-emerald-600 transition-colors">Follow-up Success</h3>
                        <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <ArrowUpRight className="h-4 w-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-black text-slate-900 dark:text-slate-100">84.2%</div>
                    <p className="text-xs font-medium text-slate-500 mt-1">Users replying to follow-up triggers</p>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-6 overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[84%] shadow-[0_0_12px_rgba(16,185,129,0.4)]"></div>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-soft group hover:border-blue-200 transition-all">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors">AI Resolution</h3>
                        <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                            <ArrowUpRight className="h-4 w-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-black text-slate-900 dark:text-slate-100">92.1%</div>
                    <p className="text-xs font-medium text-slate-500 mt-1">Inbound resolved without humans</p>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-6 overflow-hidden">
                        <div className="h-full bg-blue-600 w-[92%] shadow-[0_0_12px_rgba(37,99,235,0.4)]"></div>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-soft group hover:border-red-200 transition-all">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 group-hover:text-red-600 transition-colors">Block Rate</h3>
                        <div className="h-8 w-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                            <ArrowDownRight className="h-4 w-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-black text-slate-900 dark:text-slate-100">0.8%</div>
                    <p className="text-xs font-medium text-slate-500 mt-1">Negative feedback or number blocks</p>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-6 overflow-hidden">
                        <div className="h-full bg-red-500 w-[0.8%] shadow-[0_0_12px_rgba(239,68,68,0.4)]"></div>
                    </div>
                </div>
            </div>
        </div>

    );
}
