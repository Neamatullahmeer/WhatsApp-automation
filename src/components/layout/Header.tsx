import { Search, Bell, HelpCircle, ChevronDown, Smartphone, Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';

export function Header() {
    const { activeNumber, environment, theme, toggleTheme } = useApp();

    return (
        <header className="flex h-16 items-center justify-between border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 z-20 transition-colors duration-300">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-96 group">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for everything..."
                        className="h-9 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500/50 transition-all font-medium placeholder:text-slate-400"
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                {activeNumber ? (
                    <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft">
                        <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                            <Smartphone className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-tight">{activeNumber.name}</span>
                            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">{activeNumber.phoneNumber}</span>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400 ml-1" />
                    </div>
                ) : (
                    <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 text-slate-400 text-xs font-medium uppercase tracking-wider">
                        No Number Selected
                    </div>
                )}

                <div className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-all",
                    environment === 'live'
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-emerald-800"
                        : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/10 dark:text-amber-400 dark:border-amber-800"
                )}>
                    <span className={cn(
                        "h-2 w-2 rounded-full shadow-[0_0_8px_rgba(var(--color),0.5)]",
                        environment === 'live' ? "bg-emerald-500" : "bg-amber-500"
                    )}></span>
                    {environment === 'live' ? 'Live' : 'Sandbox'}
                    <ChevronDown className="h-3 w-3 opacity-50" />
                </div>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>

                <div className="flex items-center gap-1.5">
                    <button
                        onClick={toggleTheme}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-all group"
                        title={theme === 'light' ? "Dark Mode" : "Light Mode"}
                    >
                        {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    </button>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-all">
                        <Bell className="h-4 w-4" />
                    </button>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-all">
                        <HelpCircle className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </header>

    );
}
