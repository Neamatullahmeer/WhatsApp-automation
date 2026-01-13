import React from 'react';
import { FlowCanvas } from '../components/flow/FlowCanvas';
import { Save, Play, Download } from 'lucide-react';

import { useReactFlow } from '@xyflow/react';
import { useApp } from '../context/AppContext';

function FlowBuilderHeader() {
    const { getNodes } = useReactFlow();
    const { activeNumber } = useApp();

    const handlePublish = () => {
        if (!activeNumber) {
            alert("Cannot Publish: No WhatsApp number selected. Please select a number from the dashboard or header.");
            return;
        }

        if (activeNumber.webhookStatus !== 'Active') {
            alert(`Cannot Publish: Webhook is inactive for ${activeNumber.name}. Please check settings.`);
            return;
        }

        const nodes = getNodes();
        const hasWhatsAppNode = nodes.some(node => node.type === 'whatsapp');

        if (!hasWhatsAppNode) {
            alert("Cannot Publish: Flow must contain at least one 'Send WhatsApp' node.");
            return;
        }

        alert(`Flow published successfully to ${activeNumber.name}!`);
    };

    return (
        <div className="h-14 border-b flex items-center justify-between px-4 bg-background z-10 shrink-0">
            <div className="flex items-center gap-2">
                <h2 className="font-semibold text-sm">Welcome Flow</h2>
                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full border border-green-200 font-medium">Active</span>
            </div>
            <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary rounded-md transition-colors">
                    <Download className="h-3.5 w-3.5" />
                    Export
                </button>
                <button
                    onClick={handlePublish}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-md shadow-sm transition-all hover:shadow-md"
                >
                    <Save className="h-3.5 w-3.5" />
                    Publish
                </button>
            </div>
        </div>
    );
}

export function FlowBuilder() {
    return (
        <div className="h-full bg-background overflow-hidden flex flex-col">
            <FlowCanvas>
                <FlowBuilderHeader />
            </FlowCanvas>
        </div>
    );
}
