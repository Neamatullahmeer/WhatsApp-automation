import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import { NodeCard, type NodeData } from './NodeCard';
import { Repeat } from 'lucide-react';

export const FollowUpNode = memo((props: { id: string; data: NodeData; selected: boolean }) => {
    const { data } = props;
    const attempts = data.config?.attempts || 3;
    const interval = data.config?.interval || '2h';

    return (
        <NodeCard
            {...props}
            title="Follow Up Logic"
            icon={Repeat}
            color="bg-indigo-100 dark:bg-indigo-900/20"
            handles={[
                { type: 'target', position: Position.Left },
                { type: 'source', position: Position.Top, id: 'success', style: { left: '80%' } },
                { type: 'source', position: Position.Right, id: 'fail', style: { top: '80%' } }
            ]}
        >
            <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-background rounded p-1 border text-center">
                    <div className="text-muted-foreground">Attempts</div>
                    <div className="font-bold">{attempts}x</div>
                </div>
                <div className="bg-background rounded p-1 border text-center">
                    <div className="text-muted-foreground">Interval</div>
                    <div className="font-bold">{interval}</div>
                </div>
            </div>
            <div className="flex justify-between mt-2 text-[9px] font-semibold uppercase text-muted-foreground">
                <span>&larr; Input</span>
                <span className="text-green-600">Success &uarr;</span>
            </div>
        </NodeCard>
    );
});
