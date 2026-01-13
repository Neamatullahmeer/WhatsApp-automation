import React from 'react';

export function Placeholder({ title }: { title: string }) {
    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50/50">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <p className="mt-2 text-gray-500">This module is under development.</p>
        </div>
    );
}
