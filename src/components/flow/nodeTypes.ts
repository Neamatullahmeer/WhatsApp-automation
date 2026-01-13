import { WebhookTriggerNode } from './nodes/WebhookTriggerNode';
import { IntentDetectorNode } from './nodes/IntentDetectorNode';
import { ResponseBuilderNode } from './nodes/ResponseBuilderNode';
import { SendWhatsAppNode } from './nodes/SendWhatsAppNode';
import { WaitNode } from './nodes/WaitNode';
import { FollowUpNode } from './nodes/FollowUpNode';

export const nodeTypes = {
    trigger: WebhookTriggerNode,
    intent: IntentDetectorNode,
    message: ResponseBuilderNode,
    whatsapp: SendWhatsAppNode,
    wait: WaitNode,
    followup: FollowUpNode,
};
