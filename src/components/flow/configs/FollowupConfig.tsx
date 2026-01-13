import React from 'react';

interface ConfigProps {
    data: any;
    onChange: (data: any) => void;
}

export function FollowupConfig({ data, onChange }: ConfigProps) {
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
            <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Max Attempts</label>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={config.attempts || 3}
                        onChange={(e) => handleChange('attempts', parseInt(e.target.value))}
                        className="flex-1"
                    />
                    <span className="text-sm font-semibold w-8 text-center">{config.attempts || 3}</span>
                </div>
            </div>

            <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Interval between attempts</label>
                <select
                    value={config.interval || '2h'}
                    onChange={(e) => handleChange('interval', e.target.value)}
                    className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                    <option value="15m">15 Minutes</option>
                    <option value="30m">30 Minutes</option>
                    <option value="1h">1 Hour</option>
                    <option value="2h">2 Hours</option>
                    <option value="24h">24 Hours</option>
                </select>
            </div>

            <div className="space-y-2 pt-2 border-t">
                <label className="block text-xs font-medium text-muted-foreground">Failure Action</label>
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <input
                            type="radio"
                            name="fail_action"
                            id="fail_end"
                            defaultChecked
                            className="text-primary focus:ring-primary"
                        />
                        <label htmlFor="fail_end" className="text-xs">End Flow</label>
                    </div>
                    <div className="flex items-center gap-2">
                        <input
                            type="radio"
                            name="fail_action"
                            id="fail_handoff"
                            className="text-primary focus:ring-primary"
                        />
                        <label htmlFor="fail_handoff" className="text-xs">Mark for Human Review</label>
                    </div>
                </div>
            </div>
        </div>
    );
}
