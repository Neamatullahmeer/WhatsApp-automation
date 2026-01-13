import React, { useState } from 'react';
import { Smartphone, Plus, MoreHorizontal, CheckCircle2, AlertCircle, RefreshCw, Trash2, Globe } from 'lucide-react';
import { useApp, type WhatsAppNumber } from '../context/AppContext';
import { cn } from '../lib/utils';

export function WhatsAppNumbers() {
    const { connectedNumbers, activeNumber, setActiveNumber, connectNumber, disconnectNumber } = useApp();
    const [isConnecting, setIsConnecting] = useState(false);

    const handleConnect = () => {
        setIsConnecting(true);
        // Simulate API call
        setTimeout(() => {
            connectNumber({
                id: Math.random().toString(),
                phoneNumber: '+1 (555) 000-9999',
                name: 'New Support Line',
                provider: 'Twilio',
                status: 'Connected',
                qualityRating: 'High',
                templateStatus: 'Review',
                webhookStatus: 'Active'
            });
            setIsConnecting(false);
        }, 1500);
    };

    return (
        <div className="space-y-8 overflow-y-auto p-8 h-full bg-slate-50/30 dark:bg-slate-950/30 animate-in fade-in duration-500">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">WhatsApp Numbers</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage your enterprise WhatsApp Business API connections.</p>
                </div>
                <button
                    onClick={handleConnect}
                    disabled={isConnecting}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-premium transition-all active:scale-95 disabled:opacity-50"
                >
                    {isConnecting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                    Connect Number
                </button>
            </div>

            <div className="grid gap-6">
                {connectedNumbers.map((number) => (
                    <div
                        key={number.id}
                        className={cn(
                            "group rounded-2xl border bg-white dark:bg-slate-900 shadow-soft transition-all duration-300 p-8",
                            activeNumber?.id === number.id
                                ? "border-blue-500 ring-4 ring-blue-500/5"
                                : "border-slate-200 dark:border-slate-800 hover:border-blue-200"
                        )}
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-5">
                                <div className={cn(
                                    "h-14 w-14 rounded-2xl flex items-center justify-center shadow-inner transition-transform group-hover:scale-110 duration-300",
                                    number.provider === 'Meta'
                                        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20"
                                        : "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20"
                                )}>
                                    <Smartphone className="h-7 w-7" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-bold text-xl text-slate-900 dark:text-slate-100">{number.name}</h3>
                                        {activeNumber?.id === number.id && (
                                            <span className="text-[10px] bg-blue-600 text-white px-2.5 py-1 rounded-full font-black uppercase tracking-widest border-2 border-white dark:border-slate-900 shadow-soft">
                                                Active
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-slate-500 font-mono mt-1 font-medium">{number.phoneNumber}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {activeNumber?.id !== number.id && (
                                    <button
                                        onClick={() => setActiveNumber(number)}
                                        className="text-xs font-bold px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-all active:scale-95"
                                    >
                                        Set as Default
                                    </button>
                                )}
                                <button className="p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-400 dark:text-slate-600 transition-all">
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="space-y-2">
                                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Connection Status</div>
                                <div className="flex items-center gap-2">
                                    <div className={cn(
                                        "h-2 w-2 rounded-full",
                                        number.status === 'Connected' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                                    )}></div>
                                    <span className="font-bold text-sm text-slate-700 dark:text-slate-300">{number.status}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">API Provider</div>
                                <div className="flex items-center gap-2">
                                    <Globe className="h-4 w-4 text-slate-400" />
                                    <span className="font-bold text-sm text-slate-700 dark:text-slate-300">{number.provider}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Quality Rating</div>
                                <div className={cn(
                                    "font-black inline-block px-2.5 py-1 rounded-lg text-[10px] uppercase tracking-wider",
                                    number.qualityRating === 'High'
                                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"
                                        : "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                                )}>
                                    {number.qualityRating}
                                </div>
                            </div>

                            <div className="space-y-2 text-right md:text-left">
                                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Control</div>
                                <button
                                    onClick={() => disconnectNumber(number.id)}
                                    className="text-xs text-red-500 hover:text-red-600 font-bold flex items-center gap-1.5 transition-colors group/del"
                                >
                                    <Trash2 className="h-3.5 w-3.5 group-hover/del:scale-110 transition-transform" />
                                    Revoke Access
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    );
}
