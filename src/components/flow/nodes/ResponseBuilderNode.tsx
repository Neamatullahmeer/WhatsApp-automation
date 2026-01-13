import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import { NodeCard, type NodeData } from './NodeCard';
import { MessageSquareText } from 'lucide-react';

export const ResponseBuilderNode = memo((props: { id: string; data: NodeData; selected: boolean }) => {
    const { data } = props;
    const message = data.config?.message || 'Hello! How can I help you?';

    return (
        <NodeCard
            {...props}
            title="Send Message"
            icon={MessageSquareText}
            color="bg-blue-100 dark:bg-blue-900/20"
            handles={[
                { type: 'target', position: Position.Left },
                { type: 'source', position: Position.Right }
            ]}
        >
            <div className="bg-secondary/30 p-2 rounded-md italic text-muted-foreground border-l-2 border-primary/50 text-[10px] line-clamp-3">
                "{message}"
            </div>
        </NodeCard>
    );
});
