import { type Node, type Edge } from '@xyflow/react';

export type NodeStatus = 'idle' | 'running' | 'completed' | 'error' | 'waiting';

export interface NodeRuntimeLog {
    timestamp: number;
    level: 'info' | 'warn' | 'error';
    message: string;
}

export interface NodeRuntimeData {
    status: NodeStatus;
    lastRun?: number;
    output?: any;
    logs: NodeRuntimeLog[];
}

export interface SimulationContext {
    messages: { role: 'user' | 'assistant' | 'system'; content: string }[];
    variables: Record<string, any>;
    intents: string[];
}

/**
 * Execute a single node's logic.
 */
export async function executeNode(
    node: Node,
    context: SimulationContext,
    log: (nodeId: string, message: string) => void
): Promise<any> {
    const config = node.data.config as Record<string, any> || {};

    log(node.id, `Starting execution of ${node.type}`);

    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate processing delay

    switch (node.type) {
        case 'trigger':
            log(node.id, `Webhook received: ${config.method || 'POST'} ${config.webhookUrl || '/'}`);
            context.messages.push({ role: 'user', content: 'Simulation started via Webhook' });
            return { triggered: true };

        case 'intent':
            log(node.id, `Analyzing user input with NLU Model V3.2...`);
            // Mock AI detection
            const detectedIntent = 'check_price';
            const confidence = 0.98;
            log(node.id, `Detected intent: "${detectedIntent}" (${(confidence * 100).toFixed(0)}%)`);
            context.intents.push(detectedIntent);
            context.variables['intent'] = detectedIntent;
            return { intent: detectedIntent, confidence };

        case 'message':
            log(node.id, `Constructing response...`);
            let content = config.message || 'Hello!';
            // Simple variable substitution
            Object.entries(context.variables).forEach(([key, value]) => {
                content = content.replace(new RegExp(`{{${key}}}`, 'g'), value);
            });
            log(node.id, `Generated message: "${content}"`);

            // Add to context properties
            const tone = config.tone || 'friendly';
            const goal = config.goal || 'inform';
            log(node.id, `Applied Tone: ${tone}, Goal: ${goal}`);

            return { content, type: 'text' };

        case 'whatsapp':
            log(node.id, `Sending WhatsApp message...`);
            log(node.id, `Template: ${config.template || 'custom'}`);
            context.messages.push({ role: 'assistant', content: 'Sent WhatsApp Message' });
            return { status: 'delivered', messageId: 'wa_' + Date.now() };

        case 'wait':
            const type = config.waitType || 'duration';
            if (type === 'duration') {
                const duration = config.duration || 1;
                const unit = config.unit || 'hours';
                log(node.id, `Waiting for ${duration} ${unit}...`);
                // In simulation, we just log it, we don't actually wait hours
                await new Promise(resolve => setTimeout(resolve, 1000));
                log(node.id, `Wait completed (simulated)`);
            } else {
                log(node.id, `Waiting for event: ${config.eventType || 'reply'}...`);
                // Mock waiting for an event
                await new Promise(resolve => setTimeout(resolve, 1500));
                log(node.id, `Event received: ${config.eventType || 'reply'}`);
            }
            return { waited: true };

        case 'followup':
            log(node.id, `Checking condition...`);
            const condition = config.condition || 'no_reply';
            log(node.id, `Condition met: ${condition}`);
            return { proceed: true };

        default:
            log(node.id, `Unknown node type execution: ${node.type}`);
            return {};
    }
}

/**
 * Find the next node to execute based on edges.
 */
export function getNextNode(currentNodeId: string, nodes: Node[], edges: Edge[]): Node | undefined {
    const edge = edges.find(e => e.source === currentNodeId);
    if (!edge) return undefined;
    return nodes.find(n => n.id === edge.target);
}
