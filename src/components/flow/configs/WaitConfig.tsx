import React from 'react';
import { cn } from '../../../lib/utils';

interface ConfigProps {
    data: any;
    onChange: (data: any) => void;
}

export function WaitConfig({ data, onChange }: ConfigProps) {
    const config = data.config || {};

    const handleChange = (field: string, value: any) => {
        onChange({
            ...data,
            config: {
                ...config,
                [field]: value
            }
        });
    };

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                <label className="block text-xs font-medium text-muted-foreground">Wait Type</label>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => handleChange('waitType', 'duration')}
                        className={cn(
                            "flex items-center justify-center gap-2 px-3 py-2 rounded-md border text-xs font-medium transition-colors",
                            (config.waitType || 'duration') === 'duration'
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-transparent hover:bg-secondary"
                        )}
                    >
                        Duration
                    </button>
                    <button
                        onClick={() => handleChange('waitType', 'event')}
                        className={cn(
                            "flex items-center justify-center gap-2 px-3 py-2 rounded-md border text-xs font-medium transition-colors",
                            config.waitType === 'event'
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-transparent hover:bg-secondary"
                        )}
                    >
                        Until Event
                    </button>
                </div>
            </div>

            {(config.waitType || 'duration') === 'duration' ? (
                <div className="space-y-4 pt-2">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Time</label>
                            <input
                                type="number"
                                value={config.duration || 1}
                                onChange={(e) => handleChange('duration', parseInt(e.target.value))}
                                className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>
                        <div className="w-1/3">
                            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Unit</label>
                            <select
                                value={config.unit || 'hours'}
                                onChange={(e) => handleChange('unit', e.target.value)}
                                className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            >
                                <option value="minutes">Mins</option>
                                <option value="hours">Hours</option>
                                <option value="days">Days</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t">
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="wait_window"
                                checked={config.useWindow || false}
                                onChange={(e) => handleChange('useWindow', e.target.checked)}
                                className="rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <label htmlFor="wait_window" className="text-xs font-medium">Wait for time window</label>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-3 pt-2">
                    <label className="block text-xs font-medium text-muted-foreground">Wait Until</label>
                    <select
                        value={config.eventType || 'reply'}
                        onChange={(e) => handleChange('eventType', e.target.value)}
                        className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="reply">Customer Reflies</option>
                        <option value="booking">Appointment Booked</option>
                        <option value="payment">Payment Received</option>
                        <option value="manual">Manual Approval</option>
                    </select>

                    <div className="pt-2">
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">Timeout (Fallback)</label>
                        <div className="flex gap-2">
                            <input
                                type="number"
                                value={config.timeout || 24}
                                className="flex-1 h-8 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                                onChange={(e) => handleChange('timeout', e.target.value)}
                            />
                            <div className="flex items-center px-2 bg-secondary rounded text-xs text-muted-foreground">Hours</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
