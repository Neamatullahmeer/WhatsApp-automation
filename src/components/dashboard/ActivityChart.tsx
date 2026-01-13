import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', messages: 4000, sessions: 2400 },
    { name: 'Tue', messages: 3000, sessions: 1398 },
    { name: 'Wed', messages: 2000, sessions: 9800 },
    { name: 'Thu', messages: 2780, sessions: 3908 },
    { name: 'Fri', messages: 1890, sessions: 4800 },
    { name: 'Sat', messages: 2390, sessions: 3800 },
    { name: 'Sun', messages: 3490, sessions: 4300 },
];

export function ActivityChart() {
    return (
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm col-span-4 lg:col-span-2">
            <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold leading-none tracking-tight">Weekly Activity</h3>
                <p className="text-sm text-muted-foreground">Message volume and active sessions over the last 7 days.</p>
            </div>
            <div className="p-6 pt-0 pl-0">
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorMessages" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Area type="monotone" dataKey="messages" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorMessages)" strokeWidth={2} />
                            <Area type="monotone" dataKey="sessions" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSessions)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
