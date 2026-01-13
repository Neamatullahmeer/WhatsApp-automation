import React, { useCallback, useState } from 'react';
import {
    ReactFlow,
    Controls,
    Background,
    addEdge,
    useNodesState,
    useEdgesState,
    type Connection,
    type Edge,
    ReactFlowProvider,
    MiniMap,
    BackgroundVariant
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Play, PlayCircle, Terminal, XCircle, RotateCcw } from 'lucide-react';
import { cn } from '../../lib/utils';
import { executeNode, getNextNode, type NodeRuntimeLog, type SimulationContext } from '../../lib/flowEngine';

import { NodeSidebar } from './NodeSidebar';
import { ConfigPanel } from './ConfigPanel';
import { nodeTypes } from './nodeTypes';

const initialNodes = [
    { id: '1', position: { x: 250, y: 100 }, data: { label: 'Start Trigger', config: { method: 'POST', webhookUrl: '/api/v1/trigger' } }, type: 'trigger' },
    { id: '2', position: { x: 250, y: 300 }, data: { label: 'Welcome', config: { message: 'Hello! Welcome to our service.' } }, type: 'message' },
];
const initialEdges = [{ id: 'e1-2', source: '1', target: '2' }];

let id = 0;
const getId = () => `dndnode_${id++}`;

function Flow({ children }: { children?: React.ReactNode }) {
    const [nodes, setNodes, onNodesChange] = useNodesState<any>(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
    const [selectedNode, setSelectedNode] = useState<any>(null);
    const [isRunning, setIsRunning] = useState(false);
    const [logs, setLogs] = useState<NodeRuntimeLog[]>([]);
    const [showLogs, setShowLogs] = useState(false);

    const onConnect = useCallback((params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');

            if (typeof type === 'undefined' || !type) {
                return;
            }

            const position = reactFlowInstance.screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            const newNode = {
                id: getId(),
                type,
                position,
                data: { label: `New ${type}`, config: {} },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [reactFlowInstance, setNodes],
    );

    const onNodeClick = useCallback((event: React.MouseEvent, node: any) => {
        setSelectedNode(node);
    }, []);

    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
    }, []);

    const onNodeUpdate = useCallback((id: string, newData: any) => {
        setNodes((nds) => nds.map((node) => {
            if (node.id === id) {
                const updatedNode = { ...node, data: newData };
                if (selectedNode && selectedNode.id === id) {
                    setSelectedNode(updatedNode);
                }
                return updatedNode;
            }
            return node;
        }));
    }, [setNodes, selectedNode]);

    const runSimulation = async () => {
        if (isRunning) return;
        setIsRunning(true);
        setLogs([]);
        setShowLogs(true);

        // Reset all nodes
        setNodes((nds) => nds.map(n => ({
            ...n,
            data: { ...n.data, runtime: { status: 'idle', logs: [] } }
        })));

        const context: SimulationContext = {
            messages: [],
            variables: { name: "John Doe", phone: "+1234567890" },
            intents: []
        };

        const addLog = (nodeId: string, message: string) => {
            const newLog: NodeRuntimeLog = { timestamp: Date.now(), level: 'info', message };
            setLogs(prev => [...prev, newLog]);
            // Update specific node logs if needed, but simplistic global log is easier for now
        };

        try {
            // Find start node
            let currentNode = nodes.find(n => n.type === 'trigger');
            if (!currentNode) {
                addLog('system', 'Error: No Trigger node found.');
                setIsRunning(false);
                return;
            }

            addLog('system', 'Starting execution...');

            while (currentNode) {
                // Update status to running
                setNodes(nds => nds.map(n => n.id === currentNode!.id ? { ...n, data: { ...n.data, runtime: { ...n.data.runtime, status: 'running' } } } : n));

                // Execute logic
                const output = await executeNode(currentNode, context, addLog);

                // Update status to completed
                setNodes(nds => nds.map(n => n.id === currentNode!.id ? {
                    ...n,
                    data: {
                        ...n.data,
                        runtime: { status: 'completed', output }
                    }
                } : n));

                // Move to next
                currentNode = getNextNode(currentNode.id, nodes, edges);

                if (currentNode) {
                    // Small delay to visualize transition
                    await new Promise(r => setTimeout(r, 500));
                }
            }

            addLog('system', 'Execution finished successfully.');

        } catch (error: any) {
            addLog('system', `Error: ${error.message}`);
        } finally {
            setIsRunning(false);
        }
    };

    const onAddNode = useCallback((type: string) => {
        const id = getId();

        // Default position if instance not ready yet, or center of view if available
        let position = { x: 250, y: 150 };

        if (reactFlowInstance) {
            // Try to position in center of Viewport
            // .getViewport() isn't directly exposed on the instance type usually without casting or using useReactFlow
            // But we can just use a randomized offset from the last node or a static offset from center
            // Let's use a random offset to prevent complete overlap
            const randomOffset = Math.random() * 50;
            position = { x: 250 + randomOffset, y: 150 + randomOffset };

            // If we want it really centered, we'd need useReactFlow() hook but we are inside the component already.
            // reactFlowInstance.screenToFlowPosition requires screen coords.
            // Let's just place it near the top left of the current view if possible, or just fixed for now.
            // Improved: Center of the canvas "view" roughly
        }

        const newNode = {
            id,
            type,
            position,
            data: { label: `New ${type}`, config: {} },
        };

        setNodes((nds) => nds.concat(newNode));
    }, [reactFlowInstance, setNodes]);

    return (
        <div className="flex h-full w-full relative">
            <NodeSidebar onAddNode={onAddNode} />
            <div className="flex flex-col flex-1 h-full w-full">
                {children}
                <div className="flex-1 w-full relative bg-background">
                    <div className="absolute top-4 right-4 z-10 flex gap-2">
                        <button
                            onClick={runSimulation}
                            disabled={isRunning}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full shadow-lg transition-all font-medium text-sm",
                                isRunning
                                    ? "bg-amber-100 text-amber-700 cursor-not-allowed border border-amber-200"
                                    : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105"
                            )}
                        >
                            {isRunning ? (
                                <>
                                    <RotateCcw className="h-4 w-4 animate-spin" />
                                    Running...
                                </>
                            ) : (
                                <>
                                    <Play className="h-4 w-4 fill-current" />
                                    Test Run
                                </>
                            )}
                        </button>
                        {logs.length > 0 && !showLogs && (
                            <button
                                onClick={() => setShowLogs(true)}
                                className="p-2 bg-card border rounded-full shadow-lg hover:bg-secondary"
                            >
                                <Terminal className="h-4 w-4" />
                            </button>
                        )}
                    </div>

                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onInit={setReactFlowInstance}
                        onDrop={onDrop}
                        onDragOver={onDragOver}
                        onNodeClick={onNodeClick}
                        onPaneClick={onPaneClick}
                        nodeTypes={nodeTypes}
                        fitView
                        snapToGrid={true}
                        snapGrid={[20, 20]}
                        defaultEdgeOptions={{ type: 'smoothstep', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } }}
                        className="bg-slate-50 dark:bg-slate-900/50"
                    >
                        <Controls className="bg-card border shadow-lg rounded-lg overflow-hidden m-4" />
                        <MiniMap
                            className="bg-card border shadow-lg rounded-lg overflow-hidden m-4"
                            nodeColor={(node: any) => {
                                switch (node.type) {
                                    case 'trigger': return '#f59e0b';
                                    case 'message': return '#3b82f6';
                                    default: return '#64748b';
                                }
                            }}
                        />
                        <Background color="#94a3b8" gap={20} size={1} variant={BackgroundVariant.Dots} />
                    </ReactFlow>

                    {showLogs && (
                        <div className="absolute bottom-4 left-4 right-4 h-48 bg-black/90 text-green-400 rounded-xl font-mono text-xs p-4 shadow-2xl border border-white/10 flex flex-col z-20 backdrop-blur-md">
                            <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/10">
                                <span className="font-bold flex items-center gap-2">
                                    <Terminal className="h-3 w-3" />
                                    Execution Logs
                                </span>
                                <button onClick={() => setShowLogs(false)} className="hover:text-white">
                                    <XCircle className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-1">
                                {logs.map((log, i) => (
                                    <div key={i} className="flex gap-2">
                                        <span className="opacity-50">[{new Date(log.timestamp).toLocaleTimeString().split(' ')[0]}]</span>
                                        <span>{log.message}</span>
                                    </div>
                                ))}
                                {isRunning && (
                                    <div className="animate-pulse">_</div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {selectedNode && (
                <ConfigPanel
                    selectedNode={selectedNode}
                    onClose={() => setSelectedNode(null)}
                    onNodeUpdate={onNodeUpdate}
                />
            )}
        </div>
    );
}

export function FlowCanvas({ children }: { children?: React.ReactNode }) {
    return (
        <ReactFlowProvider>
            <Flow children={children} />
        </ReactFlowProvider>
    );
}
