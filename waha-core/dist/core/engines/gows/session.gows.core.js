"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GOWSEngineMediaProcessor = exports.WhatsappSessionGoWSCore = void 0;
exports.getMessageIdFromSerialized = getMessageIdFromSerialized;
const baileys_1 = require("@adiwajshing/baileys");
const grpc = require("@grpc/grpc-js");
const grpc_js_1 = require("@grpc/grpc-js");
const common_1 = require("@nestjs/common");
const session_abc_1 = require("../../abc/session.abc");
const const_1 = require("../const");
const EventsFromObservable_1 = require("./EventsFromObservable");
const GowsEventStreamObservable_1 = require("./GowsEventStreamObservable");
const groups_gows_1 = require("./groups.gows");
const gows_1 = require("./grpc/gows");
const helpers_1 = require("./helpers");
const capping_1 = require("../../abc/capping");
const reachouttimelock_1 = require("./reachouttimelock");
const GowsAuthFactoryCore_1 = require("./store/GowsAuthFactoryCore");
const session_noweb_core_1 = require("../noweb/session.noweb.core");
const utils_1 = require("../noweb/utils");
const exceptions_1 = require("../../exceptions");
const LottieMediaProcessorWrapper_1 = require("../../media/LottieMediaProcessorWrapper");
const QR_1 = require("../../QR");
const convertors_1 = require("../../utils/convertors");
const ids_1 = require("../../utils/ids");
const jids_1 = require("../../utils/jids");
const channels_dto_1 = require("../../../structures/channels.dto");
const chats_dto_1 = require("../../../structures/chats.dto");
const chatting_dto_1 = require("../../../structures/chatting.dto");
const chatting_list_dto_1 = require("../../../structures/chatting.list.dto");
const contacts_dto_1 = require("../../../structures/contacts.dto");
const enums_dto_1 = require("../../../structures/enums.dto");
const events_dto_1 = require("../../../structures/events.dto");
const groups_dto_1 = require("../../../structures/groups.dto");
const pagination_dto_1 = require("../../../structures/pagination.dto");
const responses_dto_1 = require("../../../structures/responses.dto");
const status_dto_1 = require("../../../structures/status.dto");
const Paginator_1 = require("../../../utils/Paginator");
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const onlyEvent_1 = require("../../../utils/reactive/ops/onlyEvent");
const NodeCache = require("node-cache");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
const util_1 = require("util");
const gows = require("./types");
const types_1 = require("./types");
const appstate_1 = require("./appstate");
const vcard_1 = require("../../vcard");
const acks_1 = require("../../utils/acks");
const events_1 = require("../../utils/events");
const reactive_1 = require("../../utils/reactive");
const labels_dto_1 = require("../../../structures/labels.dto");
const exclude_1 = require("../../../utils/reactive/ops/exclude");
const lodash = require("lodash");
const labels_gows_1 = require("./labels.gows");
const clients_1 = require("./clients");
const esm_1 = require("../../../vendor/esm");
const pwa_1 = require("../../utils/pwa");
const waproto_1 = require("./waproto");
const locaiton_1 = require("../waproto/locaiton");
const vcards_1 = require("../waproto/vcards");
const tmpdir_1 = require("../../../utils/tmpdir");
const files_1 = require("../../../utils/files");
const WAMimeType_1 = require("../../media/WAMimeType");
const helpers_2 = require("../../../helpers");
const axios_1 = require("axios");
const axios_retry_1 = require("axios-retry");
const path = require("path");
const fsp = require("fs/promises");
const session_hooks_activity_1 = require("../../abc/session.hooks.activity");
(0, axios_retry_1.default)(axios_1.default, { retries: 3 });
function getGowsStorageConfig(sessionConfig) {
    var _a;
    const storeConfig = (_a = sessionConfig === null || sessionConfig === void 0 ? void 0 : sessionConfig.gows) === null || _a === void 0 ? void 0 : _a.storage;
    return new gows_1.messages.SessionStorageConfig({
        messages: (storeConfig === null || storeConfig === void 0 ? void 0 : storeConfig.messages) !== false,
        groups: (storeConfig === null || storeConfig === void 0 ? void 0 : storeConfig.groups) !== false,
        chats: (storeConfig === null || storeConfig === void 0 ? void 0 : storeConfig.chats) !== false,
        labels: (storeConfig === null || storeConfig === void 0 ? void 0 : storeConfig.labels) !== false,
        contacts: (storeConfig === null || storeConfig === void 0 ? void 0 : storeConfig.contacts) !== false,
        message_secrets: (storeConfig === null || storeConfig === void 0 ? void 0 : storeConfig.messageSecrets) !== false,
    });
}
var WhatsMeowEvent;
(function (WhatsMeowEvent) {
    WhatsMeowEvent["CONNECTED"] = "gows.ConnectedEventData";
    WhatsMeowEvent["DISCONNECTED"] = "events.Disconnected";
    WhatsMeowEvent["KEEP_ALIVE_TIMEOUT"] = "events.KeepAliveTimeout";
    WhatsMeowEvent["KEEP_ALIVE_RESTORED"] = "events.KeepAliveRestored";
    WhatsMeowEvent["QR_CHANNEL_ITEM"] = "whatsmeow.QRChannelItem";
    WhatsMeowEvent["MESSAGE"] = "events.Message";
    WhatsMeowEvent["UNDECRYPTABLE_MESSAGE"] = "events.UndecryptableMessage";
    WhatsMeowEvent["RECEIPT"] = "events.Receipt";
    WhatsMeowEvent["PRESENCE"] = "events.Presence";
    WhatsMeowEvent["CHAT_PRESENCE"] = "events.ChatPresence";
    WhatsMeowEvent["PUSH_NAME_SETTING"] = "events.PushNameSetting";
    WhatsMeowEvent["LOGGED_OUT"] = "events.LoggedOut";
    WhatsMeowEvent["TEMPORARY_BAN"] = "events.TemporaryBan";
    WhatsMeowEvent["CLIENT_OUTDATED"] = "events.ClientOutdated";
    WhatsMeowEvent["CONNECT_FAILURE"] = "events.ConnectFailure";
    WhatsMeowEvent["CAT_REFRESH_ERROR"] = "events.CATRefreshError";
    WhatsMeowEvent["STREAM_REPLACED"] = "events.StreamReplaced";
    WhatsMeowEvent["NOTIFY_ACCOUNT_REACHOUT_TIMELOCK"] = "events.NotifyAccountReachoutTimelock";
    WhatsMeowEvent["MESSAGE_CAPPING"] = "gows.MessageCapping";
    WhatsMeowEvent["GROUP_INFO"] = "events.GroupInfo";
    WhatsMeowEvent["JOINED_GROUP"] = "events.JoinedGroup";
    WhatsMeowEvent["GROUP_JOIN_REQUEST"] = "gows.GroupJoinRequestEvent";
    WhatsMeowEvent["LABEL_EDIT"] = "events.LabelEdit";
    WhatsMeowEvent["LABEL_ASSOCIATION_CHAT"] = "events.LabelAssociationChat";
    WhatsMeowEvent["EVENT_MESSAGE_RESPONSE"] = "gows.EventMessageResponse";
    WhatsMeowEvent["POLL_VOTE_EVENT"] = "gows.PollVoteEvent";
    WhatsMeowEvent["CALL_OFFER"] = "events.CallOffer";
    WhatsMeowEvent["CALL_ACCEPT"] = "events.CallAccept";
    WhatsMeowEvent["CALL_REJECT"] = "events.CallReject";
    WhatsMeowEvent["CALL_TERMINATE"] = "events.CallTerminate";
    WhatsMeowEvent["CALL_OFFER_NOTICE"] = "events.CallOfferNotice";
    WhatsMeowEvent["AppState"] = "events.AppState";
    WhatsMeowEvent["AppStateSyncComplete"] = "AppStateSyncComplete";
    WhatsMeowEvent["AppStateSyncError"] = "AppStateSyncError";
    WhatsMeowEvent["HistorySync"] = "events.HistorySync";
    WhatsMeowEvent["Contact"] = "events.Contact";
})(WhatsMeowEvent || (WhatsMeowEvent = {}));
class WhatsappSessionGoWSCore extends session_abc_1.WhatsappSession {
    constructor(config) {
        super(config);
        this.engine = enums_dto_1.WAHAEngine.GOWS;
        this.authFactory = new GowsAuthFactoryCore_1.GowsAuthFactoryCore();
        this.local$ = new rxjs_1.Subject();
        this.qr = new QR_1.QR();
        this.session = new gows_1.messages.Session({ id: this.name });
        this.presences = new NodeCache({
            stdTTL: 60 * 60,
            useClones: false,
        });
    }
    async start() {
        this.status = enums_dto_1.WAHASessionStatus.STARTING;
        this.buildStreams();
        this.subscribeEvents();
        this.subscribeEngineEvents2();
        if (this.isDebugEnabled()) {
            this.listenEngineEventsInDebugMode();
        }
        const auth = await this.authFactory.buildAuth(this.sessionStore, this.name);
        const level = gows_1.messages.LogLevel[this.logger.level.toUpperCase()];
        const request = new gows_1.messages.StartSessionRequest({
            id: this.name,
            config: new gows_1.messages.SessionConfig({
                store: new gows_1.messages.SessionStoreConfig({
                    address: auth.address(),
                    dialect: auth.dialect(),
                }),
                storage: getGowsStorageConfig(this.sessionConfig),
                log: new gows_1.messages.SessionLogConfig({
                    level: level !== null && level !== void 0 ? level : gows_1.messages.LogLevel.INFO,
                }),
                proxy: new gows_1.messages.SessionProxyConfig({
                    url: this.getProxyUrl(this.proxyConfig),
                }),
                ignore: new gows_1.messages.SessionIgnoreJidsConfig({
                    status: this.jids.ignore.status,
                    groups: this.jids.ignore.groups,
                    newsletters: this.jids.ignore.channels,
                    broadcast: this.jids.ignore.broadcast,
                }),
            }),
        });
        this.client = (0, clients_1.BuildMessageServiceClient)(this.engineConfig.connection, grpc.credentials.createInsecure());
        await (0, util_1.promisify)(this.client.StartSession)(request).catch((err) => {
            this.logger.error('Failed to start the client');
            this.logger.error(err, err.stack);
            this.status = enums_dto_1.WAHASessionStatus.FAILED;
            throw err;
        });
    }
    getProxyUrl(config) {
        if (!config || !config.server) {
            return '';
        }
        const { server, username, password } = config;
        const auth = username && password ? `${username}:${password}@` : '';
        const schema = 'http';
        return `${schema}://${auth}${server}`;
    }
    buildStreams() {
        this.stream$ = new GowsEventStreamObservable_1.GowsEventStreamObservable(this.loggerBuilder.child({ grpc: 'stream' }), () => {
            const client = (0, clients_1.BuildEventStreamClient)(this.engineConfig.connection, grpc.credentials.createInsecure());
            const exclude = [
                WhatsMeowEvent.AppState,
                WhatsMeowEvent.AppStateSyncComplete,
                WhatsMeowEvent.AppStateSyncError,
                WhatsMeowEvent.HistorySync,
                WhatsMeowEvent.Contact,
            ];
            const request = new gows_1.messages.StreamEventsRequest({
                session: this.session,
                exclude: exclude,
            });
            const stream = client.StreamEvents(request);
            return { client, stream };
        });
        this.all$ = (0, rxjs_1.merge)(this.stream$, this.local$).pipe((0, rxjs_1.retry)({ delay: 2000 }), (0, rxjs_1.share)());
    }
    subscribeEvents() {
        this.events = new EventsFromObservable_1.EventsFromObservable(this.all$);
        const events = this.events;
        events.on(WhatsMeowEvent.CONNECTED, (data) => {
            this.status = enums_dto_1.WAHASessionStatus.WORKING;
            this.me = {
                id: (0, jids_1.toCusFormat)(esm_1.default.b.jidNormalizedUser(data.ID)),
                pushName: data.PushName,
                lid: esm_1.default.b.jidNormalizedUser(data.LID),
            };
            this.me.jid = data.ID;
        });
        events.on(WhatsMeowEvent.DISCONNECTED, () => {
            if (this.status != enums_dto_1.WAHASessionStatus.STARTING) {
                this.presence = null;
                this.status = enums_dto_1.WAHASessionStatus.STARTING;
            }
        });
        events.on(WhatsMeowEvent.KEEP_ALIVE_TIMEOUT, () => {
            if (this.status != enums_dto_1.WAHASessionStatus.STARTING) {
                this.presence = null;
                this.status = enums_dto_1.WAHASessionStatus.STARTING;
            }
        });
        events.on(WhatsMeowEvent.KEEP_ALIVE_RESTORED, () => {
            if (this.status != enums_dto_1.WAHASessionStatus.WORKING) {
                this.status = enums_dto_1.WAHASessionStatus.WORKING;
            }
        });
        events.on(WhatsMeowEvent.QR_CHANNEL_ITEM, async (data) => {
            var _a, _b, _c, _d;
            if (!data.Event) {
                return;
            }
            if (data.Event == 'success') {
                return;
            }
            if (data.Event == 'passkey-request') {
                const challenge = (_b = (_a = data.PasskeyRequest) === null || _a === void 0 ? void 0 : _a.PublicKey) !== null && _b !== void 0 ? _b : null;
                this.logger.info('Passkey required to finish pairing');
                this.setStatus(enums_dto_1.WAHASessionStatus.PASSKEY_REQUIRED, challenge);
                return;
            }
            if (data.Event == 'passkey-confirmation') {
                const code = (_d = (_c = data.PasskeyConfirmation) === null || _c === void 0 ? void 0 : _c.Code) !== null && _d !== void 0 ? _d : null;
                this.logger.info({ code: code }, 'Passkey confirmation code');
                this.setStatus(enums_dto_1.WAHASessionStatus.PASSKEY_CONFIRMATION_REQUIRED, {
                    code: code,
                });
                return;
            }
            if (data.Event != 'code') {
                this.logger.warn(data, 'Failed QR item event');
                this.status = enums_dto_1.WAHASessionStatus.FAILED;
                return;
            }
            const qr = data.Code;
            if (!qr) {
                return;
            }
            this.qr.save(qr);
            this.printQR(this.qr);
            if (this.status === enums_dto_1.WAHASessionStatus.PASSKEY_REQUIRED ||
                this.status === enums_dto_1.WAHASessionStatus.PASSKEY_CONFIRMATION_REQUIRED) {
                return;
            }
            this.status = enums_dto_1.WAHASessionStatus.SCAN_QR_CODE;
        });
        events.on(WhatsMeowEvent.PUSH_NAME_SETTING, (data) => {
            this.me = Object.assign(Object.assign({}, this.me), { pushName: data.Action.name });
        });
        events.on(WhatsMeowEvent.LOGGED_OUT, (data) => {
            const reason = Object.assign(Object.assign({}, data), { event: 'LoggedOut' });
            this.logger.error(reason, 'Logged out');
            this.setStatus(enums_dto_1.WAHASessionStatus.FAILED, { reason: reason });
        });
        events.on(WhatsMeowEvent.TEMPORARY_BAN, (data) => {
            const reason = Object.assign(Object.assign({}, data), { event: 'TemporaryBan' });
            this.logger.error(reason, 'Temporary ban');
            this.setStatus(enums_dto_1.WAHASessionStatus.FAILED, { reason: reason });
        });
        events.on(WhatsMeowEvent.CLIENT_OUTDATED, (data) => {
            const reason = Object.assign(Object.assign({}, data), { event: 'ClientOutdated' });
            this.logger.error(reason, 'Client outdated - update to the latest version');
            this.setStatus(enums_dto_1.WAHASessionStatus.FAILED, { reason: reason });
        });
        events.on(WhatsMeowEvent.CONNECT_FAILURE, (data) => {
            const reason = Object.assign(Object.assign({}, data), { event: 'ConnectFailure' });
            this.logger.error(reason, 'Connect failure');
            this.setStatus(enums_dto_1.WAHASessionStatus.FAILED, { reason: reason });
        });
        events.on(WhatsMeowEvent.CAT_REFRESH_ERROR, (data) => {
            const reason = Object.assign(Object.assign({}, data), { event: 'CATRefreshError' });
            this.logger.error(reason, 'Failed to refresh CAT');
            this.setStatus(enums_dto_1.WAHASessionStatus.FAILED, { reason: reason });
        });
        events.on(WhatsMeowEvent.STREAM_REPLACED, (data) => {
            const reason = Object.assign(Object.assign({}, data), { event: 'StreamReplaced' });
            this.logger.error(reason, 'Stream replaced - connected from another client or a race condition');
            this.setStatus(enums_dto_1.WAHASessionStatus.FAILED, { reason: reason });
        });
        events.on(WhatsMeowEvent.NOTIFY_ACCOUNT_REACHOUT_TIMELOCK, (data) => {
            this.reachoutTimelock.update((0, reachouttimelock_1.parseGowsReachoutTimelock)(data));
        });
        events.on(WhatsMeowEvent.MESSAGE_CAPPING, (data) => {
            this.messageCapping.update((0, capping_1.parseMessageCapping)(data));
        });
        events.on(WhatsMeowEvent.UNDECRYPTABLE_MESSAGE, (data) => {
            var _a, _b, _c;
            this.logger.error(`Undecryptable message in '${(_a = data === null || data === void 0 ? void 0 : data.Info) === null || _a === void 0 ? void 0 : _a.Chat}' from '${(_b = data === null || data === void 0 ? void 0 : data.Info) === null || _b === void 0 ? void 0 : _b.Sender}', id '${(_c = data === null || data === void 0 ? void 0 : data.Info) === null || _c === void 0 ? void 0 : _c.ID}' - content lost unless the sender answers the retry receipt`);
        });
        events.on(WhatsMeowEvent.PRESENCE, (event) => {
            if ((0, jids_1.isJidGroup)(event.From)) {
                return;
            }
            const Chat = event.From;
            const Sender = event.From;
            const stored = this.presences.get(Chat) || [];
            const filtered = stored.filter((p) => p.Sender !== Sender && p.From !== Sender);
            this.presences.set(Chat, [...filtered, event]);
        });
        events.on(WhatsMeowEvent.CHAT_PRESENCE, (event) => {
            const Chat = event.Chat;
            const Sender = event.Sender;
            const stored = this.presences.get(Chat) || [];
            const filtered = stored.filter((p) => p.Sender !== Sender && p.From !== Sender);
            this.presences.set(Chat, [...filtered, event]);
        });
        events.on(WhatsMeowEvent.MESSAGE, (message) => {
            var _a, _b, _c, _d;
            const chat = (_a = message === null || message === void 0 ? void 0 : message.Info) === null || _a === void 0 ? void 0 : _a.Chat;
            if (!this.jids.include(chat)) {
                return;
            }
            if ((_b = message === null || message === void 0 ? void 0 : message.Info) === null || _b === void 0 ? void 0 : _b.IsFromMe) {
                return;
            }
            const sender = ((_c = message === null || message === void 0 ? void 0 : message.Info) === null || _c === void 0 ? void 0 : _c.Sender) || chat;
            if (!chat || !sender) {
                return;
            }
            const stored = this.presences.get(chat) || [];
            const composing = stored.find((presence) => ((presence === null || presence === void 0 ? void 0 : presence.Sender) === sender || (presence === null || presence === void 0 ? void 0 : presence.From) === sender) &&
                (presence === null || presence === void 0 ? void 0 : presence.State) === gows.ChatPresenceState.COMPOSING);
            if (!composing) {
                return;
            }
            const presence = {
                Chat: chat,
                Sender: sender,
                IsFromMe: false,
                IsGroup: !!(0, jids_1.isJidGroup)(chat),
                State: gows.ChatPresenceState.PAUSED,
                Media: (_d = composing === null || composing === void 0 ? void 0 : composing.Media) !== null && _d !== void 0 ? _d : gows.ChatPresenceMedia.TEXT,
            };
            this.local$.next({
                event: WhatsMeowEvent.CHAT_PRESENCE,
                data: presence,
            });
        });
        events.start();
    }
    subscribeEngineEvents2() {
        const all$ = this.all$;
        this.events2.get(enums_dto_1.WAHAEvents.ENGINE_EVENT).switch(all$);
        const messages$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.MESSAGE), (0, rxjs_1.filter)((msg) => { var _a; return this.jids.include((_a = msg === null || msg === void 0 ? void 0 : msg.Info) === null || _a === void 0 ? void 0 : _a.Chat); }), (0, rxjs_1.share)());
        let [messagesFromMe$, messagesFromOthers$] = (0, rxjs_1.partition)(messages$, isMine);
        messagesFromMe$ = messagesFromMe$.pipe((0, operators_1.map)((msg) => {
            msg.Status = types_1.MessageStatus.ServerAck;
            return msg;
        }), (0, rxjs_1.mergeMap)((msg) => this.processIncomingMessage(msg, this.media.events)), (0, rxjs_1.filter)(Boolean), (0, reactive_1.DistinctMessages)(), (0, rxjs_1.share)());
        messagesFromOthers$ = messagesFromOthers$.pipe((0, operators_1.map)((msg) => {
            msg.Status = types_1.MessageStatus.DeliveryAck;
            return msg;
        }), (0, rxjs_1.mergeMap)((msg) => this.processIncomingMessage(msg, this.media.events)), (0, rxjs_1.filter)(Boolean), (0, reactive_1.DistinctMessages)(), (0, rxjs_1.share)());
        const messagesFromAll$ = (0, rxjs_1.merge)(messagesFromMe$, messagesFromOthers$);
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE).switch(messagesFromOthers$);
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE_ANY).switch(messagesFromAll$);
        const messagesRevoked$ = messages$.pipe((0, rxjs_1.filter)((msg) => {
            var _a, _b, _c, _d;
            return (((_b = (_a = msg === null || msg === void 0 ? void 0 : msg.Message) === null || _a === void 0 ? void 0 : _a.protocolMessage) === null || _b === void 0 ? void 0 : _b.type) === 0 &&
                ((_d = (_c = msg === null || msg === void 0 ? void 0 : msg.Message) === null || _c === void 0 ? void 0 : _c.protocolMessage) === null || _d === void 0 ? void 0 : _d.key) !== undefined);
        }), (0, rxjs_1.mergeMap)(async (message) => {
            var _a;
            const afterMessage = await this.toWAMessage(message);
            const revokedMessageId = (_a = message.Message.protocolMessage.key) === null || _a === void 0 ? void 0 : _a.ID;
            return {
                after: afterMessage,
                before: null,
                revokedMessageId: revokedMessageId,
                _data: message,
            };
        }));
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE_REVOKED).switch(messagesRevoked$);
        const messagesEdited$ = messages$.pipe((0, rxjs_1.filter)((message) => (0, pwa_1.IsEditedMessage)(message.Message)), (0, rxjs_1.mergeMap)(async (message) => {
            var _a;
            const waMessage = await this.toWAMessage(message);
            const content = (0, baileys_1.normalizeMessageContent)(message.Message);
            const body = (0, session_noweb_core_1.extractBody)(content.protocolMessage.editedMessage) || '';
            const editedMessageId = (_a = content.protocolMessage.key) === null || _a === void 0 ? void 0 : _a.ID;
            return Object.assign(Object.assign({}, waMessage), { body: body, editedMessageId: editedMessageId, _data: message });
        }));
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE_EDITED).switch(messagesEdited$);
        const groupV2ParticipantsTag$ = messages$.pipe((0, rxjs_1.filter)((message) => { var _a; return !!((_a = message === null || message === void 0 ? void 0 : message.Info) === null || _a === void 0 ? void 0 : _a.IsGroup); }), (0, rxjs_1.filter)((message) => (0, pwa_1.IsGroupMemberTagMessage)(message.Message)), (0, operators_1.map)((message) => {
            const info = message.Info;
            const content = (0, baileys_1.normalizeMessageContent)(message.Message);
            const id = (0, jids_1.toCusFormat)(info.Sender);
            let pn = (0, jids_1.toCusFormat)(info.SenderAlt) || null;
            if ((0, jids_1.isPnUser)(info.Sender)) {
                pn = id;
            }
            return {
                group: { id: (0, jids_1.toCusFormat)(info.Chat) },
                participant: { id: id, pn: pn },
                tag: content.protocolMessage.memberLabel.label || null,
                timestamp: parseTimestampToSeconds(info.Timestamp),
                _data: message,
            };
        }));
        this.events2
            .get(enums_dto_1.WAHAEvents.GROUP_V2_PARTICIPANTS_TAG)
            .switch(groupV2ParticipantsTag$);
        const receipt$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.RECEIPT), (0, rxjs_1.filter)((r) => this.jids.include(r === null || r === void 0 ? void 0 : r.Chat)));
        const [receiptGroups$, receiptContacts$] = (0, rxjs_1.partition)(receipt$, (r) => { var _a; return (0, jids_1.isJidGroup)((r === null || r === void 0 ? void 0 : r.Chat) || ((_a = r === null || r === void 0 ? void 0 : r.Info) === null || _a === void 0 ? void 0 : _a.Chat)); });
        const messageAckGroups$ = receiptGroups$.pipe((0, rxjs_1.mergeMap)(this.receiptToMessageAck.bind(this)), (0, reactive_1.DistinctAck)());
        const messageAckContacts$ = receiptContacts$.pipe((0, rxjs_1.mergeMap)(this.receiptToMessageAck.bind(this)), (0, reactive_1.DistinctAck)());
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE_ACK_GROUP).switch(messageAckGroups$);
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE_ACK).switch(messageAckContacts$);
        const messageReactions$ = messages$.pipe((0, rxjs_1.filter)((msg) => { var _a; return !!((_a = msg === null || msg === void 0 ? void 0 : msg.Message) === null || _a === void 0 ? void 0 : _a.reactionMessage); }), (0, operators_1.map)(this.processMessageReaction.bind(this)));
        this.events2.get(enums_dto_1.WAHAEvents.MESSAGE_REACTION).switch(messageReactions$);
        const callOffer$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.CALL_OFFER), (0, rxjs_1.filter)(this.shouldProcessCallEvent.bind(this)), (0, operators_1.map)(this.toCallData.bind(this)));
        const callOfferNotice$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.CALL_OFFER_NOTICE), (0, rxjs_1.filter)(this.shouldProcessCallEvent.bind(this)), (0, operators_1.map)(this.toCallData.bind(this)));
        this.events2
            .get(enums_dto_1.WAHAEvents.CALL_RECEIVED)
            .switch((0, rxjs_1.merge)(callOffer$, callOfferNotice$));
        const callAccept$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.CALL_ACCEPT), (0, rxjs_1.filter)(this.shouldProcessCallEvent.bind(this)), (0, operators_1.map)(this.toCallData.bind(this)));
        this.events2.get(enums_dto_1.WAHAEvents.CALL_ACCEPTED).switch(callAccept$);
        const callReject$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.CALL_REJECT), (0, rxjs_1.filter)(this.shouldProcessCallEvent.bind(this)));
        const callTerminate$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.CALL_TERMINATE), (0, rxjs_1.filter)(this.shouldProcessCallEvent.bind(this)), (0, rxjs_1.filter)((call) => (call === null || call === void 0 ? void 0 : call.Reason) !== 'accepted_elsewhere' &&
            (call === null || call === void 0 ? void 0 : call.Reason) !== 'rejected_elsewhere'));
        const callRejected$ = (0, rxjs_1.merge)(callReject$, callTerminate$).pipe((0, rxjs_1.groupBy)((call) => this.getCallId(call) || 'unknown'), (0, rxjs_1.mergeMap)((group$) => group$.pipe((0, operators_1.debounceTime)(1000))), (0, operators_1.map)(this.toCallData.bind(this)));
        this.events2.get(enums_dto_1.WAHAEvents.CALL_REJECTED).switch(callRejected$);
        const presence$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.PRESENCE), (0, rxjs_1.filter)((event) => this.jids.include(event === null || event === void 0 ? void 0 : event.From)), (0, rxjs_1.filter)((event) => !(0, jids_1.isJidGroup)(event.From)));
        const chatPresence$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.CHAT_PRESENCE), (0, rxjs_1.filter)((event) => this.jids.include(event === null || event === void 0 ? void 0 : event.Chat)));
        const presenceUpdates$ = (0, rxjs_1.merge)(presence$, chatPresence$).pipe((0, operators_1.map)((event) => this.toWahaPresences(event.From || event.Chat, [event])));
        this.events2.get(enums_dto_1.WAHAEvents.PRESENCE_UPDATE).switch(presenceUpdates$);
        const joinedGroup$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.JOINED_GROUP));
        const groupV2Join$ = joinedGroup$.pipe((0, operators_1.map)(groups_gows_1.ToGroupV2JoinEvent));
        this.events2.get(enums_dto_1.WAHAEvents.GROUP_V2_JOIN).switch(groupV2Join$);
        const groupInfo$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.GROUP_INFO));
        const groupV2Leave$ = groupInfo$.pipe((0, operators_1.map)((event) => (0, groups_gows_1.ToGroupV2LeaveEvent)(this.me, event)), (0, rxjs_1.filter)(Boolean));
        this.events2.get(enums_dto_1.WAHAEvents.GROUP_V2_LEAVE).switch(groupV2Leave$);
        const groupV2Participants$ = groupInfo$.pipe((0, operators_1.map)(groups_gows_1.ToGroupV2ParticipantsEvents), (0, rxjs_1.mergeMap)((events) => events));
        this.events2
            .get(enums_dto_1.WAHAEvents.GROUP_V2_PARTICIPANTS)
            .switch(groupV2Participants$);
        const groupV2Update$ = groupInfo$.pipe((0, operators_1.map)(groups_gows_1.ToGroupV2UpdateEvent), (0, rxjs_1.filter)(Boolean));
        this.events2.get(enums_dto_1.WAHAEvents.GROUP_V2_UPDATE).switch(groupV2Update$);
        const groupV2ParticipantsJoinRequest$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.GROUP_JOIN_REQUEST), (0, operators_1.map)(groups_gows_1.ToGroupV2ParticipantsJoinRequestEvents), (0, rxjs_1.mergeMap)((events) => events));
        this.events2
            .get(enums_dto_1.WAHAEvents.GROUP_V2_PARTICIPANTS_JOIN_REQUEST)
            .switch(groupV2ParticipantsJoinRequest$);
        const labelEditEvents$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.LABEL_EDIT), (0, exclude_1.exclude)(appstate_1.isFromFullSync));
        const [labelUpsertEvents$, labelDeletedEvents$] = (0, rxjs_1.partition)(labelEditEvents$, labels_gows_1.isLabelUpsertEvent);
        const labelUpsert$ = labelUpsertEvents$.pipe((0, operators_1.map)(labels_gows_1.eventToLabelDTO));
        const labelDeleted$ = labelDeletedEvents$.pipe((0, operators_1.map)(labels_gows_1.eventToLabelDTO));
        this.events2.get(enums_dto_1.WAHAEvents.LABEL_UPSERT).switch(labelUpsert$);
        this.events2.get(enums_dto_1.WAHAEvents.LABEL_DELETED).switch(labelDeleted$);
        const pollVoteEvent$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.POLL_VOTE_EVENT), (0, rxjs_1.filter)((event) => { var _a; return this.jids.include((_a = event === null || event === void 0 ? void 0 : event.Info) === null || _a === void 0 ? void 0 : _a.Chat); }), (0, operators_1.map)(this.toPollVotePayload.bind(this)), (0, rxjs_1.filter)(Boolean), (0, rxjs_1.share)());
        const [pollVoteSuccess$, pollVoteFailed$] = (0, rxjs_1.partition)(pollVoteEvent$, (payload) => !!payload.vote.selectedOptions);
        this.events2.get(enums_dto_1.WAHAEvents.POLL_VOTE).switch(pollVoteSuccess$);
        this.events2.get(enums_dto_1.WAHAEvents.POLL_VOTE_FAILED).switch(pollVoteFailed$);
        const eventMessageResponse$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.EVENT_MESSAGE_RESPONSE), (0, rxjs_1.filter)((event) => { var _a; return this.jids.include((_a = event === null || event === void 0 ? void 0 : event.Info) === null || _a === void 0 ? void 0 : _a.Chat); }), (0, operators_1.map)(this.toEventResponsePayload.bind(this)), (0, rxjs_1.filter)(Boolean));
        const [eventResponseSuccess$, eventResponseFailed$] = (0, rxjs_1.partition)(eventMessageResponse$, (payload) => !!payload.eventResponse);
        this.events2.get(enums_dto_1.WAHAEvents.EVENT_RESPONSE).switch(eventResponseSuccess$);
        this.events2
            .get(enums_dto_1.WAHAEvents.EVENT_RESPONSE_FAILED)
            .switch(eventResponseFailed$);
        const labelAssociationEvents$ = all$.pipe((0, onlyEvent_1.onlyEvent)(WhatsMeowEvent.LABEL_ASSOCIATION_CHAT), (0, exclude_1.exclude)(appstate_1.isFromFullSync));
        const [labelChatAddedEvents$, labelChatDeletedEvents$] = (0, rxjs_1.partition)(labelAssociationEvents$, labels_gows_1.isLabelChatAddedEvent);
        const labelChatAdded$ = labelChatAddedEvents$.pipe((0, operators_1.map)(labels_gows_1.eventToLabelChatAssociationDTO));
        const labelChatDeleted$ = labelChatDeletedEvents$.pipe((0, operators_1.map)(labels_gows_1.eventToLabelChatAssociationDTO));
        this.events2.get(enums_dto_1.WAHAEvents.LABEL_CHAT_ADDED).switch(labelChatAdded$);
        this.events2.get(enums_dto_1.WAHAEvents.LABEL_CHAT_DELETED).switch(labelChatDeleted$);
    }
    async fetchContactProfilePicture(id) {
        const jid = await this.hooks.wid.chat.promise(id, 'fetchContactProfilePicture');
        const request = new gows_1.messages.ProfilePictureRequest({
            jid: jid,
            session: this.session,
        });
        const response = await (0, util_1.promisify)(this.client.GetProfilePicture)(request);
        const url = response.toObject().url;
        return url;
    }
    listenEngineEventsInDebugMode() {
        this.events2.get(enums_dto_1.WAHAEvents.ENGINE_EVENT).subscribe((data) => {
            this.logger.debug({ events: data }, `GOWS event`);
        });
    }
    async stop() {
        var _a, _b;
        this.status = enums_dto_1.WAHASessionStatus.STOPPED;
        (_a = this.events) === null || _a === void 0 ? void 0 : _a.stop();
        this.stopEvents();
        this.mediaManager.close();
        if (this.client) {
            await (0, util_1.promisify)(this.client.StopSession)(this.session);
            (_b = this.client) === null || _b === void 0 ? void 0 : _b.close();
        }
    }
    async requestCode(phoneNumber, method, params) {
        if (this.status == enums_dto_1.WAHASessionStatus.STARTING) {
            this.logger.debug('Waiting for connection update...');
            await (0, promiseTimeout_1.waitUntil)(async () => this.status === enums_dto_1.WAHASessionStatus.SCAN_QR_CODE, 100, 2000);
        }
        if (this.status != enums_dto_1.WAHASessionStatus.SCAN_QR_CODE) {
            const err = `Can request code only in SCAN_QR_CODE status. The current status is ${this.status}`;
            throw new common_1.UnprocessableEntityException(err);
        }
        const request = new gows_1.messages.PairCodeRequest({
            session: this.session,
            phone: phoneNumber,
        });
        const response = await (0, util_1.promisify)(this.client.RequestCode)(request);
        const code = response.toObject().code;
        this.logger.info(`Your code: ${code}`);
        return { code: code };
    }
    async sendPasskeyResponse(responseJson) {
        const request = new gows_1.messages.PasskeyResponseRequest({
            session: this.session,
            response_json: responseJson,
        });
        await (0, util_1.promisify)(this.client.SubmitPasskeyResponse)(request);
    }
    async confirmPasskey() {
        await (0, util_1.promisify)(this.client.ConfirmPasskey)(this.session);
    }
    getPasskeyChallenge() {
        if (this.status !== enums_dto_1.WAHASessionStatus.PASSKEY_REQUIRED) {
            throw new common_1.UnprocessableEntityException('No passkey challenge is pending for the session');
        }
        return this.statusData;
    }
    getPasskeyConfirmation() {
        var _a;
        if (this.status !== enums_dto_1.WAHASessionStatus.PASSKEY_CONFIRMATION_REQUIRED) {
            throw new common_1.UnprocessableEntityException('No passkey confirmation is pending for the session');
        }
        return { code: (_a = this.statusData) === null || _a === void 0 ? void 0 : _a.code };
    }
    async unpair() {
        await (0, util_1.promisify)(this.client.Logout)(this.session);
    }
    getSessionMeInfo() {
        if (!this.me) {
            return null;
        }
        return Object.assign(Object.assign({}, this.me), { reachoutTimelock: this.reachoutTimelock.value, messageCapping: this.messageCapping.value });
    }
    getQR() {
        return this.qr;
    }
    async getScreenshot() {
        if (this.status === enums_dto_1.WAHASessionStatus.STARTING) {
            throw new common_1.UnprocessableEntityException(`The session is starting, please try again after few seconds`);
        }
        else if (this.status === enums_dto_1.WAHASessionStatus.SCAN_QR_CODE) {
            return this.qr.get();
        }
        else if (this.status === enums_dto_1.WAHASessionStatus.WORKING) {
            throw new common_1.UnprocessableEntityException(`Can not get screenshot for non chrome based engine.`);
        }
        else {
            throw new common_1.UnprocessableEntityException(`Unknown status - ${this.status}`);
        }
    }
    async setProfileName(name) {
        const request = new gows_1.messages.ProfileNameRequest({
            session: this.session,
            name: name,
        });
        const response = await (0, util_1.promisify)(this.client.SetProfileName)(request);
        response.toObject();
        return true;
    }
    async setProfileStatus(status) {
        const request = new gows_1.messages.ProfileStatusRequest({
            session: this.session,
            status: status,
        });
        const response = await (0, util_1.promisify)(this.client.SetProfileStatus)(request);
        response.toObject();
        return true;
    }
    async fileToMedia(file) {
        let content;
        if ('url' in file) {
            content = await this.fetch(file.url);
        }
        else {
            content = Buffer.from(file.data, 'base64');
        }
        return new gows_1.messages.Media({
            content: content,
            mimetype: file.mimetype,
            filename: file.filename,
        });
    }
    async setProfilePicture(file) {
        const media = await this.fileToMedia(file);
        const request = new gows_1.messages.SetProfilePictureRequest({
            session: this.session,
            picture: media.content,
        });
        const response = await (0, util_1.promisify)(this.client.SetProfilePicture)(request);
        response.toObject();
        return true;
    }
    async deleteProfilePicture() {
        const request = new gows_1.messages.SetProfilePictureRequest({
            session: this.session,
        });
        const response = await (0, util_1.promisify)(this.client.SetProfilePicture)(request);
        response.toObject();
        return true;
    }
    async generateNewMessageId() {
        const response = await (0, util_1.promisify)(this.client.GenerateNewMessageID)(this.session);
        const data = response.toObject();
        return data.id;
    }
    async rejectCall(from, id) {
        const jid = await this.hooks.wid.chat.promise(from, 'rejectCall');
        const request = new gows_1.messages.RejectCallRequest({
            session: this.session,
            from: jid,
            id: id,
        });
        await (0, util_1.promisify)(this.client.RejectCall)(request);
    }
    async sendText(request) {
        var _a;
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendText');
        let mentions;
        if (request.mentions) {
            mentions = await Promise.all(request.mentions.map((mention) => this.hooks.wid.mention.promise(mention, 'sendText')));
        }
        const message = new gows_1.messages.MessageRequest({
            id: request.id,
            jid: jid,
            text: request.text,
            session: this.session,
            linkPreview: (_a = request.linkPreview) !== null && _a !== void 0 ? _a : true,
            linkPreviewHighQuality: request.linkPreviewHighQuality,
            replyTo: getMessageIdFromSerialized(request.reply_to),
            mentions: mentions,
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async editMessage(chatId, messageId, request) {
        var _a;
        const jid = await this.hooks.wid.chat.promise(chatId, 'editMessage');
        const key = (0, ids_1.parseMessageIdSerialized)(messageId, true);
        const message = new gows_1.messages.EditMessageRequest({
            session: this.session,
            jid: jid,
            messageId: key.id,
            text: request.text,
            linkPreview: (_a = request.linkPreview) !== null && _a !== void 0 ? _a : true,
            linkPreviewHighQuality: request.linkPreviewHighQuality,
        });
        const response = await (0, util_1.promisify)(this.client.EditMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendContactVCard(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendContactVCard');
        const contacts = request.contacts.map((el) => ({
            displayName: el.fullName || (0, vcard_1.parseVCardV3)(el.vcard || '').fullName,
            vcard: (0, vcard_1.toVcardV3)(el),
        }));
        const message = new gows_1.messages.MessageRequest({
            id: request.id,
            jid: jid,
            session: this.session,
            replyTo: getMessageIdFromSerialized(request.reply_to),
            contacts: contacts.map((contact) => new gows_1.messages.vCardContact(contact)),
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendPoll(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendPoll');
        const message = new gows_1.messages.MessageRequest({
            id: request.id,
            jid: jid,
            session: this.session,
            replyTo: getMessageIdFromSerialized(request.reply_to),
            poll: new gows_1.messages.PollMessage({
                name: request.poll.name,
                options: request.poll.options,
                multipleAnswers: request.poll.multipleAnswers,
            }),
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendPollVote(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendPollVote');
        const key = (0, ids_1.parseMessageIdSerialized)(request.pollMessageId, true);
        const pollVote = new gows_1.messages.PollVoteMessage({
            pollMessageId: key.id,
            options: request.votes,
        });
        if (request.pollServerId != null) {
            pollVote.pollServerId = request.pollServerId;
        }
        const message = new gows_1.messages.MessageRequest({
            jid: jid,
            session: this.session,
            pollVote: pollVote,
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendList(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendList');
        if ((0, jids_1.isJidGroup)(jid) || (0, jids_1.isJidBroadcast)(jid) || (0, jids_1.isJidNewsletter)(jid)) {
            throw new common_1.UnprocessableEntityException(`List message can only be sent to a direct message chat.`);
        }
        const m = request.message;
        const list = gows_1.messages.ListMessage.fromObject({
            title: m.title,
            description: m.description,
            footer: m.footer,
            button: m.button,
            sections: m.sections,
        });
        const message = new gows_1.messages.MessageRequest({
            jid: jid,
            session: this.session,
            replyTo: getMessageIdFromSerialized(request.reply_to),
            list: list,
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async deleteMessage(chatId, messageId) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'deleteMessage');
        const key = (0, ids_1.parseMessageIdSerialized)(messageId);
        const message = new gows_1.messages.RevokeMessageRequest({
            session: this.session,
            jid: jid,
            sender: key.participant || '',
            messageId: key.id,
        });
        const response = await (0, util_1.promisify)(this.client.RevokeMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async prepareJidsForStatus(contacts) {
        if (!contacts || contacts.length == 0) {
            return [];
        }
        return await Promise.all(contacts.map((c) => this.hooks.wid.chat.promise(c, 'prepareJidsForStatus')));
    }
    async sendTextStatus(status) {
        var _a;
        const participants = await this.prepareJidsForStatus(status.contacts);
        const message = new gows_1.messages.MessageRequest({
            id: status.id,
            jid: const_1.Jid.BROADCAST,
            participants: participants,
            text: status.text,
            session: this.session,
            backgroundColor: new gows_1.messages.OptionalString({
                value: status.backgroundColor,
            }),
            font: new gows_1.messages.OptionalUInt32({
                value: status.font,
            }),
            linkPreview: (_a = status.linkPreview) !== null && _a !== void 0 ? _a : true,
            linkPreviewHighQuality: status.linkPreviewHighQuality,
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(const_1.Jid.BROADCAST, data);
    }
    async deleteStatus(request) {
        const participants = await this.prepareJidsForStatus(request.contacts);
        const key = (0, ids_1.parseMessageIdSerialized)(request.id, true);
        const message = new gows_1.messages.RevokeMessageRequest({
            session: this.session,
            jid: status_dto_1.BROADCAST_ID,
            sender: '',
            messageId: key.id,
            participants: participants,
        });
        const response = await (0, util_1.promisify)(this.client.RevokeMessage)(message);
        const data = response.toObject();
        return this.messageResponse(status_dto_1.BROADCAST_ID, data);
    }
    messageResponse(jid, data) {
        const message = data.message ? (0, helpers_1.parseJson)(data.message) : null;
        const id = buildMessageId({
            ID: data.id,
            IsFromMe: true,
            IsGroup: (0, jids_1.isJidGroup)(jid) || (0, jids_1.isJidBroadcast)(jid),
            Chat: jid,
            Sender: this.me.id,
        });
        return {
            id: id,
            _data: message,
        };
    }
    async checkNumberStatus(request) {
        let phone = request.phone.replace(/\+/g, '');
        const req = new gows_1.messages.CheckPhonesRequest({
            session: this.session,
            phones: [phone],
        });
        const response = await (0, util_1.promisify)(this.client.CheckPhones)(req);
        const data = response.toObject();
        const info = data.infos[0];
        return {
            numberExists: (info === null || info === void 0 ? void 0 : info.registered) || false,
            chatId: (0, jids_1.toCusFormat)((info === null || info === void 0 ? void 0 : info.jid) || null),
            pn: (0, jids_1.toCusFormat)((info === null || info === void 0 ? void 0 : info.pn) || null),
        };
    }
    async sendLocation(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendLocation');
        const message = new gows_1.messages.MessageRequest({
            id: request.id,
            jid: jid,
            session: this.session,
            replyTo: getMessageIdFromSerialized(request.reply_to),
            location: new gows_1.messages.Location({
                name: request.title,
                degreesLatitude: request.latitude,
                degreesLongitude: request.longitude,
            }),
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async forwardMessage(request) {
        var _a;
        const key = (0, ids_1.parseMessageIdSerialized)(request.messageId, true);
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'forwardMessage');
        const message = new gows_1.messages.MessageRequest({
            id: request.id,
            jid: jid,
            session: this.session,
            forward: new gows_1.messages.ForwardOptions({
                messageId: key.id,
                force: true,
            }),
        });
        let response;
        try {
            response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        }
        catch (error) {
            if ((error === null || error === void 0 ? void 0 : error.code) === grpc.status.NOT_FOUND) {
                throw new common_1.UnprocessableEntityException(`Message with id '${request.messageId}' not found`);
            }
            if ((error === null || error === void 0 ? void 0 : error.code) === grpc.status.INVALID_ARGUMENT ||
                (error === null || error === void 0 ? void 0 : error.code) === grpc.status.FAILED_PRECONDITION) {
                throw new common_1.UnprocessableEntityException((_a = error.details) !== null && _a !== void 0 ? _a : error.message);
            }
            throw error;
        }
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendMedia(type, request) {
        var _a;
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendMedia');
        const media = await this.fileToMedia(request.file);
        media.type = type;
        if (type === gows_1.messages.MediaType.IMAGE) {
            media.mimetype = media.mimetype || WAMimeType_1.WAMimeType.IMAGE;
        }
        else if (type === gows_1.messages.MediaType.AUDIO) {
            media.mimetype = media.mimetype || WAMimeType_1.WAMimeType.VOICE;
        }
        else if (type === gows_1.messages.MediaType.VIDEO ||
            type === gows_1.messages.MediaType.PTV) {
            media.mimetype = media.mimetype || WAMimeType_1.WAMimeType.VIDEO;
        }
        else if (type === gows_1.messages.MediaType.DOCUMENT) {
            if (!media.mimetype) {
                media.mimetype = await (0, files_1.detectMimetype)(media.content);
            }
        }
        else if (type === gows_1.messages.MediaType.STICKER) {
            media.mimetype = media.mimetype || WAMimeType_1.WAMimeType.STICKER;
        }
        if (request.convert) {
            switch (type) {
                case gows_1.messages.MediaType.AUDIO:
                    media.content = await this.mediaConverter.voice(media.content);
                    media.mimetype = WAMimeType_1.WAMimeType.VOICE;
                    break;
                case gows_1.messages.MediaType.VIDEO:
                    media.content = await this.mediaConverter.video(media.content);
                    media.mimetype = WAMimeType_1.WAMimeType.VIDEO;
                    break;
                case gows_1.messages.MediaType.PTV:
                    media.content = await this.mediaConverter.video(media.content);
                    media.mimetype = WAMimeType_1.WAMimeType.VIDEO;
                    break;
                default:
                    this.logger.warn(`No conversion for ${type}`);
                    break;
            }
        }
        let backgroundColor = null;
        if (request.backgroundColor) {
            backgroundColor = new gows_1.messages.OptionalString({
                value: request.backgroundColor,
            });
        }
        const participants = await this.prepareJidsForStatus(request.contacts);
        let mentions;
        if (request.mentions) {
            mentions = await Promise.all(request.mentions.map((mention) => this.hooks.wid.mention.promise(mention, 'sendMedia')));
        }
        const message = new gows_1.messages.MessageRequest({
            id: request.id,
            jid: jid,
            text: request.caption,
            session: this.session,
            media: media,
            backgroundColor: backgroundColor,
            mentions: mentions,
            participants: participants,
        });
        if (media.type == gows_1.messages.MediaType.AUDIO) {
            const logger = this.loggerBuilder.child({});
            const buffer = Buffer.from(media.content);
            const waveform = await esm_1.default.b.getAudioWaveform(buffer, logger);
            const duration = await esm_1.default.b.getAudioDuration(buffer);
            media.audio = new gows_1.messages.AudioInfo({
                waveform: waveform,
                duration: duration,
            });
        }
        if (media.type == gows_1.messages.MediaType.VIDEO ||
            media.type == gows_1.messages.MediaType.PTV) {
            const buffer = Buffer.from(media.content);
            const duration = await esm_1.default.b.getAudioDuration(buffer).catch((err) => {
                this.logger.warn({ error: err }, 'Failed to get video duration');
                return undefined;
            });
            const isGif = ((_a = request.file) === null || _a === void 0 ? void 0 : _a.mimetype) === 'image/gif';
            media.video = new gows_1.messages.VideoInfo({
                duration: duration,
                gifPlayback: isGif,
                externalShareFullVideoDurationInSeconds: isGif ? 0 : undefined,
            });
        }
        message.replyTo = getMessageIdFromSerialized(request.reply_to);
        const tmpdir = new tmpdir_1.TmpDir(this.logger, `waha-smedia-${this.name}-`);
        return await tmpdir.use(async (dir) => {
            const file = path.join(dir, 'send-media.tmp');
            try {
                await fsp.writeFile(file, Buffer.from(media.content));
                media.contentPath = file;
                media.content = null;
            }
            catch (e) {
                this.logger.error(`Failed to write media to temp file: ${e.message}`);
            }
            const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
            const data = response.toObject();
            return this.messageResponse(jid, data);
        });
    }
    async sendImage(request) {
        return await this.sendMedia(gows_1.messages.MediaType.IMAGE, request);
    }
    async sendFile(request) {
        return await this.sendMedia(gows_1.messages.MediaType.DOCUMENT, request);
    }
    async sendVoice(request) {
        return await this.sendMedia(gows_1.messages.MediaType.AUDIO, request);
    }
    async sendVideo(request) {
        const type = request.asNote
            ? gows_1.messages.MediaType.PTV
            : gows_1.messages.MediaType.VIDEO;
        return await this.sendMedia(type, request);
    }
    async sendSticker(request) {
        return await this.sendMedia(gows_1.messages.MediaType.STICKER, request);
    }
    async sendLinkCustomPreview(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendLinkCustomPreview');
        const media = await this.fileToMedia(request.preview.image);
        const preview = new gows_1.messages.LinkPreview({
            url: request.preview.url,
            title: request.preview.title,
            description: request.preview.description,
            image: media.content,
        });
        const message = new gows_1.messages.MessageRequest({
            jid: jid,
            text: request.text,
            session: this.session,
            linkPreview: true,
            linkPreviewHighQuality: request.linkPreviewHighQuality,
            replyTo: getMessageIdFromSerialized(request.reply_to),
            preview: preview,
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendButtonsReply(request) {
        throw new exceptions_1.NotImplementedByEngineError();
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendButtonsReply');
        const message = new gows_1.messages.ButtonReplyRequest({
            jid: jid,
            session: this.session,
            replyTo: getMessageIdFromSerialized(request.replyTo),
            selectedDisplayText: request.selectedDisplayText,
            selectedButtonID: request.selectedButtonID,
        });
        const response = await (0, util_1.promisify)(this.client.SendButtonReply)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async sendImageStatus(status) {
        const request = Object.assign(Object.assign({}, status), { chatId: const_1.Jid.BROADCAST });
        return await this.sendMedia(gows_1.messages.MediaType.IMAGE, request);
    }
    async sendVoiceStatus(status) {
        const request = Object.assign(Object.assign({}, status), { chatId: const_1.Jid.BROADCAST });
        return await this.sendMedia(gows_1.messages.MediaType.AUDIO, request);
    }
    async sendVideoStatus(status) {
        const request = Object.assign(Object.assign({}, status), { chatId: const_1.Jid.BROADCAST });
        return await this.sendMedia(gows_1.messages.MediaType.VIDEO, request);
    }
    reply(request) {
        return this.sendText(request);
    }
    async sendSeen(request) {
        const keys = (0, convertors_1.ExtractMessageKeysForRead)(request);
        if (keys.length === 0) {
            return;
        }
        const receipts = esm_1.default.b.aggregateMessageKeysNotFromMe(keys);
        for (const receipt of receipts) {
            if (receipt.messageIds.length === 0) {
                return;
            }
            const req = new gows_1.messages.MarkReadRequest({
                session: this.session,
                jid: receipt.jid,
                messageIds: receipt.messageIds,
                sender: receipt.participant,
            });
            const response = await (0, util_1.promisify)(this.client.MarkRead)(req);
            response.toObject();
        }
        return;
    }
    async startTyping(chat) {
        await this.setPresence(enums_dto_1.WAHAPresenceStatus.TYPING, chat.chatId);
    }
    stopTyping(chat) {
        return this.setPresence(enums_dto_1.WAHAPresenceStatus.PAUSED, chat.chatId);
    }
    async createGroup(request) {
        const participants = await Promise.all(request.participants.map((p) => this.hooks.wid.chat.promise(p.id, 'createGroup')));
        const req = new gows_1.messages.CreateGroupRequest({
            session: this.session,
            name: request.name,
            participants: participants,
        });
        const response = await (0, util_1.promisify)(this.client.CreateGroup)(req);
        const data = (0, helpers_1.parseJson)(response);
        return data;
    }
    async joinInfoGroup(code) {
        const req = new gows_1.messages.GroupCodeRequest({
            session: this.session,
            code: code,
        });
        const response = await (0, util_1.promisify)(this.client.GetGroupInfoFromLink)(req);
        const data = (0, helpers_1.parseJson)(response);
        return data;
    }
    async joinGroup(code) {
        const req = new gows_1.messages.GroupCodeRequest({
            session: this.session,
            code: code,
        });
        const response = await (0, util_1.promisify)(this.client.JoinGroupWithLink)(req);
        const data = (0, helpers_1.parseJson)(response);
        return data.jid;
    }
    async getGroups(pagination) {
        const req = this.session;
        const response = await (0, util_1.promisify)(this.client.GetGroups)(req);
        const data = (0, helpers_1.parseJsonList)(response);
        switch (pagination.sortBy) {
            case groups_dto_1.GroupSortField.ID:
                pagination.sortBy = 'JID';
                break;
            case groups_dto_1.GroupSortField.SUBJECT:
                pagination.sortBy = 'Name';
                break;
        }
        const paginator = new Paginator_1.PaginatorInMemory(pagination);
        return paginator.apply(data);
    }
    removeGroupsFieldParticipant(group) {
        delete group.Participants;
    }
    async refreshGroups() {
        const req = this.session;
        await (0, util_1.promisify)(this.client.FetchGroups)(req);
        return true;
    }
    async getGroup(id) {
        const req = new gows_1.messages.JidRequest({
            session: this.session,
            jid: id,
        });
        const response = await (0, util_1.promisify)(this.client.GetGroupInfo)(req);
        const data = (0, helpers_1.parseJson)(response);
        return data;
    }
    async getGroupParticipants(id) {
        var _a;
        const group = await this.getGroup(id);
        if (!((_a = group === null || group === void 0 ? void 0 : group.Participants) === null || _a === void 0 ? void 0 : _a.length)) {
            return [];
        }
        return (0, groups_gows_1.ToGroupParticipants)(group.Participants);
    }
    async getGroupParticipantTags(id) {
        const req = new gows_1.messages.JidRequest({
            session: this.session,
            jid: id,
        });
        const response = await (0, util_1.promisify)(this.client.GetGroupMemberLabels)(req);
        const labels = (0, helpers_1.parseJsonList)(response);
        return labels.map(toGroupParticipantTag);
    }
    getMyParticipantId(me) {
        var _a;
        return (_a = me.lid) !== null && _a !== void 0 ? _a : me.id;
    }
    async getGroupParticipantTag(id, participantId) {
        const req = new gows_1.messages.GroupMemberRequest({
            session: this.session,
            jid: id,
            member: (0, jids_1.toJID)(participantId),
        });
        const response = await (0, util_1.promisify)(this.client.GetGroupMemberLabel)(req);
        const label = (0, helpers_1.parseJson)(response);
        if (!label) {
            return {
                id: (0, jids_1.toCusFormat)(participantId),
                tag: null,
                timestamp: null,
            };
        }
        return toGroupParticipantTag(label);
    }
    async getInfoAdminsOnly(id) {
        const group = await this.getGroup(id);
        return {
            adminsOnly: group.IsLocked,
        };
    }
    async setInfoAdminsOnly(id, value) {
        const req = new gows_1.messages.JidBoolRequest({
            session: this.session,
            jid: id,
            value: value,
        });
        await (0, util_1.promisify)(this.client.SetGroupLocked)(req);
        return;
    }
    async getMessagesAdminsOnly(id) {
        const group = await this.getGroup(id);
        return {
            adminsOnly: group.IsAnnounce,
        };
    }
    async setMessagesAdminsOnly(id, value) {
        const req = new gows_1.messages.JidBoolRequest({
            session: this.session,
            jid: id,
            value: value,
        });
        await (0, util_1.promisify)(this.client.SetGroupAnnounce)(req);
        return;
    }
    async getMemberAddMode(id) {
        const group = await this.getGroup(id);
        return {
            membersCanAddNewMember: group.MemberAddMode === 'all_member_add',
        };
    }
    async setMemberAddMode(id, value) {
        const req = new gows_1.messages.JidBoolRequest({
            session: this.session,
            jid: id,
            value: value,
        });
        await (0, util_1.promisify)(this.client.SetGroupMemberAddMode)(req);
        return;
    }
    async getMemberShareHistoryMode(id) {
        const group = await this.getGroup(id);
        return {
            membersCanShareHistory: group.MemberShareHistoryMode === 'all_member_share',
        };
    }
    async setMemberShareHistoryMode(id, value) {
        const req = new gows_1.messages.JidBoolRequest({
            session: this.session,
            jid: id,
            value: value,
        });
        await (0, util_1.promisify)(this.client.SetGroupMemberShareHistoryMode)(req);
        return true;
    }
    async setGroupMemberTag(id, tag) {
        const req = new gows_1.messages.JidStringRequest({
            session: this.session,
            jid: id,
            value: tag,
        });
        await (0, util_1.promisify)(this.client.SetGroupMemberLabel)(req);
        return true;
    }
    async getMembershipApprovalMode(id) {
        const group = await this.getGroup(id);
        return {
            newMembersApprovalRequired: !!group.IsJoinApprovalRequired,
        };
    }
    async setMembershipApprovalMode(id, value) {
        const req = new gows_1.messages.JidBoolRequest({
            session: this.session,
            jid: id,
            value: value,
        });
        await (0, util_1.promisify)(this.client.SetGroupJoinApprovalMode)(req);
        return true;
    }
    async getGroupJoinRequests(id) {
        const req = new gows_1.messages.JidRequest({
            session: this.session,
            jid: id,
        });
        const response = await (0, util_1.promisify)(this.client.GetGroupRequestParticipants)(req);
        const requests = (0, helpers_1.parseJsonList)(response);
        return requests.map(groups_gows_1.ToGroupJoinRequest);
    }
    approveGroupJoinRequests(id, request) {
        const action = gows_1.messages.ParticipantRequestAction.APPROVE;
        return this.updateRequestParticipants(id, request.participants, action);
    }
    rejectGroupJoinRequests(id, request) {
        const action = gows_1.messages.ParticipantRequestAction.REJECT;
        return this.updateRequestParticipants(id, request.participants, action);
    }
    async updateRequestParticipants(id, participants, action) {
        const jids = await Promise.all(participants.map((p) => this.hooks.wid.chat.promise(p.id, 'updateRequestParticipants')));
        const req = new gows_1.messages.UpdateRequestParticipantsRequest({
            session: this.session,
            jid: id,
            participants: jids,
            action: action,
        });
        const response = await (0, util_1.promisify)(this.client.UpdateGroupRequestParticipants)(req);
        const results = (0, helpers_1.parseJsonList)(response);
        return results.map(groups_gows_1.ToGroupJoinRequestResult);
    }
    deleteGroup(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async leaveGroup(id) {
        const req = new gows_1.messages.JidRequest({
            session: this.session,
            jid: id,
        });
        await (0, util_1.promisify)(this.client.LeaveGroup)(req);
    }
    async setDescription(id, description) {
        const req = new gows_1.messages.JidStringRequest({
            session: this.session,
            jid: id,
            value: description,
        });
        await (0, util_1.promisify)(this.client.SetGroupDescription)(req);
    }
    async setSubject(id, description) {
        const req = new gows_1.messages.JidStringRequest({
            session: this.session,
            jid: id,
            value: description,
        });
        await (0, util_1.promisify)(this.client.SetGroupName)(req);
    }
    async setGroupPicture(id, file) {
        const media = await this.fileToMedia(file);
        const request = new gows_1.messages.SetPictureRequest({
            session: this.session,
            jid: id,
            picture: media.content,
        });
        const response = await (0, util_1.promisify)(this.client.SetGroupPicture)(request);
        response.toObject();
        return true;
    }
    async deleteGroupPicture(id) {
        const request = new gows_1.messages.SetPictureRequest({
            session: this.session,
            jid: id,
        });
        const response = await (0, util_1.promisify)(this.client.SetGroupPicture)(request);
        response.toObject();
        return true;
    }
    async getInviteCode(id) {
        const req = new gows_1.messages.JidRequest({
            session: this.session,
            jid: id,
        });
        const response = await (0, util_1.promisify)(this.client.GetGroupInviteLink)(req);
        const data = response.toObject();
        return data.value;
    }
    async revokeInviteCode(id) {
        const req = new gows_1.messages.JidRequest({
            session: this.session,
            jid: id,
        });
        const response = await (0, util_1.promisify)(this.client.RevokeGroupInviteLink)(req);
        const data = response.toObject();
        return data.value;
    }
    async getParticipants(id) {
        const group = await this.getGroup(id);
        return group.Participants;
    }
    async updateParticipants(id, participants, action) {
        const jids = await Promise.all(participants.map((p) => this.hooks.wid.chat.promise(p.id, 'updateParticipants')));
        const req = new gows_1.messages.UpdateParticipantsRequest({
            session: this.session,
            jid: id,
            participants: jids,
            action: action,
        });
        const response = await (0, util_1.promisify)(this.client.UpdateGroupParticipants)(req);
        const data = (0, helpers_1.parseJsonList)(response);
        return data;
    }
    addParticipants(id, request) {
        const action = gows_1.messages.ParticipantAction.ADD;
        return this.updateParticipants(id, request.participants, action);
    }
    removeParticipants(id, request) {
        const action = gows_1.messages.ParticipantAction.REMOVE;
        return this.updateParticipants(id, request.participants, action);
    }
    promoteParticipantsToAdmin(id, request) {
        const action = gows_1.messages.ParticipantAction.PROMOTE;
        return this.updateParticipants(id, request.participants, action);
    }
    demoteParticipantsToUser(id, request) {
        const action = gows_1.messages.ParticipantAction.DEMOTE;
        return this.updateParticipants(id, request.participants, action);
    }
    async setReaction(request) {
        const key = (0, ids_1.parseMessageIdSerialized)(request.messageId);
        const message = new gows_1.messages.MessageReaction({
            session: this.session,
            jid: key.remoteJid,
            messageId: key.id,
            reaction: request.reaction,
            sender: key.fromMe ? this.me.id : key.participant || key.remoteJid,
        });
        const response = await (0, util_1.promisify)(this.client.SendReaction)(message);
        const data = response.toObject();
        return this.messageResponse(key.remoteJid, data);
    }
    async sendEvent(request) {
        const jid = await this.hooks.wid.chat.promise(request.chatId, 'sendEvent');
        const event = request.event;
        let location = null;
        if (event.location) {
            location = new gows_1.messages.EventLocation({
                name: event.location.name,
                degreesLatitude: 0,
                degreesLongitude: 0,
            });
        }
        const eventMessage = new gows_1.messages.EventMessage({
            name: event.name,
            description: event.description,
            startTime: event.startTime,
            endTime: event.endTime,
            location: location,
            extraGuestsAllowed: event.extraGuestsAllowed,
        });
        const message = new gows_1.messages.MessageRequest({
            jid: jid,
            session: this.session,
            event: eventMessage,
            replyTo: getMessageIdFromSerialized(request.reply_to),
        });
        const response = await (0, util_1.promisify)(this.client.SendMessage)(message);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async cancelEvent(eventId) {
        throw new Error('Method not implemented.');
        const key = (0, ids_1.parseMessageIdSerialized)(eventId, false);
        const jid = key.remoteJid;
        const request = new gows_1.messages.CancelEventMessageRequest({
            session: this.session,
            jid: jid,
            messageId: key.id,
        });
        const response = await (0, util_1.promisify)(this.client.CancelEventMessage)(request);
        const data = response.toObject();
        return this.messageResponse(jid, data);
    }
    async setPresence(presence, chatId) {
        let request;
        let method;
        let jid = null;
        if (chatId) {
            jid = await this.hooks.wid.chat.promise(chatId, 'setPresence');
        }
        switch (presence) {
            case enums_dto_1.WAHAPresenceStatus.ONLINE:
                request = new gows_1.messages.PresenceRequest({
                    session: this.session,
                    status: gows_1.messages.Presence.AVAILABLE,
                });
                method = this.client.SendPresence;
                break;
            case enums_dto_1.WAHAPresenceStatus.OFFLINE:
                request = new gows_1.messages.PresenceRequest({
                    session: this.session,
                    status: gows_1.messages.Presence.UNAVAILABLE,
                });
                method = this.client.SendPresence;
                break;
            case enums_dto_1.WAHAPresenceStatus.TYPING:
                await this.hooks.activity.promise('setPresence');
                request = new gows_1.messages.ChatPresenceRequest({
                    session: this.session,
                    jid: jid,
                    status: gows_1.messages.ChatPresence.TYPING,
                });
                method = this.client.SendChatPresence;
                break;
            case enums_dto_1.WAHAPresenceStatus.RECORDING:
                await this.hooks.activity.promise('setPresence');
                request = new gows_1.messages.ChatPresenceRequest({
                    session: this.session,
                    jid: jid,
                    status: gows_1.messages.ChatPresence.RECORDING,
                });
                method = this.client.SendChatPresence;
                break;
            case enums_dto_1.WAHAPresenceStatus.PAUSED:
                await this.hooks.activity.promise('setPresence');
                request = new gows_1.messages.ChatPresenceRequest({
                    session: this.session,
                    jid: jid,
                    status: gows_1.messages.ChatPresence.PAUSED,
                });
                method = this.client.SendChatPresence;
                break;
            default:
                throw new Error('Invalid presence status');
        }
        await (0, util_1.promisify)(method)(request);
        this.presence = presence;
    }
    async getPresences() {
        const result = [];
        for (const remoteJid in this.presences.keys()) {
            const storedPresences = this.presences.get(remoteJid);
            result.push(this.toWahaPresences(remoteJid, storedPresences));
        }
        return result;
    }
    async getPresence(chatId) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'getPresence');
        await this.subscribePresence(jid);
        if (!(jid in this.presences.keys())) {
            await (0, promiseTimeout_1.sleep)(1000);
        }
        const result = this.presences.get(jid) || [];
        return this.toWahaPresences(jid, result);
    }
    async subscribePresence(chatId) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'subscribePresence');
        const req = new gows_1.messages.SubscribePresenceRequest({
            session: this.session,
            jid: jid,
        });
        const response = await (0, util_1.promisify)(this.client.SubscribePresence)(req);
        return response.toObject();
    }
    toWahaPresenceData(data) {
        if ('From' in data) {
            data = data;
            const lastKnownPresence = data.Unavailable
                ? enums_dto_1.WAHAPresenceStatus.OFFLINE
                : enums_dto_1.WAHAPresenceStatus.ONLINE;
            return {
                participant: (0, jids_1.toCusFormat)(data.From),
                lastKnownPresence: lastKnownPresence,
                lastSeen: parseTimestampToSeconds(data.LastSeen),
            };
        }
        data = data;
        let lastKnownPresence;
        if (data.State === gows.ChatPresenceState.PAUSED) {
            lastKnownPresence = enums_dto_1.WAHAPresenceStatus.PAUSED;
        }
        else if (data.State === gows.ChatPresenceState.COMPOSING &&
            data.Media === gows.ChatPresenceMedia.TEXT) {
            lastKnownPresence = enums_dto_1.WAHAPresenceStatus.TYPING;
        }
        else if (data.State === gows.ChatPresenceState.COMPOSING &&
            data.Media === gows.ChatPresenceMedia.AUDIO) {
            lastKnownPresence = enums_dto_1.WAHAPresenceStatus.RECORDING;
        }
        return {
            participant: (0, jids_1.toCusFormat)(data.Sender),
            lastKnownPresence: lastKnownPresence,
            lastSeen: null,
        };
    }
    toWahaPresences(jid, result) {
        const chatId = (0, jids_1.toCusFormat)(jid);
        return {
            id: chatId,
            presences: result === null || result === void 0 ? void 0 : result.map(this.toWahaPresenceData.bind(this)),
        };
    }
    async searchChannelsByView(query) {
        const request = new gows_1.messages.SearchNewslettersByViewRequest({
            session: this.session,
            view: query.view,
            categories: query.categories,
            countries: query.countries,
            page: new gows_1.messages.SearchPage({
                limit: query.limit,
                startCursor: query.startCursor,
            }),
        });
        const response = await (0, util_1.promisify)(this.client.SearchNewslettersByView)(request);
        return this.channelsRawDataToResponse(response);
    }
    async searchChannelsByText(query) {
        const request = new gows_1.messages.SearchNewslettersByTextRequest({
            session: this.session,
            text: query.text,
            categories: query.categories,
            page: new gows_1.messages.SearchPage({
                limit: query.limit,
                startCursor: query.startCursor,
            }),
        });
        const response = await (0, util_1.promisify)(this.client.SearchNewslettersByText)(request);
        return this.channelsRawDataToResponse(response);
    }
    channelsRawDataToResponse(data) {
        const channels = data.newsletters.newsletters.map(this.toChannel.bind(this));
        channels.forEach((channel) => {
            delete channel.role;
        });
        return {
            page: {
                startCursor: data.page.startCursor,
                endCursor: data.page.endCursor,
                hasNextPage: data.page.hasNextPage,
                hasPreviousPage: data.page.hasPreviousPage,
            },
            channels: channels,
        };
    }
    async previewChannelMessages(inviteCode, query) {
        const request = new gows_1.messages.GetNewsletterMessagesByInviteRequest({
            session: this.session,
            invite: inviteCode,
            limit: query.limit,
        });
        const response = await (0, util_1.promisify)(this.client.GetNewsletterMessagesByInvite)(request);
        const resp = (0, helpers_1.parseJson)(response);
        const promises = [];
        if (!resp.Messages) {
            return [];
        }
        const params = {
            download: query.downloadMedia,
            mimetypes: query.downloadMediaMimetypes,
        };
        const options = lodash.defaults({}, params, this.media.api);
        for (const msg of resp.Messages) {
            promises.push(this.GowsChannelMessageToChannelMessage(resp.NewsletterJID, msg, options));
        }
        let result = await Promise.all(promises);
        result = result.filter(Boolean);
        return result;
    }
    async GowsChannelMessageToChannelMessage(jid, channelMessage, options) {
        const msg = {
            Info: {
                ID: channelMessage.MessageID,
                ServerID: channelMessage.MessageServerID,
                Chat: jid,
                Sender: jid,
                IsFromMe: false,
                Timestamp: channelMessage.Timestamp,
            },
            Message: channelMessage.Message,
        };
        const message = await this.processIncomingMessage(msg, options);
        const reactions = (0, helpers_2.sortObjectByValues)(channelMessage.ReactionCounts) || {};
        return {
            message: message,
            reactions: reactions,
            viewCount: channelMessage.ViewsCount,
        };
    }
    toChannel(newsletter) {
        var _a;
        const role = ((_a = newsletter.role) === null || _a === void 0 ? void 0 : _a.toUpperCase()) || channels_dto_1.ChannelRole.GUEST;
        let picture = newsletter.picture;
        if (picture.startsWith('/')) {
            picture = esm_1.default.b.getUrlFromDirectPath(picture);
        }
        let preview = newsletter.preview;
        if (preview.startsWith('/')) {
            preview = esm_1.default.b.getUrlFromDirectPath(preview);
        }
        return {
            id: newsletter.id,
            name: newsletter.name,
            description: newsletter.description,
            invite: (0, session_abc_1.getChannelInviteLink)(newsletter.invite),
            picture: picture,
            preview: preview,
            verified: newsletter.verified,
            role: role,
            subscribersCount: newsletter.subscriberCount,
        };
    }
    async channelsList(query) {
        const request = new gows_1.messages.NewsletterListRequest({
            session: this.session,
        });
        const response = await (0, util_1.promisify)(this.client.GetSubscribedNewsletters)(request);
        const data = response.toObject();
        const newsletters = data.newsletters;
        let channels = newsletters.map(this.toChannel.bind(this));
        if (query.role) {
            channels = channels.filter((channel) => channel.role === query.role);
        }
        return channels;
    }
    async channelsCreateChannel(request) {
        let media;
        if (request.picture) {
            media = await this.fileToMedia(request.picture);
        }
        const req = new gows_1.messages.CreateNewsletterRequest({
            session: this.session,
            name: request.name,
            description: request.description,
            picture: media === null || media === void 0 ? void 0 : media.content,
        });
        const response = await (0, util_1.promisify)(this.client.CreateNewsletter)(req);
        const newsletter = response.toObject();
        return this.toChannel(newsletter);
    }
    async channelsGetChannel(id) {
        return await this.channelsGetChannelByInviteCode(id);
    }
    async channelsGetChannelByInviteCode(inviteCode) {
        const request = new gows_1.messages.NewsletterInfoRequest({
            session: this.session,
            id: inviteCode,
        });
        const response = await (0, util_1.promisify)(this.client.GetNewsletterInfo)(request);
        const newsletter = response.toObject();
        return this.toChannel(newsletter);
    }
    channelsFollowChannel(id) {
        return this.channelsToggleFollow(id, true);
    }
    channelsUnfollowChannel(id) {
        return this.channelsToggleFollow(id, false);
    }
    async channelsToggleFollow(id, follow) {
        const request = new gows_1.messages.NewsletterToggleFollowRequest({
            session: this.session,
            jid: id,
            follow: follow,
        });
        const response = await (0, util_1.promisify)(this.client.NewsletterToggleFollow)(request);
        return response.toObject();
    }
    channelsMuteChannel(id) {
        return this.channelsToggleMute(id, true);
    }
    channelsUnmuteChannel(id) {
        return this.channelsToggleMute(id, false);
    }
    async channelsToggleMute(id, mute) {
        const request = new gows_1.messages.NewsletterToggleMuteRequest({
            session: this.session,
            jid: id,
            mute: mute,
        });
        const response = await (0, util_1.promisify)(this.client.NewsletterToggleMute)(request);
        return response.toObject();
    }
    async upsertContact(chatId, body) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'upsertContact');
        const request = new gows_1.messages.UpdateContactRequest({
            session: this.session,
            jid: jid,
            firstName: body.firstName || '',
            lastName: body.lastName || '',
        });
        const response = await (0, util_1.promisify)(this.client.UpdateContact)(request);
        response.toObject();
    }
    toWAContact(contact) {
        return {
            id: (0, jids_1.toCusFormat)(contact.Jid),
            name: contact.Name,
            pushname: contact.PushName,
        };
    }
    async getContact(query) {
        const jid = await this.hooks.wid.chat.promise(query.contactId, 'getContact');
        const request = new gows_1.messages.EntityByIdRequest({
            session: this.session,
            id: jid,
        });
        const response = await (0, util_1.promisify)(this.client.GetContactById)(request);
        const data = (0, helpers_1.parseJson)(response);
        return this.toWAContact(data);
    }
    async fetchMessageCapping() {
        const response = await (0, util_1.promisify)(this.client.FetchMessageCapping)(this.session);
        const capping = (0, capping_1.parseMessageCapping)((0, helpers_1.parseJson)(response));
        this.messageCapping.update(capping);
        return capping;
    }
    async fetchReachoutTimelock() {
        const response = await (0, util_1.promisify)(this.client.FetchReachoutTimelock)(this.session);
        const timelock = (0, reachouttimelock_1.parseGowsReachoutTimelock)((0, helpers_1.parseJson)(response));
        this.reachoutTimelock.update(timelock);
        return timelock;
    }
    async getContacts(pagination) {
        const request = new gows_1.messages.GetContactsRequest({
            session: this.session,
            pagination: new gows_1.messages.Pagination({
                limit: pagination.limit,
                offset: pagination.offset,
            }),
            sortBy: new gows_1.messages.SortBy({
                field: pagination.sortBy || 'id',
                order: pagination.sortOrder === pagination_dto_1.SortOrder.DESC
                    ? gows_1.messages.SortBy.Order.DESC
                    : gows_1.messages.SortBy.Order.ASC,
            }),
        });
        const response = await (0, util_1.promisify)(this.client.GetContacts)(request);
        const data = (0, helpers_1.parseJsonList)(response);
        return data.map(this.toWAContact.bind(this));
    }
    async getAllLids(pagination) {
        const request = new gows_1.messages.GetLidsRequest({
            session: this.session,
        });
        const response = await (0, util_1.promisify)(this.client.GetAllLids)(request);
        const data = (0, helpers_1.parseJsonList)(response);
        const lids = data.map((item) => ({
            lid: item.lid,
            pn: (0, jids_1.toCusFormat)(item.pn),
        }));
        const paginator = new Paginator_1.PaginatorInMemory(pagination);
        return paginator.apply(lids);
    }
    async getLidsCount() {
        const response = await (0, util_1.promisify)(this.client.GetLidsCount)(this.session);
        return response === null || response === void 0 ? void 0 : response.value;
    }
    async findPNByLid(lid) {
        const request = new gows_1.messages.EntityByIdRequest({
            session: this.session,
            id: lid,
        });
        const response = await (0, util_1.promisify)(this.client.FindPNByLid)(request);
        const phoneNumber = response === null || response === void 0 ? void 0 : response.value;
        return {
            lid: lid,
            pn: phoneNumber ? (0, jids_1.toCusFormat)(phoneNumber) : null,
        };
    }
    async findLIDByPhoneNumber(phoneNumber) {
        const pn = await this.hooks.wid.chat.promise(phoneNumber, 'findLIDByPhoneNumber');
        const request = new gows_1.messages.EntityByIdRequest({
            session: this.session,
            id: pn,
        });
        const response = await (0, util_1.promisify)(this.client.FindLIDByPhoneNumber)(request);
        const lid = response.value;
        return {
            lid: lid || null,
            pn: (0, jids_1.toCusFormat)(pn),
        };
    }
    async getChatsOverview(pagination, filter) {
        var _a;
        if (!pagination.sortBy) {
            pagination.sortBy = 'timestamp';
        }
        if (!pagination.sortOrder) {
            pagination.sortOrder = pagination_dto_1.SortOrder.DESC;
        }
        const chats = await this.getChats(pagination, filter);
        const merge = (_a = pagination.merge) !== null && _a !== void 0 ? _a : true;
        const promises = [];
        for (const chat of chats) {
            promises.push(this.fetchChatSummary(chat, merge));
        }
        const result = await Promise.all(promises);
        return result;
    }
    async fetchChatSummary(chat, merge) {
        const id = (0, jids_1.toCusFormat)(chat.id);
        const name = chat.name;
        const picture = await this.getContactProfilePicture(chat.id, false);
        const lastMessageQuery = {
            limit: 1,
            offset: 0,
            downloadMedia: false,
            merge,
        };
        const messages = await this.getChatMessages(chat.id, lastMessageQuery, {});
        const message = messages.length > 0 ? messages[0] : null;
        return {
            id: id,
            name: name || null,
            picture: picture,
            lastMessage: message,
            _chat: chat,
        };
    }
    toWAChat(chat) {
        return {
            id: (0, jids_1.toCusFormat)(chat.Jid),
            name: chat.Name,
            conversationTimestamp: parseTimestampToSeconds(chat.ConversationTimestamp),
        };
    }
    async getChats(pagination, filter = null) {
        var _a;
        const merge = (_a = pagination.merge) !== null && _a !== void 0 ? _a : true;
        if (pagination.sortBy === chats_dto_1.ChatSortField.CONVERSATION_TIMESTAMP) {
            pagination.sortBy = 'timestamp';
        }
        let jids = [];
        if ((filter === null || filter === void 0 ? void 0 : filter.ids) && filter.ids.length > 0) {
            jids = await Promise.all(filter.ids.map((id) => this.hooks.wid.chat.promise(id, 'getChats')));
        }
        const request = new gows_1.messages.GetChatsRequest({
            session: this.session,
            pagination: new gows_1.messages.Pagination({
                limit: pagination.limit,
                offset: pagination.offset,
            }),
            sortBy: new gows_1.messages.SortBy({
                field: pagination.sortBy || 'id',
                order: pagination.sortOrder === pagination_dto_1.SortOrder.DESC
                    ? gows_1.messages.SortBy.Order.DESC
                    : gows_1.messages.SortBy.Order.ASC,
            }),
            filter: new gows_1.messages.ChatFilter({
                jids: jids,
            }),
            merge: (0, helpers_1.optional)(merge, gows_1.messages.OptionalBool),
        });
        const response = await (0, util_1.promisify)(this.client.GetChats)(request);
        const data = (0, helpers_1.parseJsonList)(response);
        return data.map(this.toWAChat.bind(this));
    }
    async getChatMessages(chatId, query, filter) {
        var _a;
        const merge = (_a = query.merge) !== null && _a !== void 0 ? _a : true;
        let jid;
        if (chatId === 'all') {
            jid = null;
        }
        else {
            const value = await this.hooks.wid.chat.promise(chatId, 'getChatMessages');
            jid = new gows_1.messages.OptionalString({
                value: value,
            });
        }
        const status = filter['filter.ack'] != null ? (0, acks_1.AckToStatus)(filter['filter.ack']) : null;
        const request = new gows_1.messages.GetMessagesRequest({
            session: this.session,
            filters: new gows_1.messages.MessageFilters({
                jid: jid,
                timestampGte: (0, helpers_1.optional)(filter['filter.timestamp.gte'], gows_1.messages.OptionalUInt64),
                timestampLte: (0, helpers_1.optional)(filter['filter.timestamp.lte'], gows_1.messages.OptionalUInt64),
                fromMe: (0, helpers_1.optional)(filter['filter.fromMe'], gows_1.messages.OptionalBool),
                status: (0, helpers_1.optional)(status, gows_1.messages.OptionalUInt32),
            }),
            sortBy: new gows_1.messages.SortBy({
                field: query.sortBy || chats_dto_1.MessageSortField.TIMESTAMP,
                order: query.sortOrder === pagination_dto_1.SortOrder.ASC
                    ? gows_1.messages.SortBy.Order.ASC
                    : gows_1.messages.SortBy.Order.DESC,
            }),
            pagination: new gows_1.messages.Pagination({
                limit: query.limit,
                offset: query.offset,
            }),
            merge: (0, helpers_1.optional)(merge, gows_1.messages.OptionalBool),
        });
        const response = await (0, util_1.promisify)(this.client.GetMessages)(request);
        const msgs = (0, helpers_1.parseJsonList)(response);
        const promises = [];
        const params = {
            download: query.downloadMedia,
            mimetypes: query.downloadMediaMimetypes,
        };
        const options = lodash.defaults({}, params, this.media.api);
        for (const msg of msgs) {
            promises.push(this.processIncomingMessage(msg, options));
        }
        let result = await Promise.all(promises);
        result = result.filter(Boolean);
        return result;
    }
    readChatMessages(chatId, request) {
        return this.readChatMessagesWSImpl(chatId, request);
    }
    async getChatMessage(chatId, messageId, query) {
        const key = (0, ids_1.parseMessageIdSerialized)(messageId, true);
        const request = new gows_1.messages.EntityByIdRequest({
            session: this.session,
            id: key.id,
        });
        const response = await (0, util_1.promisify)(this.client.GetMessageById)(request);
        const msg = (0, helpers_1.parseJson)(response);
        const params = {
            download: query.downloadMedia,
            mimetypes: query.downloadMediaMimetypes,
        };
        const options = lodash.defaults({}, params, this.media.api);
        return this.processIncomingMessage(msg, options);
    }
    async getLabels() {
        const request = new gows_1.messages.GetLabelsRequest({
            session: this.session,
        });
        const response = await (0, util_1.promisify)(this.client.GetLabels)(request);
        const labels = (0, helpers_1.parseJsonList)(response);
        return labels.map(this.toLabel);
    }
    async createLabel(labelDto) {
        const labels = await this.getLabels();
        const highestLabelId = lodash.max(labels.map((label) => parseInt(label.id)));
        const labelId = highestLabelId ? highestLabelId + 1 : 1;
        const label = {
            id: labelId.toString(),
            name: labelDto.name,
            color: labelDto.color,
            colorHex: labels_dto_1.Label.toHex(labelDto.color),
        };
        return this.updateLabel(label);
    }
    toLabel(label) {
        const color = label.color;
        return {
            id: label.id,
            name: label.name,
            color: color,
            colorHex: labels_dto_1.Label.toHex(color),
            type: label.type,
            isActive: label.isActive,
        };
    }
    async updateLabel(label) {
        const request = new gows_1.messages.UpsertLabelRequest({
            session: this.session,
            label: new gows_1.messages.Label({
                id: label.id,
                name: label.name,
                color: label.color,
                type: label.type,
                isActive: label.isActive,
            }),
        });
        await (0, util_1.promisify)(this.client.UpsertLabel)(request);
        return label;
    }
    async deleteLabel(label) {
        const request = new gows_1.messages.DeleteLabelRequest({
            session: this.session,
            label: new gows_1.messages.Label({
                id: label.id,
                name: label.name,
                color: label.color,
            }),
        });
        await (0, util_1.promisify)(this.client.DeleteLabel)(request);
    }
    async getChatsByLabelId(labelId) {
        const request = new gows_1.messages.EntityByIdRequest({
            session: this.session,
            id: labelId,
        });
        const response = await (0, util_1.promisify)(this.client.GetChatsByLabelId)(request);
        const ids = (0, helpers_1.parseJsonList)(response);
        return ids.map((jid) => {
            return {
                id: (0, jids_1.toCusFormat)(jid),
            };
        });
    }
    async getChatLabels(chatId) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'getChatLabels');
        const request = new gows_1.messages.EntityByIdRequest({
            session: this.session,
            id: jid,
        });
        const response = await (0, util_1.promisify)(this.client.GetLabelsByJid)(request);
        const labels = (0, helpers_1.parseJsonList)(response);
        return labels.map(this.toLabel);
    }
    async chatsUnreadChat(chatId) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'chatsUnreadChat');
        const request = new gows_1.messages.ChatUnreadRequest({
            session: this.session,
            jid: jid,
            read: false,
        });
        await (0, util_1.promisify)(this.client.MarkChatUnread)(request);
        return { success: true };
    }
    async putLabelsToChat(chatId, labels) {
        const jid = await this.hooks.wid.chat.promise(chatId, 'putLabelsToChat');
        const labelsIds = labels.map((label) => label.id);
        const currentLabels = await this.getChatLabels(jid);
        const currentLabelsIds = currentLabels.map((label) => label.id);
        const addLabelsIds = lodash.difference(labelsIds, currentLabelsIds);
        const removeLabelsIds = lodash.difference(currentLabelsIds, labelsIds);
        for (const labelId of addLabelsIds) {
            const request = new gows_1.messages.ChatLabelRequest({
                session: this.session,
                labelId: labelId,
                chatId: jid,
            });
            await (0, util_1.promisify)(this.client.AddChatLabel)(request);
        }
        for (const labelId of removeLabelsIds) {
            const request = new gows_1.messages.ChatLabelRequest({
                session: this.session,
                labelId: labelId,
                chatId: jid,
            });
            await (0, util_1.promisify)(this.client.RemoveChatLabel)(request);
        }
    }
    shouldProcessIncomingMessage(message) {
        var _a;
        if (!message)
            return;
        if (!message.Message)
            return;
        const content = esm_1.default.b.normalizeMessageContent(message.Message);
        if (content.reactionMessage)
            return;
        if (content.pollUpdateMessage)
            return;
        if (content.encEventResponseMessage)
            return;
        if (content.protocolMessage)
            return;
        const contentType = esm_1.default.b.getContentType(content);
        if (contentType == 'deviceSentMessage') {
            return;
        }
        const hasSomeContent = !!contentType;
        if (!hasSomeContent) {
            if ((_a = message === null || message === void 0 ? void 0 : message.Message) === null || _a === void 0 ? void 0 : _a.senderKeyDistributionMessage)
                return;
        }
        return true;
    }
    async processIncomingMessage(message, options) {
        var _a;
        if (!this.shouldProcessIncomingMessage(message)) {
            return null;
        }
        const wamessage = this.toWAMessage(message);
        const media = await this.downloadMediaSafe(message, options);
        wamessage.media = media;
        if ((_a = wamessage.replyTo) === null || _a === void 0 ? void 0 : _a.hasMedia) {
            const msg = {
                Message: wamessage.replyTo._data,
                Info: {
                    Chat: message.Info.Chat,
                    ID: wamessage.replyTo.id || '',
                },
            };
            wamessage.replyTo.media = await this.downloadMediaSafe(msg, options);
        }
        return wamessage;
    }
    async downloadMediaSafe(message, options) {
        try {
            let processor = new GOWSEngineMediaProcessor(this);
            processor = new LottieMediaProcessorWrapper_1.LottieMediaProcessorWrapper(processor, this.logger);
            const media = await this.mediaManager.processMedia(processor, message, options);
            return media;
        }
        catch (e) {
            this.logger.error('Failed when tried to download media for a message');
            this.logger.error(e, e.stack);
            return null;
        }
    }
    toWAMessage(message) {
        var _a;
        const fromToParticipant = getFromToParticipant(message);
        const id = buildMessageId(message);
        const body = (0, session_noweb_core_1.extractBody)(message.Message);
        const replyTo = this.extractReplyTo(message.Message);
        let ack = (0, helpers_1.statusToAck)(message.Status);
        if (ack === enums_dto_1.WAMessageAck.ERROR) {
            ack = null;
        }
        const mediaContent = (0, utils_1.extractMediaContent)(message.Message);
        const source = this.getSourceDeviceByMsg(message);
        let waproto = null;
        try {
            waproto = (0, waproto_1.GoToJSWAProto)(message.Message);
        }
        catch (e) {
            this.logger.error('Failed to resolve proto message from GOWS to JS format');
            this.logger.error(e, e.stack);
        }
        return {
            id: id,
            timestamp: parseTimestampToSeconds(message.Info.Timestamp),
            from: (0, jids_1.toCusFormat)(fromToParticipant.from),
            fromMe: message.Info.IsFromMe,
            source: source,
            body: body,
            to: (0, jids_1.toCusFormat)(fromToParticipant.to),
            participant: (0, jids_1.toCusFormat)(fromToParticipant.participant),
            hasMedia: Boolean(mediaContent),
            media: null,
            mediaUrl: (_a = message.media) === null || _a === void 0 ? void 0 : _a.url,
            ack: ack,
            location: (0, locaiton_1.extractWALocation)(waproto),
            vCards: (0, vcards_1.extractVCards)(waproto),
            ackName: enums_dto_1.WAMessageAck[ack] || enums_dto_1.ACK_UNKNOWN,
            replyTo: replyTo,
            _data: message,
        };
    }
    toPollVotePayload(event) {
        var _a;
        const creationKey = (_a = event.Message) === null || _a === void 0 ? void 0 : _a.pollUpdateMessage.pollCreationMessageKey;
        const pollKey = {
            remoteJid: creationKey.remoteJID,
            fromMe: creationKey.fromMe,
            id: creationKey.ID,
            participant: creationKey.participant,
        };
        const voteKey = {
            id: event.Info.ID,
            remoteJid: event.Info.Chat,
            participant: event.IsGroup ? event.Info.Sender : null,
            fromMe: event.IsFromMe,
        };
        const key = fixPollCreationKey(voteKey, pollKey, this.me);
        const fromToParticipant = getFromToParticipant(event);
        const pollCreationKey = (0, session_noweb_core_1.getDestination)(key);
        return {
            poll: pollCreationKey,
            vote: {
                id: buildMessageId(event),
                from: (0, jids_1.toCusFormat)(fromToParticipant.from),
                fromMe: event.Info.IsFromMe,
                to: (0, jids_1.toCusFormat)(fromToParticipant.to),
                participant: (0, jids_1.toCusFormat)(fromToParticipant.participant),
                selectedOptions: event.Votes,
                timestamp: event.Message.pollUpdateMessage.senderTimestampMS,
            },
            _data: event,
        };
    }
    getCallId(call) {
        var _a, _b;
        return (call === null || call === void 0 ? void 0 : call.CallID) || ((_b = (_a = call === null || call === void 0 ? void 0 : call.Data) === null || _a === void 0 ? void 0 : _a.Attrs) === null || _b === void 0 ? void 0 : _b['call-id']) || null;
    }
    shouldProcessCallEvent(call) {
        if (!call) {
            return false;
        }
        if (call.GroupJID && this.jids.include(call.GroupJID)) {
            return true;
        }
        return this.jids.include(call.From);
    }
    toCallData(call) {
        const date = (call === null || call === void 0 ? void 0 : call.Timestamp) ? new Date(call.Timestamp) : new Date();
        const timestamp = date.getTime() / 1000;
        const isVideo = this.isVideoCall(call);
        const isGroup = this.isGroupCall(call);
        const from = (call === null || call === void 0 ? void 0 : call.From) || (call === null || call === void 0 ? void 0 : call.GroupJID);
        return {
            id: this.getCallId(call),
            from: from ? (0, jids_1.toCusFormat)(from) : undefined,
            timestamp: timestamp,
            isVideo: Boolean(isVideo),
            isGroup: isGroup,
            _data: call,
        };
    }
    isVideoCall(call) {
        var _a, _b, _c, _d, _e;
        if (!call)
            return false;
        if ((call === null || call === void 0 ? void 0 : call.Media) === 'video')
            return true;
        const attrsMedia = ((_b = (_a = call === null || call === void 0 ? void 0 : call.Data) === null || _a === void 0 ? void 0 : _a.Attrs) === null || _b === void 0 ? void 0 : _b.media) || ((_d = (_c = call === null || call === void 0 ? void 0 : call.Data) === null || _c === void 0 ? void 0 : _c.Attrs) === null || _d === void 0 ? void 0 : _d.type);
        if (attrsMedia === 'video')
            return true;
        const content = (_e = call === null || call === void 0 ? void 0 : call.Data) === null || _e === void 0 ? void 0 : _e.Content;
        if (Array.isArray(content)) {
            const hasVideoTag = content.some((item) => (item === null || item === void 0 ? void 0 : item.Tag) === 'video');
            if (hasVideoTag) {
                return true;
            }
        }
        return false;
    }
    isGroupCall(call) {
        var _a;
        if (!call)
            return false;
        if (call === null || call === void 0 ? void 0 : call.GroupJID)
            return true;
        const attrs = (_a = call === null || call === void 0 ? void 0 : call.Data) === null || _a === void 0 ? void 0 : _a.Attrs;
        if (!attrs)
            return false;
        return attrs.type === 'group' || Boolean(attrs['group-jid']);
    }
    toEventResponsePayload(event) {
        var _a;
        const msg = this.toWAMessage(event);
        let response = null;
        if (event.EventResponse) {
            response = {
                response: (0, events_1.ParseEventResponseType)(event.EventResponse.response),
                timestampMs: event.EventResponse.timestampMS,
                extraGuestCount: event.EventResponse.extraGuestCount || 0,
            };
        }
        const message = event.Message || event.message;
        const eventCreationMessageKey = (_a = message === null || message === void 0 ? void 0 : message.encEventResponseMessage) === null || _a === void 0 ? void 0 : _a.eventCreationMessageKey;
        const key = {
            remoteJid: eventCreationMessageKey.remoteJID,
            fromMe: eventCreationMessageKey.fromMe,
            id: eventCreationMessageKey.ID,
            participant: eventCreationMessageKey.participant,
        };
        const eventCreationKey = (0, session_noweb_core_1.getDestination)(key);
        return Object.assign(Object.assign({}, msg), { eventCreationKey: eventCreationKey, eventResponse: response, _data: event });
    }
    getSourceDeviceByMsg(message) {
        if (!message.Info.IsFromMe) {
            return responses_dto_1.MessageSource.APP;
        }
        const myJid = this.me.jid;
        const myDeviceId = (0, session_abc_1.extractDeviceId)(myJid);
        const sentDeviceId = (0, session_abc_1.extractDeviceId)(message.Info.Sender);
        return sentDeviceId === myDeviceId ? responses_dto_1.MessageSource.API : responses_dto_1.MessageSource.APP;
    }
    extractReplyTo(message) {
        var _a;
        const msgType = esm_1.default.b.getContentType(message);
        const contextInfo = (_a = message[msgType]) === null || _a === void 0 ? void 0 : _a.contextInfo;
        if (!contextInfo) {
            return null;
        }
        const quotedMessage = contextInfo.quotedMessage;
        if (!quotedMessage) {
            return null;
        }
        const body = (0, session_noweb_core_1.extractBody)(quotedMessage);
        const mediaContent = (0, utils_1.extractMediaContent)(quotedMessage);
        return {
            id: contextInfo.stanzaID,
            participant: (0, jids_1.toCusFormat)(contextInfo.participant),
            body: body,
            hasMedia: Boolean(mediaContent),
            media: null,
            _data: quotedMessage,
        };
    }
    async getEngineInfo() {
        var _a, _b, _c;
        const clientState = (_a = this.client) === null || _a === void 0 ? void 0 : _a.getChannel().getConnectivityState(false);
        const streamState = (_c = (_b = this.stream$) === null || _b === void 0 ? void 0 : _b.client) === null || _c === void 0 ? void 0 : _c.getChannel().getConnectivityState(false);
        const grpc = {
            client: grpc_js_1.connectivityState[clientState] || 'NO_CLIENT',
            stream: grpc_js_1.connectivityState[streamState] || 'NO_STREAM',
        };
        if (!this.client) {
            return {
                grpc: grpc,
            };
        }
        let gows;
        try {
            const response = await (0, util_1.promisify)(this.client.GetSessionState)(this.session);
            const info = response.toObject();
            gows = Object.assign({}, info);
        }
        catch (err) {
            gows = { error: err };
        }
        return {
            grpc: grpc,
            gows: gows,
        };
    }
    receiptToMessageAck(receipt) {
        var _a;
        const fromToParticipant = getFromToParticipant(receipt);
        let ack;
        switch (receipt.Type) {
            case '':
                ack = enums_dto_1.WAMessageAck.DEVICE;
                break;
            case 'server-error':
                ack = enums_dto_1.WAMessageAck.ERROR;
                break;
            case 'inactive':
                ack = enums_dto_1.WAMessageAck.DEVICE;
                break;
            case 'active':
                ack = enums_dto_1.WAMessageAck.DEVICE;
                break;
            case 'read':
                ack = enums_dto_1.WAMessageAck.READ;
                break;
            case 'played':
                ack = enums_dto_1.WAMessageAck.PLAYED;
                break;
            default:
                return [];
        }
        const acks = [];
        for (const messageId of receipt.MessageIDs) {
            const msg = Object.assign(Object.assign({}, receipt), { ID: messageId, IsFromMe: !receipt.IsFromMe, Sender: receipt.MessageSender || ((_a = this.me) === null || _a === void 0 ? void 0 : _a.id) });
            const id = buildMessageId(msg);
            const body = {
                id: id,
                from: (0, jids_1.toCusFormat)(fromToParticipant.from),
                to: (0, jids_1.toCusFormat)(fromToParticipant.to),
                participant: (0, jids_1.toCusFormat)(fromToParticipant.participant),
                fromMe: msg.IsFromMe,
                ack: ack,
                ackName: enums_dto_1.WAMessageAck[ack] || enums_dto_1.ACK_UNKNOWN,
                _data: receipt,
            };
            acks.push(body);
        }
        return acks;
    }
    processMessageReaction(message) {
        if (!message)
            return null;
        if (!message.Message)
            return null;
        if (!message.Message.reactionMessage)
            return null;
        const id = buildMessageId(message);
        const fromToParticipant = getFromToParticipant(message);
        const reactionMessage = message.Message.reactionMessage;
        const messageId = this.buildMessageIdFromKey(reactionMessage.key);
        const source = this.getSourceDeviceByMsg(message);
        const reaction = {
            id: id,
            timestamp: parseTimestampToSeconds(message.Info.Timestamp),
            from: (0, jids_1.toCusFormat)(fromToParticipant.from),
            fromMe: message.Info.IsFromMe,
            source: source,
            to: (0, jids_1.toCusFormat)(fromToParticipant.to),
            participant: (0, jids_1.toCusFormat)(fromToParticipant.participant),
            reaction: {
                text: reactionMessage.text,
                messageId: messageId,
            },
        };
        return reaction;
    }
    buildMessageIdFromKey(key) {
        const sender = key.fromMe ? this.me.id : key.participant || key.remoteJID;
        const info = {
            Chat: key.remoteJID,
            Sender: sender,
            ID: key.ID,
            IsFromMe: key.fromMe,
            IsGroup: (0, jids_1.isJidGroup)(key.remoteJID),
        };
        return buildMessageId(info);
    }
}
exports.WhatsappSessionGoWSCore = WhatsappSessionGoWSCore;
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "fetchContactProfilePicture", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setProfileName", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setProfileStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setProfilePicture", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "deleteProfilePicture", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "rejectCall", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageTextRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendText", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, chatting_dto_1.EditMessageRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "editMessage", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageContactVcardRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendContactVCard", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessagePollRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendPoll", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessagePollVoteRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendPollVote", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_list_dto_1.SendListRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendList", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "deleteMessage", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [status_dto_1.TextStatus]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendTextStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [status_dto_1.DeleteStatusRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "deleteStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.CheckNumberStatusQuery]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "checkNumberStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageLocationRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendLocation", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageForwardRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "forwardMessage", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageImageRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendImage", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageFileRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendFile", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageVoiceRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendVoice", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageVideoRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendVideo", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageStickerRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendSticker", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageLinkCustomPreviewRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendLinkCustomPreview", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageButtonReply]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendButtonsReply", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [status_dto_1.ImageStatus]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendImageStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [status_dto_1.VoiceStatus]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendVoiceStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [status_dto_1.VideoStatus]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendVideoStatus", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageReplyRequest]),
    __metadata("design:returntype", void 0)
], WhatsappSessionGoWSCore.prototype, "reply", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.SendSeenRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendSeen", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.ChatRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "startTyping", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.ChatRequest]),
    __metadata("design:returntype", void 0)
], WhatsappSessionGoWSCore.prototype, "stopTyping", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [groups_dto_1.CreateGroupRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "createGroup", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "joinInfoGroup", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "joinGroup", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "refreshGroups", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setInfoAdminsOnly", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setMessagesAdminsOnly", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setMemberAddMode", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setMemberShareHistoryMode", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setGroupMemberTag", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setMembershipApprovalMode", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "getGroupJoinRequests", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, groups_dto_1.ParticipantsRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "approveGroupJoinRequests", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, groups_dto_1.ParticipantsRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "rejectGroupJoinRequests", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "leaveGroup", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setDescription", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setSubject", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setGroupPicture", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "deleteGroupPicture", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "getInviteCode", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "revokeInviteCode", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, groups_dto_1.ParticipantsRequest]),
    __metadata("design:returntype", void 0)
], WhatsappSessionGoWSCore.prototype, "addParticipants", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, groups_dto_1.ParticipantsRequest]),
    __metadata("design:returntype", void 0)
], WhatsappSessionGoWSCore.prototype, "removeParticipants", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, groups_dto_1.ParticipantsRequest]),
    __metadata("design:returntype", void 0)
], WhatsappSessionGoWSCore.prototype, "promoteParticipantsToAdmin", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, groups_dto_1.ParticipantsRequest]),
    __metadata("design:returntype", void 0)
], WhatsappSessionGoWSCore.prototype, "demoteParticipantsToUser", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [chatting_dto_1.MessageReactionRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "setReaction", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [events_dto_1.EventMessageRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "sendEvent", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "cancelEvent", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "subscribePresence", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [channels_dto_1.ChannelSearchByView]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "searchChannelsByView", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [channels_dto_1.ChannelSearchByText]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "searchChannelsByText", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, channels_dto_1.PreviewChannelMessages]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "previewChannelMessages", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [channels_dto_1.ListChannelsQuery]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsList", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [channels_dto_1.CreateChannelRequest]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsCreateChannel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsGetChannel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsGetChannelByInviteCode", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsFollowChannel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsUnfollowChannel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsMuteChannel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "channelsUnmuteChannel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, contacts_dto_1.ContactUpdateBody]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "upsertContact", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "fetchMessageCapping", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "fetchReachoutTimelock", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, chats_dto_1.ReadChatMessagesQuery]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "readChatMessages", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [labels_dto_1.LabelDTO]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "createLabel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [labels_dto_1.Label]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "updateLabel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [labels_dto_1.Label]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "deleteLabel", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "chatsUnreadChat", null);
__decorate([
    (0, session_hooks_activity_1.Activity)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], WhatsappSessionGoWSCore.prototype, "putLabelsToChat", null);
const NON_RETRIABLE_DOWNLOAD_MEDIA_CODES = new Set([
    grpc.status.FAILED_PRECONDITION,
    grpc.status.NOT_FOUND,
    grpc.status.INVALID_ARGUMENT,
    grpc.status.PERMISSION_DENIED,
    grpc.status.UNIMPLEMENTED,
]);
function isPlaceholderWhatsAppMediaUrl(url) {
    if (typeof url !== 'string' || url.length === 0) {
        return false;
    }
    try {
        const parsed = new URL(url.trim());
        if (parsed.hostname !== 'a.whatsapp.net') {
            return false;
        }
        const path = parsed.pathname.replace(/\/+$/, '');
        return path === '';
    }
    catch (_a) {
        return false;
    }
}
function normalizeGowsStickerUrlForDownload(message) {
    var _a;
    const sticker = (_a = message === null || message === void 0 ? void 0 : message.Message) === null || _a === void 0 ? void 0 : _a.stickerMessage;
    if (!sticker) {
        return message;
    }
    if (isPlaceholderWhatsAppMediaUrl(sticker.URL)) {
        delete sticker.URL;
    }
    if (isPlaceholderWhatsAppMediaUrl(sticker.url)) {
        delete sticker.url;
    }
    if (sticker.URL && !sticker.url) {
        sticker.url = sticker.URL;
    }
    return message;
}
class GOWSEngineMediaProcessor {
    constructor(session) {
        this.session = session;
    }
    hasMedia(message) {
        return Boolean((0, utils_1.extractMediaContent)(message.Message));
    }
    getChatId(message) {
        return (0, jids_1.toCusFormat)(message.Info.Chat);
    }
    getMessageId(message) {
        return message.Info.ID;
    }
    getMimetype(message) {
        const content = (0, utils_1.extractMediaContent)(message.Message);
        return content.mimetype;
    }
    async getMediaContent(message) {
        const buffer = await this.getMediaBuffer(message);
        if (!buffer) {
            return null;
        }
        return { buffer: buffer };
    }
    async getMediaBuffer(message) {
        const mediaDownloadTimeoutMs = 600000;
        message = normalizeGowsStickerUrlForDownload(message);
        const data = JSON.stringify(message.Message);
        const tmpdir = new tmpdir_1.TmpDir(this.session.logger, `waha-media-${this.session.name}-`);
        return await tmpdir.use(async (dir) => {
            var _a;
            const file = path.join(dir, 'content.tmp');
            const request = new gows_1.messages.DownloadMediaRequest({
                session: this.session.session,
                message: data,
                jid: message.Info.Chat,
                messageId: message.Info.ID,
                contentPath: file,
            });
            const opts = {
                deadline: new Date(Date.now() + mediaDownloadTimeoutMs),
            };
            const call = (0, util_1.promisify)(this.session.client.DownloadMedia.bind(this.session.client));
            try {
                const response = await call(request, opts);
                const obj = response.toObject();
                if (!obj.contentPath) {
                    return Buffer.from(obj.content);
                }
                else {
                    return await fsp.readFile(obj.contentPath);
                }
            }
            catch (err) {
                if ((err === null || err === void 0 ? void 0 : err.code) === grpc.status.DEADLINE_EXCEEDED) {
                    err.message = `DownloadMedia timed out after ${mediaDownloadTimeoutMs}ms for message '${(_a = message === null || message === void 0 ? void 0 : message.Info) === null || _a === void 0 ? void 0 : _a.ID}'`;
                }
                else if (NON_RETRIABLE_DOWNLOAD_MEDIA_CODES.has(err === null || err === void 0 ? void 0 : err.code)) {
                    err.nonRetriable = true;
                }
                throw err;
            }
        });
    }
    getFilename(message) {
        const content = (0, utils_1.extractMediaContent)(message.Message);
        return content === null || content === void 0 ? void 0 : content.fileName;
    }
}
exports.GOWSEngineMediaProcessor = GOWSEngineMediaProcessor;
function toGroupParticipantTag(label) {
    return {
        id: (0, jids_1.toCusFormat)(label.memberJid),
        tag: label.label,
        timestamp: parseTimestampToSeconds(label.timestamp),
    };
}
function isMine(message) {
    return !!message.Info.IsFromMe;
}
function getFromToParticipant(message) {
    const info = message.Info || message;
    return {
        from: info.Chat,
        to: info.IsGroup ? info.Sender : null,
        participant: info.IsGroup ? info.Sender : null,
        fromMe: info.IsFromMe,
    };
}
function buildMessageId(message) {
    const info = message.Info || message;
    const chatId = (0, jids_1.toCusFormat)(info.Chat);
    const participant = (0, jids_1.toCusFormat)(info.Sender);
    if (info.IsGroup) {
        return `${info.IsFromMe}_${chatId}_${info.ID}_${participant}`;
    }
    return `${info.IsFromMe}_${chatId}_${info.ID}`;
}
function parseTimestamp(timestamp) {
    if (timestamp.startsWith('0001')) {
        return null;
    }
    return new Date(timestamp).getTime();
}
function parseTimestampToSeconds(timestamp) {
    const ms = parseTimestamp(timestamp);
    if (!ms) {
        return ms;
    }
    return Math.floor(ms / 1000);
}
function getMessageIdFromSerialized(serialized) {
    if (!serialized) {
        return null;
    }
    const key = (0, ids_1.parseMessageIdSerialized)(serialized, true);
    return key.id;
}
function fixPollCreationKey(vote, poll, me) {
    if (vote === null || vote === void 0 ? void 0 : vote.fromMe) {
        return poll;
    }
    if (!me) {
        return poll;
    }
    if (!poll) {
        return poll;
    }
    if ((0, jids_1.toCusFormat)(poll.remoteJid) == (0, jids_1.toCusFormat)(me.id) ||
        (0, jids_1.toCusFormat)(poll.remoteJid) == (0, jids_1.toCusFormat)(me.lid)) {
        return {
            id: poll.id,
            remoteJid: vote.remoteJid,
            fromMe: true,
            participant: undefined,
        };
    }
    if ((0, jids_1.toCusFormat)(poll.participant) == (0, jids_1.toCusFormat)(me.id) ||
        (0, jids_1.toCusFormat)(poll.participant) == (0, jids_1.toCusFormat)(me.lid)) {
        return {
            id: poll.id,
            remoteJid: vote.remoteJid,
            fromMe: true,
            participant: me.id,
        };
    }
    return poll;
}
//# sourceMappingURL=session.gows.core.js.map