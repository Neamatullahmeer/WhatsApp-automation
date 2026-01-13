import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AppLayout() {
    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 overflow-hidden selection:bg-blue-100 dark:selection:bg-blue-900/30">
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden relative">
                <Header />
                <main className="flex-1 overflow-hidden bg-slate-50/50 dark:bg-slate-950/50 relative flex flex-col">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
