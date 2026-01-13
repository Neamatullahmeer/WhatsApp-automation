import React, { memo } from 'react';
import { Handle, Position, useReactFlow } from '@xyflow/react';
import { type LucideIcon, GripVertical, X } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface NodeData {
    label: string;
    config?: Record<string, any>;
    [key: string]: any;
}

interface NodeCardProps {
    id: string;
    data: NodeData;
    selected?: boolean;
    icon: LucideIcon;
    color: string;
    title: string;
    children?: React.ReactNode;
    handles?: { type: 'source' | 'target'; position: Position; id?: string; style?: React.CSSProperties }[];
}

export const NodeCard = memo(({ id, data, selected, icon: Icon, color, title, children, handles }: NodeCardProps) => {
    const { deleteElements } = useReactFlow();
    const status = data.runtime?.status || 'idle';

    let statusRing = "";
    if (status === 'running') statusRing = "ring-2 ring-amber-500 border-amber-500 shadow-xl shadow-amber-500/20";
    else if (status === 'completed') statusRing = "ring-2 ring-emerald-500 border-emerald-500 shadow-xl shadow-emerald-500/20";
    else if (status === 'error') statusRing = "ring-2 ring-red-500 border-red-500 shadow-xl shadow-red-500/20";
    else if (selected) statusRing = "ring-2 ring-primary shadow-xl shadow-primary/10 translate-y-[-2px]";
    else statusRing = "shadow-md hover:shadow-lg hover:translate-y-[-2px] border border-border/50";

    const onDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        deleteElements({ nodes: [{ id }] });
    };

    return (
        <div
            className={cn(
                "min-w-72 rounded-xl bg-card transition-all text-card-foreground group relative",
                statusRing
            )}
        >
            <div className={cn("px-4 py-3 border-b flex items-center gap-3 rounded-t-xl bg-gradient-to-r via-white/5 to-transparent", color)}>
                <div className="bg-white/90 dark:bg-black/20 p-1.5 rounded-lg shadow-sm backdrop-blur-sm relative">
                    <Icon className="h-4 w-4 text-foreground/80 dark:text-foreground" />
                    {status === 'running' && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                        </span>
                    )}
                </div>
                <div className="flex-1 font-semibold text-sm tracking-tight">{title}</div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={onDelete}
                        className="p-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-md transition-colors text-muted-foreground hover:text-destructive"
                        title="Delete Node"
                    >
                        <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <GripVertical className="h-4 w-4 text-muted-foreground/50" />
                    </div>
                </div>
            </div>

            <div className="p-4 text-xs space-y-2 bg-gradient-to-b from-transparent to-muted/10 rounded-b-xl">
                {children}
                {data.runtime?.output && (
                    <div className="mt-2 text-[10px] font-mono bg-muted p-2 rounded border truncate max-w-full text-muted-foreground">
                        Last Output: {JSON.stringify(data.runtime.output)}
                    </div>
                )}
            </div>

            {handles?.map((handle, index) => (
                <Handle
                    key={`${handle.id || index}`}
                    type={handle.type}
                    position={handle.position}
                    id={handle.id}
                    style={handle.style}
                    className={cn(
                        "w-3.5 h-3.5 border-2 border-background transition-colors",
                        handle.type === 'source' ? "bg-primary hover:bg-primary/90" : "bg-muted-foreground hover:bg-foreground"
                    )}
                />
            ))}
        </div>
    );
});
