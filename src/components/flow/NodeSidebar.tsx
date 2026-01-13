import React from 'react';
import { MessageSquare, Zap, Clock, GitBranch, Hand } from 'lucide-react';

const nodeTypes = [
    { type: 'trigger', label: 'Trigger', icon: Zap },
    { type: 'intent', label: 'Intent AI', icon: GitBranch },
    { type: 'message', label: 'Message', icon: MessageSquare },
    { type: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
    { type: 'wait', label: 'Wait / Delay', icon: Clock },
    { type: 'followup', label: 'Follow Up', icon: Hand },
];

interface NodeSidebarProps {
    onAddNode?: (type: string) => void;
}

export function NodeSidebar({ onAddNode }: NodeSidebarProps) {
    const onDragStart = (event: React.DragEvent, nodeType: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className="w-64 border-r bg-card flex flex-col h-full">
            <div className="p-4 border-b">
                <h3 className="font-semibold text-sm">Components</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
                <div className="space-y-3">
                    {nodeTypes.map((node) => (
                        <div
                            key={node.type}
                            className="flex items-center gap-3 p-3 rounded-lg border bg-secondary/20 cursor-grab hover:ring-2 hover:ring-primary/20 transition-all hover:bg-secondary/40 active:scale-95"
                            onDragStart={(event) => onDragStart(event, node.type)}
                            onClick={() => onAddNode?.(node.type)}
                            draggable
                        >
                            <node.icon className="h-5 w-5 text-muted-foreground" />
                            <div className="text-sm font-medium">{node.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 border-t bg-muted/20">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                    <p className="text-xs text-blue-800 dark:text-blue-100">
                        Drag or click components to add them to the canvas.
                    </p>
                </div>
            </div>
        </aside>
    );
}
