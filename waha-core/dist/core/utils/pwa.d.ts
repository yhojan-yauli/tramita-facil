import { proto } from '@adiwajshing/baileys';
export declare function IsEditedMessage(message: proto.IMessage): boolean;
export declare function IsGroupMemberTagMessage(message: proto.IMessage): boolean;
export declare function IsSecretEncryptedMessageEdit(message: proto.IMessage | null | undefined): boolean;
export declare function IsHistorySyncNotification(message: proto.IMessage): boolean;
export declare function getContextInfo(protoMessage: proto.Message | null): proto.IContextInfo | null;
