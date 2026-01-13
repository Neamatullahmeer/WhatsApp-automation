import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import { NodeCard, type NodeData } from './NodeCard';
import { BrainCircuit } from 'lucide-react';

export const IntentDetectorNode = memo((props: { id: string; data: NodeData; selected: boolean }) => {
    const { data } = props;
    const intents = data.config?.intents || ['greeting', 'booking', 'support'];

    // Dynamic handles for intents
    const handles = [
        { type: 'target', position: Position.Top, id: 'in' },
        ...intents.map((intent: string, i: number) => ({
            type: 'source',
            position: Position.Right,
            id: `intent-${intent}`,
            style: { top: `${(i + 1) * 20 + 40}px` } // Simple offset calculation for demo
        })),
        { type: 'source', position: Position.Right, id: 'fallback', style: { top: '100%' } }
    ] as any;

    return (
        <NodeCard
            {...props}
            title="Intent Detector"
            icon={BrainCircuit}
            color="bg-purple-100 dark:bg-purple-900/20"
            handles={[{ type: 'target', position: Position.Top }]}
        >
            <div className="space-y-1">
                <p className="text-muted-foreground mb-2">Classify user message:</p>
                {intents.map((intent: string) => (
                    <div key={intent} className="relative flex items-center justify-between bg-background border px-2 py-1 rounded-sm text-[10px]">
                        <span>#{intent}</span>
                        {/* Handle dots are rendered by React Flow, we just need space */}
                        <div className="w-2"></div>
                    </div>
                ))}
                <div className="relative flex items-center justify-between bg-muted/50 border border-dashed px-2 py-1 rounded-sm text-[10px] text-muted-foreground font-medium mt-2">
                    <span>Fallback</span>
                </div>
            </div>
        </NodeCard>
    );
});
