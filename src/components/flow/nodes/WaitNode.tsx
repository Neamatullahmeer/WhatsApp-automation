import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import { NodeCard, type NodeData } from './NodeCard';
import { Clock } from 'lucide-react';

export const WaitNode = memo((props: { id: string; data: NodeData; selected: boolean }) => {
    const { data } = props;
    const duration = data.config?.duration || 24;
    const unit = data.config?.unit || 'hours';

    return (
        <NodeCard
            {...props}
            title="Wait Delay"
            icon={Clock}
            color="bg-orange-100 dark:bg-orange-900/20"
            handles={[
                { type: 'target', position: Position.Left },
                { type: 'source', position: Position.Right }
            ]}
        >
            <div className="flex items-center justify-center gap-1 font-bold text-lg text-orange-600 dark:text-orange-400">
                <span>{duration}</span>
                <span className="text-xs font-normal text-muted-foreground uppercase">{unit}</span>
            </div>
        </NodeCard>
    );
});
