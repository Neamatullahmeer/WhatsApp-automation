import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    MessageSquare,
    BrainCircuit,
    GitMerge,
    Send,
    Settings,
    LogOut,
    Sparkles,
    Command,
    LayoutDashboard,
    Smartphone
} from 'lucide-react';
import { cn } from '../../lib/utils';

export function Sidebar() {
    const mainNav = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'WhatsApp Numbers', icon: Smartphone, path: '/numbers' },
    ];

    const workspaceNav = [
        { name: 'Conversations', icon: MessageSquare, path: '/inbox' },
        { name: 'Brain', icon: BrainCircuit, path: '/brain' },
        { name: 'Behavior', icon: GitMerge, path: '/behavior' },
        { name: 'Delivery', icon: Send, path: '/delivery' },
    ];

    const bottomNav = [
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <aside className="w-64 border-r bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-sm flex flex-col h-screen transition-colors duration-300">
            <div className="h-16 flex items-center px-6 border-b border-sidebar-border shrink-0 gap-3">
                <div className="bg-primary/10 p-2 rounded-xl text-primary ring-1 ring-primary/20">
                    <Command className="h-5 w-5" />
                </div>
                <span className="font-semibold text-lg tracking-tight text-slate-900 dark:text-slate-100">AI OS</span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-8 overflow-y-auto no-scrollbar">
                <div className="space-y-1">
                    <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Overview
                    </div>
                    {mainNav.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                                    isActive
                                        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-100"
                                )
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && <div className="absolute left-0 w-1 h-5 bg-blue-600 rounded-r-full" />}
                                    <item.icon className={cn("h-4 w-4 transition-colors", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600")} />
                                    {item.name}
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                <div className="space-y-1">
                    <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Workplace
                    </div>
                    {workspaceNav.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                                    isActive
                                        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-100"
                                )
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && <div className="absolute left-0 w-1 h-5 bg-blue-600 rounded-r-full" />}
                                    <item.icon className={cn("h-4 w-4 transition-colors", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600")} />
                                    {item.name}
                                    {item.name === 'Brain' && (
                                        <span className="ml-auto bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5 rounded-full font-bold dark:bg-blue-900/30 dark:text-blue-400">
                                            AI
                                        </span>
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                <div className="space-y-1">
                    <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Settings
                    </div>
                    {bottomNav.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                                    isActive
                                        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-100"
                                )
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && <div className="absolute left-0 w-1 h-5 bg-blue-600 rounded-r-full" />}
                                    <item.icon className={cn("h-4 w-4 transition-colors", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600")} />
                                    {item.name}
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>
            </nav>

            <div className="p-4 border-t border-sidebar-border bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-sm">
                <div className="flex items-center gap-3 p-2 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-all group">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-premium">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">AI Agent</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                            <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Ready</p>
                        </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </aside>

    );
}
