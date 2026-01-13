import React from 'react';
import { Send, BarChart3, Globe } from 'lucide-react';

export function DeliveryDashboard() {
    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Delivery</h1>
                <p className="text-muted-foreground mt-1 text-lg">Manage WhatsApp operational metrics and templates.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Sent Today', value: '12,450', icon: Send, trend: '+12%', color: 'text-blue-500' },
                    { label: 'Delivered', value: '98.2%', icon: Globe, trend: '+0.5%', color: 'text-green-500' },
                    { label: 'Avg Cost/Conv', value: '$0.04', icon: BarChart3, trend: '-2%', color: 'text-purple-500' },
                ].map((stat, i) => (
                    <div key={i} className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-lg bg-secondary/50 ${stat.color}`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{stat.trend}</span>
                        </div>
                        <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                        <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border bg-card text-card-foreground p-8 text-center py-20 border-dashed">
                <div className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4">
                    <BarChart3 className="h-12 w-12" />
                </div>
                <h3 className="text-lg font-semibold">Detailed Analytics Coming Soon</h3>
                <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                    We are building advanced reporting for conversations, templates, and AI token usage.
                </p>
            </div>
        </div>
    );
}
