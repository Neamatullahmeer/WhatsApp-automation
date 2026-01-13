import React, { createContext, useContext, useState, useEffect } from 'react';

export interface WhatsAppNumber {
    id: string;
    phoneNumber: string;
    name: string;
    provider: 'Meta' | 'Twilio' | 'Gupshup';
    status: 'Connected' | 'Disconnected' | 'Sandbox';
    qualityRating: 'High' | 'Medium' | 'Low';
    templateStatus: 'Approved' | 'Review' | 'Rejected';
    webhookStatus: 'Active' | 'Inactive';
}

interface AppContextType {
    activeNumber: WhatsAppNumber | null;
    environment: 'sandbox' | 'live';
    connectedNumbers: WhatsAppNumber[];
    setActiveNumber: (number: WhatsAppNumber | null) => void;
    setEnvironment: (env: 'sandbox' | 'live') => void;
    connectNumber: (number: WhatsAppNumber) => void;
    disconnectNumber: (id: string) => void;
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialNumbers: WhatsAppNumber[] = [
    {
        id: '1',
        phoneNumber: '+1 (555) 123-4567',
        name: 'Main Support',
        provider: 'Meta',
        status: 'Connected',
        qualityRating: 'High',
        templateStatus: 'Approved',
        webhookStatus: 'Active'
    },
    {
        id: '2',
        phoneNumber: '+1 (555) 987-6543',
        name: 'Sandbox Test',
        provider: 'Meta',
        status: 'Sandbox',
        qualityRating: 'Medium',
        templateStatus: 'Review',
        webhookStatus: 'Inactive'
    }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [activeNumber, setActiveNumber] = useState<WhatsAppNumber | null>(initialNumbers[0]);
    const [environment, setEnvironment] = useState<'sandbox' | 'live'>('live');
    const [connectedNumbers, setConnectedNumbers] = useState<WhatsAppNumber[]>(initialNumbers);

    const connectNumber = (number: WhatsAppNumber) => {
        setConnectedNumbers(prev => [...prev, number]);
    };

    const disconnectNumber = (id: string) => {
        setConnectedNumbers(prev => prev.filter(n => n.id !== id));
        if (activeNumber?.id === id) {
            setActiveNumber(null);
        }
    };

    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            return (saved === 'light' || saved === 'dark') ? saved : 'light';
        }
        return 'light';
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

    return (
        <AppContext.Provider value={{
            activeNumber,
            environment,
            connectedNumbers,
            setActiveNumber,
            setEnvironment,
            connectNumber,
            disconnectNumber,
            theme,
            toggleTheme
        }}>
            {children}
        </AppContext.Provider>
    );
};

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
