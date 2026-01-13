import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import { NodeCard, type NodeData } from './NodeCard';
import { MessageCircle } from 'lucide-react';

export const SendWhatsAppNode = memo((props: { id: string; data: NodeData; selected: boolean }) => {
    const { data } = props;
    const template = data.config?.templateName || 'marketing_v1';
    const phone = data.config?.phoneNumber || '{{contact.phone}}';

    return (
        <NodeCard
            {...props}
            title="WhatsApp API"
            icon={MessageCircle}
            color="bg-green-100 dark:bg-green-900/20"
            handles={[
                { type: 'target', position: Position.Top },
                { type: 'source', position: Position.Bottom }
            ]}
        >
            <div className="space-y-2 font-mono text-[10px]">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">To:</span>
                    <span>{phone}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Template:</span>
                    <span className="text-green-600 truncate max-w-[100px]">{template}</span>
                </div>
            </div>
        </NodeCard>
    );
});
