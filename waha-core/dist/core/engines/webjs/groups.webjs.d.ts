import { WebjsClientCore } from '@waha/core/engines/webjs/WebjsClientCore';
import { WebJSGroupMemberTag } from '@waha/core/engines/webjs/types';
import { GroupJoinRequest, GroupJoinRequestResult, GroupParticipant, GroupParticipantTag } from '@waha/structures/groups.dto';
import { GroupV2JoinEvent, GroupV2LeaveEvent, GroupV2ParticipantsJoinRequestEvent, GroupV2ParticipantsEvent, GroupV2UpdateEvent, GroupV2ParticipantsTagEvent } from '@waha/structures/groups.events.dto';
import { GroupMembershipRequest as WEBJSGroupJoinRequest, GroupNotification, GroupParticipant as WEBJSGroupParticipant, MembershipRequestActionResult as WEBJSMembershipRequestActionResult } from 'whatsapp-web.js';
export declare function ToGroupMembershipApprovalRequired(value: unknown): boolean;
export declare function ToGroupJoinRequest(request: WEBJSGroupJoinRequest): GroupJoinRequest;
export declare function ToGroupJoinRequestResults(result: WEBJSMembershipRequestActionResult): GroupJoinRequestResult[];
export declare function ToGroupV2ParticipantsJoinRequestEvent(notification: GroupNotification): GroupV2ParticipantsJoinRequestEvent | null;
export declare function ToGroupV2JoinEvent(client: WebjsClientCore, me: string, notification: GroupNotification): Promise<GroupV2JoinEvent | null>;
export declare function getParticipants(participants: WEBJSGroupParticipant[]): GroupParticipant[];
export declare function ToGroupV2LeaveEvent(me: string, notification: GroupNotification): GroupV2LeaveEvent | null;
export declare function ToGroupV2UpdateEvent(client: WebjsClientCore, notification: GroupNotification): Promise<GroupV2UpdateEvent>;
export declare function ToGroupV2ParticipantsEvent(notification: GroupNotification): GroupV2ParticipantsEvent | null;
export interface WEBJSMemberTag {
    id: string;
    lid: string;
    tag: string;
    timestamp: number;
}
export declare function ToGroupParticipantTag(tag: WEBJSMemberTag): GroupParticipantTag;
export declare function ToGroupV2ParticipantsTagEvent(data: WebJSGroupMemberTag): GroupV2ParticipantsTagEvent;
