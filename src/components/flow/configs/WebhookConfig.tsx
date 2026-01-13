import React from 'react';
import { Save } from 'lucide-react';

interface ConfigProps {
    data: any;
    onChange: (data: any) => void;
}

export function WebhookConfig({ data, onChange }: ConfigProps) {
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
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Webhook URL</label>
                <input
                    type="text"
                    value={config.webhookUrl || ''}
                    onChange={(e) => handleChange('webhookUrl', e.target.value)}
                    placeholder="/api/webhook/..."
                    className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <p className="text-[10px] text-muted-foreground mt-1">
                    The endpoint URL that will trigger this flow.
                </p>
            </div>

            <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Method</label>
                <select
                    value={config.method || 'POST'}
                    onChange={(e) => handleChange('method', e.target.value)}
                    className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                </select>
            </div>

            <div className="p-3 bg-secondary/30 rounded border text-xs">
                <p className="font-semibold mb-1">Payload Preview:</p>
                <pre className="text-[10px] text-muted-foreground overflow-x-auto">
                    {`{
  "phone": "+1234567890",
  "message": "Hello",
  "timestamp": 123456789
}`}
                </pre>
            </div>
        </div>
    );
}
