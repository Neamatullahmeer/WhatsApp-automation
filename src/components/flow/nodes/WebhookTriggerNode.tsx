import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import { NodeCard, type NodeData } from './NodeCard';
import { Webhook } from 'lucide-react';

export const WebhookTriggerNode = memo((props: { id: string; data: NodeData; selected: boolean }) => {
    const { data } = props;
    const method = data.config?.method || 'POST';
    const url = data.config?.webhookUrl || '/api/webhook/v1/trigger';

    return (
        <NodeCard
            {...props}
            title="Webhook Trigger"
            icon={Webhook}
            color="bg-pink-100 dark:bg-pink-900/20"
            handles={[{ type: 'source', position: Position.Bottom }]}
        >
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] bg-secondary px-1.5 py-0.5 rounded uppercase">{method}</span>
                    <span className="text-[10px] text-green-600 font-medium">Active</span>
                </div>
                <div className="bg-secondary/50 p-2 rounded border border-dashed border-secondary-foreground/20 break-all font-mono text-[10px] text-muted-foreground">
                    {url}
                </div>
            </div>
        </NodeCard>
    );
});
