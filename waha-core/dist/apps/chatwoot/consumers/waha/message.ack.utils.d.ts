import type { WAHAWebhookMessageAck } from '@waha/structures/webhooks.dto';
export declare function ShouldProcessAckInChatWoot(event: WAHAWebhookMessageAck): boolean;
export declare function ShouldMarkAsReadInChatWoot(event: WAHAWebhookMessageAck): boolean;
