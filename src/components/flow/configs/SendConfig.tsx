import React from 'react';

interface ConfigProps {
    data: any;
    onChange: (data: any) => void;
}

export function SendConfig({ data, onChange }: ConfigProps) {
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
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Phone Number</label>
                <input
                    type="text"
                    value={config.phoneNumber || ''}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    placeholder="{{contact.phone}}"
                    className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary font-mono"
                />
                <p className="text-[10px] text-muted-foreground mt-1">
                    Use variables like <code className="bg-secondary px-1 rounded">{'{{contact.phone}}'}</code>
                </p>
            </div>

            <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Template Name</label>
                <select
                    value={config.templateName || ''}
                    onChange={(e) => handleChange('templateName', e.target.value)}
                    className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                    <option value="">Select a template...</option>
                    <option value="marketing_v1">marketing_v1 (Approved)</option>
                    <option value="order_confirmation">order_confirmation (Approved)</option>
                    <option value="shipping_update">shipping_update (Pending)</option>
                </select>
            </div>

            {config.templateName && (
                <div className="p-3 bg-secondary/30 rounded border text-xs">
                    <p className="font-semibold mb-1">Preview:</p>
                    <p className="text-muted-foreground">
                        Hello {'{{1}}'}, your order #{'{{2}}'} has been confirmed.
                    </p>
                </div>
            )}
        </div>
    );
}
