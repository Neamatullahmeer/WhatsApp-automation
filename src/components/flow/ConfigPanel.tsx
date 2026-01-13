import React from 'react';
import { X, Save } from 'lucide-react';
import { WebhookConfig } from './configs/WebhookConfig';
import { IntentConfig } from './configs/IntentConfig';
import { ResponseConfig } from './configs/ResponseConfig';
import { SendConfig } from './configs/SendConfig';
import { WaitConfig } from './configs/WaitConfig';
import { FollowupConfig } from './configs/FollowupConfig';

interface ConfigPanelProps {
    selectedNode: any;
    onClose: () => void;
    onNodeUpdate: (id: string, data: any) => void;
}

export function ConfigPanel({ selectedNode, onClose, onNodeUpdate }: ConfigPanelProps) {
    if (!selectedNode) return null;

    const handleDataChange = (newData: any) => {
        onNodeUpdate(selectedNode.id, newData);
    };

    const handleLabelChange = (label: string) => {
        handleDataChange({ ...selectedNode.data, label });
    };

    const renderConfig = () => {
        switch (selectedNode.type) {
            case 'trigger': return <WebhookConfig data={selectedNode.data} onChange={handleDataChange} />;
            case 'intent': return <IntentConfig data={selectedNode.data} onChange={handleDataChange} />;
            case 'message': return <ResponseConfig data={selectedNode.data} onChange={handleDataChange} />;
            case 'whatsapp': return <SendConfig data={selectedNode.data} onChange={handleDataChange} />;
            case 'wait': return <WaitConfig data={selectedNode.data} onChange={handleDataChange} />;
            case 'followup': return <FollowupConfig data={selectedNode.data} onChange={handleDataChange} />;
            default: return <div className="text-sm text-muted-foreground p-4">No configuration available for this node type.</div>;
        }
    };

    return (
        <aside className="w-80 border-l bg-card p-0 flex flex-col h-full animate-in slide-in-from-right duration-300">
            <div className="h-14 border-b flex items-center justify-between px-4">
                <span className="font-semibold text-sm">Configure Node</span>
                <button onClick={onClose} className="p-1 hover:bg-secondary rounded-md">
                    <X className="h-4 w-4" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">Label</label>
                    <input
                        type="text"
                        value={selectedNode.data?.label || ''}
                        onChange={(e) => handleLabelChange(e.target.value)}
                        className="w-full h-9 rounded-md border bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>

                <div className="border-t pt-4">
                    {renderConfig()}
                </div>
            </div>

            <div className="p-4 border-t">
                <button onClick={onClose} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground h-10 rounded-md font-medium hover:bg-primary/90">
                    <Save className="h-4 w-4" />
                    Save Changes
                </button>
            </div>
        </aside>
    );
}
