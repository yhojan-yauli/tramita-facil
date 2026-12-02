"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhatsappSession = void 0;
exports.ensureSuffix = ensureSuffix;
exports.getGroupInviteLink = getGroupInviteLink;
exports.parseGroupInviteLink = parseGroupInviteLink;
exports.getChannelInviteLink = getChannelInviteLink;
exports.parseChannelInviteLink = parseChannelInviteLink;
exports.getPublicUrlFromDirectPath = getPublicUrlFromDirectPath;
exports.extractDeviceId = extractDeviceId;
const MessageCappingTracker_1 = require("./MessageCappingTracker");
const ReachoutTimelockTracker_1 = require("./ReachoutTimelockTracker");
const session_browser_1 = require("./session.browser");
const session_plugin_registry_1 = require("./session.plugin.registry");
const ffmpeg_1 = require("../utils/ffmpeg");
const convertors_1 = require("../utils/convertors");
const jids_1 = require("../utils/jids");
const DefaultMap_1 = require("../../utils/DefaultMap");
const ids_1 = require("../../utils/ids");
const complete_1 = require("../../utils/reactive/complete");
const SwitchObservable_1 = require("../../utils/reactive/SwitchObservable");
const axios_1 = require("axios");
const axios_retry_1 = require("axios-retry");
const lodash = require("lodash");
const NodeCache = require("node-cache");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
const enums_dto_1 = require("../../structures/enums.dto");
const groups_dto_1 = require("../../structures/groups.dto");
const sessions_dto_1 = require("../../structures/sessions.dto");
const exceptions_1 = require("../exceptions");
const fetch_1 = require("../../utils/fetch");
const session_hooks_1 = require("./session.hooks");
const qrcode = require('qrcode-terminal');
(0, axios_retry_1.default)(axios_1.default, { retries: 3 });
function ensureSuffix(phone) {
    const suffix = '@c.us';
    if (phone.includes('@')) {
        return phone;
    }
    return phone + suffix;
}
class WhatsappSession {
    constructor({ name, printQR, loggerBuilder, sessionStore, proxyConfig, mediaManager, sessionConfig, engineConfig, ignore, media, }) {
        this.unpairing = false;
        this._statusData = null;
        this._presence = null;
        this.profilePictures = new NodeCache({
            stdTTL: 24 * 60 * 60,
        });
        this._status = enums_dto_1.WAHASessionStatus.STOPPED;
        this.status$ = new rxjs_1.Subject();
        this.name = name;
        this.proxyConfig = proxyConfig;
        this.loggerBuilder = loggerBuilder;
        this.logger = loggerBuilder.child({ name: 'WhatsappSession' });
        this.hooks = new session_hooks_1.SessionHooks();
        this.plugins = new session_plugin_registry_1.PluginRegistry(this);
        this.mediaConverter = new ffmpeg_1.Ffmpeg(this.name, this.logger);
        this.reachoutTimelock = new ReachoutTimelockTracker_1.ReachoutTimelockTracker(this.logger);
        this.reachoutTimelock.changes$.subscribe((timelock) => {
            if (this.status === enums_dto_1.WAHASessionStatus.WORKING) {
                this.setStatus(enums_dto_1.WAHASessionStatus.WORKING, {
                    reachoutTimelock: timelock,
                });
            }
        });
        this.messageCapping = new MessageCappingTracker_1.MessageCappingTracker(this.logger);
        this.messageCapping.changes$.subscribe((capping) => {
            if (this.status === enums_dto_1.WAHASessionStatus.WORKING) {
                this.setStatus(enums_dto_1.WAHASessionStatus.WORKING, {
                    messageCapping: capping,
                });
            }
        });
        this.events2 = new DefaultMap_1.DefaultMap((key) => new SwitchObservable_1.SwitchObservable((obs$) => {
            return obs$.pipe((0, rxjs_1.catchError)((err) => {
                this.logger.error(`Caught error, dropping value from, event: '${key}'`);
                this.logger.error(err, err.stack);
                throw err;
            }), (0, rxjs_1.filter)(Boolean), (0, operators_1.map)((data) => {
                data._eventId = (0, ids_1.generatePrefixedId)('evt');
                data._timestampMs = Date.now();
                return data;
            }), (0, rxjs_1.retry)(), (0, rxjs_1.share)());
        }));
        this.events2.get(enums_dto_1.WAHAEvents.SESSION_STATUS).switch(this.status$
            .pipe((0, rxjs_1.switchMap)((update) => {
            const me = this.getSessionMeInfo();
            const hasMe = !!(me === null || me === void 0 ? void 0 : me.pushName) && !!(me === null || me === void 0 ? void 0 : me.id);
            if (update.status === enums_dto_1.WAHASessionStatus.WORKING && !hasMe) {
                return (0, rxjs_1.of)(update).pipe((0, rxjs_1.delay)(2000));
            }
            return (0, rxjs_1.of)(update);
        }), (0, operators_1.distinctUntilChanged)((prev, curr) => prev.status === curr.status &&
            curr.status === enums_dto_1.WAHASessionStatus.WORKING &&
            lodash.isEqual(prev.data, curr.data)), (0, rxjs_1.timestamp)(), (0, operators_1.map)(({ value, timestamp }) => ({
            status: value.status,
            timestamp: timestamp,
            data: value.data,
        })), (0, rxjs_1.scan)((points, point) => {
            const next = [...points, point];
            return next.length > 3 ? next.slice(-3) : next;
        }, []), (0, operators_1.map)((points) => {
            var _a;
            const current = points.at(-1);
            return {
                name: this.name,
                status: current === null || current === void 0 ? void 0 : current.status,
                statuses: points.map((point) => ({
                    status: point.status,
                    timestamp: point.timestamp,
                })),
                data: (_a = current === null || current === void 0 ? void 0 : current.data) !== null && _a !== void 0 ? _a : null,
            };
        })));
        this.sessionStore = sessionStore;
        this.mediaManager = mediaManager;
        this.sessionConfig = sessionConfig;
        this.engineConfig = engineConfig;
        this.shouldPrintQR = printQR;
        this.logger.info({ ignore: ignore }, 'The session ignores the following chat ids');
        this.jids = new jids_1.JidFilter(ignore);
        this.media = media;
        const mimetypes = this.media.events.mimetypes;
        if (mimetypes && mimetypes.length > 0) {
            const str = mimetypes.join(',');
            const msg = `Only '${str}' mimetypes will be downloaded for the session`;
            this.logger.info(msg);
        }
    }
    getEventObservable(event) {
        return this.events2.get(event);
    }
    setStatus(status, data = null) {
        var _a, _b;
        if (this.unpairing && status !== enums_dto_1.WAHASessionStatus.STOPPED) {
            return;
        }
        if (status === enums_dto_1.WAHASessionStatus.WORKING && data == null) {
            const carry = {};
            if ((_a = this.reachoutTimelock.value) === null || _a === void 0 ? void 0 : _a.isActive) {
                carry.reachoutTimelock = this.reachoutTimelock.value;
            }
            const capping = this.messageCapping.value;
            if (capping && capping.cappingStatus !== sessions_dto_1.MessageCappingStatus.NONE) {
                carry.messageCapping = capping;
            }
            if (Object.keys(carry).length > 0) {
                data = carry;
            }
        }
        if (status === enums_dto_1.WAHASessionStatus.STOPPED ||
            status === enums_dto_1.WAHASessionStatus.FAILED) {
            (_b = this.reachoutTimelock) === null || _b === void 0 ? void 0 : _b.stop();
        }
        this._status = status;
        this._statusData = data;
        this.status$.next({ status: status, data: data });
    }
    set status(value) {
        this.setStatus(value);
    }
    get status() {
        return this._status;
    }
    get statusData() {
        return this._statusData;
    }
    set presence(value) {
        switch (value) {
            case null:
                this._presence = null;
                break;
            case enums_dto_1.WAHAPresenceStatus.ONLINE:
                this._presence = enums_dto_1.WAHAPresenceStatus.ONLINE;
                break;
            case enums_dto_1.WAHAPresenceStatus.OFFLINE:
                this._presence = enums_dto_1.WAHAPresenceStatus.OFFLINE;
                break;
            default:
                return;
        }
    }
    get presence() {
        return this._presence;
    }
    getBrowserExecutablePath() {
        return (0, session_browser_1.getBrowserExecutablePath)();
    }
    getBrowserArgsForPuppeteer() {
        return [
            '--disable-accelerated-2d-canvas',
            '--disable-application-cache',
            '--disable-client-side-phishing-detection',
            '--disable-component-update',
            '--disable-default-apps',
            '--disable-dev-shm-usage',
            '--disable-extensions',
            '--disable-metrics',
            '--disable-gpu',
            '--disable-offer-store-unmasked-wallet-cards',
            '--disable-offline-load-stale-cache',
            '--disable-popup-blocking',
            '--disable-setuid-sandbox',
            '--disable-site-isolation-trials',
            '--disable-speech-api',
            '--disable-sync',
            '--disable-translate',
            '--disable-web-security',
            '--hide-scrollbars',
            '--ignore-certificate-errors',
            '--ignore-ssl-errors',
            '--metrics-recording-only',
            '--mute-audio',
            '--no-default-browser-check',
            '--no-first-run',
            '--no-pings',
            '--no-sandbox',
            '--no-zygote',
            '--password-store=basic',
            '--renderer-process-limit=2',
            '--safebrowsing-disable-auto-update',
            '--use-mock-keychain',
            '--window-size=1280,720',
            '--disable-blink-features=AutomationControlled',
            '--disk-cache-size=1073741824',
        ];
    }
    isDebugEnabled() {
        return this.logger.isLevelEnabled('debug');
    }
    stopEvents() {
        (0, complete_1.complete)(this.events2);
    }
    async unpair() {
        return;
    }
    browserTrace(query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    fetchMessageCapping() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    fetchReachoutTimelock() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getQR() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    requestCode(phoneNumber, method, params) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getPasskeyChallenge() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async sendPasskeyResponse(responseJson) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async confirmPasskey() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getPasskeyConfirmation() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getSessionMeInfo() {
        return null;
    }
    getSessionInfo() {
        const info = {};
        return this.hooks.session.info.promise(info);
    }
    setProfileName(name) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setProfileStatus(status) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async updateProfilePicture(file) {
        if (file) {
            await this.setProfilePicture(file);
        }
        else {
            await this.deleteProfilePicture();
        }
        setTimeout(() => {
            this.logger.debug('Refreshing my profile picture after update...');
            this.refreshMyProfilePicture()
                .then(() => {
                this.logger.debug('Refreshed my profile picture after update');
            })
                .catch((err) => {
                this.logger.error('Error refreshing my profile picture after update');
                this.logger.error(err, err.stack);
            });
        }, 3000);
        return true;
    }
    async refreshMyProfilePicture() {
        const me = this.getSessionMeInfo();
        await this.getContactProfilePicture(me.id, true);
    }
    setProfilePicture(file) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    deleteProfilePicture() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    generateNewMessageId() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendContactVCard(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendPoll(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendPollVote(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendLinkPreview(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendLinkCustomPreview(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendVideo(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendSticker(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendButtons(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendList(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendButtonsReply(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setStar(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendEvent(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    cancelEvent(eventId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    rejectCall(from, id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getChats(pagination) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getChatsOverview(pagination, filter) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    deleteChat(chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getChatMessages(chatId, query, filter) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async readChatMessagesWSImpl(chatId, request) {
        const { query, filter } = (0, convertors_1.MessagesForRead)(chatId, request);
        const messages = await this.getChatMessages(chatId, query, filter);
        this.logger.debug(`Found ${messages.length} messages to read`);
        if (messages.length === 0) {
            return { ids: [] };
        }
        const ids = messages.map((m) => m.id);
        const seen = {
            chatId: chatId,
            messageIds: ids,
            session: '',
        };
        await this.sendSeen(seen);
        return { ids: ids };
    }
    getChatMessage(chatId, messageId, query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    pinMessage(chatId, messageId, duration) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    unpinMessage(chatId, messageId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    deleteMessage(chatId, messageId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    editMessage(chatId, messageId, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    clearMessages(chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    chatsArchiveChat(chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    chatsUnarchiveChat(chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    chatsUnreadChat(chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async getLabel(labelId) {
        const labels = await this.getLabels();
        return lodash.find(labels, { id: labelId });
    }
    getLabels() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async createLabel(label) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async updateLabel(label) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async deleteLabel(label) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getChatsByLabelId(labelId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getChatLabels(chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    putLabelsToChat(chatId, labels) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    upsertContact(chatId, body) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getContact(query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getContacts(pagination) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getContactAbout(query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async getAllLids(pagination) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async getLidsCount() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async findPNByLid(lid) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async findLIDByPhoneNumber(phoneNumber) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async getContactProfilePicture(id, refresh) {
        const has = this.profilePictures.has(id);
        if (!has || refresh) {
            await this.refreshProfilePicture(id);
        }
        return this.profilePictures.get(id) || null;
    }
    async refreshProfilePicture(id) {
        this.logger.debug(`Refreshing profile picture for id "${id}"...`);
        if ((0, jids_1.isNullJid)(id)) {
            return null;
        }
        else if ((0, jids_1.isJidBroadcast)(id)) {
            return null;
        }
        let fn;
        if ((0, jids_1.isJidNewsletter)(id)) {
            fn = this.channelsGetChannel(id).then((channel) => channel.picture || channel.preview);
        }
        else {
            fn = this.fetchContactProfilePicture(id);
        }
        this.profilePictures.del(id);
        const url = await fn.catch((err) => {
            this.logger.warn('Error fetching profile picture');
            this.logger.warn(err, err.stack);
            return null;
        });
        this.profilePictures.set(id, url);
        return url;
    }
    blockContact(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    unblockContact(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    createGroup(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    joinGroup(code) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    joinInfoGroup(code) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getGroups(pagination) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    filterGroupsFields(data, fields) {
        var _a;
        const groups = Array.isArray(data) ? data : Object.values(data);
        if ((_a = fields.exclude) === null || _a === void 0 ? void 0 : _a.includes(groups_dto_1.GroupField.PARTICIPANTS)) {
            groups.forEach((group) => this.removeGroupsFieldParticipant(group));
        }
        return data;
    }
    removeGroupsFieldParticipant(group) {
        return;
    }
    refreshGroups() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getGroup(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getGroupParticipants(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getGroupParticipantTags(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async getGroupParticipantTag(id, participantId) {
        participantId = (0, jids_1.toCusFormat)(participantId);
        const tags = await this.getGroupParticipantTags(id);
        const found = tags.find((tag) => tag.id === participantId);
        if (found) {
            return found;
        }
        return {
            id: participantId,
            tag: null,
            timestamp: null,
        };
    }
    getMyGroupParticipantTag(id) {
        const me = this.getSessionMeInfo();
        if (!me) {
            throw new Error('Session is not connected, my id is unknown');
        }
        return this.getGroupParticipantTag(id, this.getMyParticipantId(me));
    }
    getMyParticipantId(me) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setGroupMemberTag(id, tag) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getInfoAdminsOnly(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setInfoAdminsOnly(id, value) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getMessagesAdminsOnly(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setMessagesAdminsOnly(id, value) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getMemberAddMode(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setMemberAddMode(id, value) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getMemberShareHistoryMode(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setMemberShareHistoryMode(id, value) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getMembershipApprovalMode(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setMembershipApprovalMode(id, value) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getGroupJoinRequests(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    approveGroupJoinRequests(id, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    rejectGroupJoinRequests(id, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    deleteGroup(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    leaveGroup(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setDescription(id, description) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async updateGroupPicture(id, file) {
        if (file) {
            await this.setGroupPicture(id, file);
        }
        else {
            await this.deleteGroupPicture(id);
        }
        setTimeout(() => {
            this.logger.debug('Refreshing group profile picture after update...');
            this.refreshProfilePicture(id)
                .then(() => {
                this.logger.debug('Refreshed group profile picture after update');
            })
                .catch((err) => {
                this.logger.error('Error refreshing my profile picture after update');
                this.logger.error(err, err.stack);
            });
        }, 3000);
        return true;
    }
    setGroupPicture(id, file) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    deleteGroupPicture(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setSubject(id, description) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getInviteCode(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    revokeInviteCode(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getParticipants(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    addParticipants(id, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    removeParticipants(id, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    promoteParticipantsToAdmin(id, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    demoteParticipantsToUser(id, request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    setPresence(presence, chatId) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getPresences() {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    getPresence(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    subscribePresence(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    searchChannelsByView(query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    searchChannelsByText(query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async previewChannelMessages(inviteCode, query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsList(query) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsCreateChannel(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsGetChannel(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsGetChannelByInviteCode(inviteCode) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsDeleteChannel(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsFollowChannel(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsUnfollowChannel(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsMuteChannel(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    channelsUnmuteChannel(id) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendTextStatus(status) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    sendImageStatus(status) {
        throw new exceptions_1.AvailableInPlusVersion();
    }
    sendVoiceStatus(status) {
        throw new exceptions_1.AvailableInPlusVersion();
    }
    sendVideoStatus(status) {
        throw new exceptions_1.AvailableInPlusVersion();
    }
    deleteStatus(request) {
        throw new exceptions_1.NotImplementedByEngineError();
    }
    async getEngineInfo() {
        return {};
    }
    deserializeId(messageId) {
        const parts = messageId.split('_');
        return {
            fromMe: parts[0] === 'true',
            remote: parts[1],
            id: parts[2],
            _serialized: messageId,
        };
    }
    printQR(qr) {
        if (!this.shouldPrintQR) {
            return;
        }
        if (!qr.raw) {
            this.logger.error('QR.raw is not available, can not print it in the console');
            return;
        }
        this.logger.info("You can disable QR in console by setting 'WAHA_PRINT_QR=false' in your environment variables.");
        qrcode.generate(qr.raw, { small: true });
    }
    fetch(url) {
        return (0, fetch_1.fetchBuffer)(url);
    }
    async resolveMentionsAll(chatId) {
        const participants = await this.getGroupParticipants(chatId);
        let mentions = participants.map((p) => p.id);
        const me = this.getSessionMeInfo();
        return mentions.filter((id) => id !== me.id && id !== me.lid);
    }
}
exports.WhatsappSession = WhatsappSession;
function getGroupInviteLink(code) {
    if (code.startsWith('https://')) {
        return code;
    }
    return `https://chat.whatsapp.com/${code}`;
}
function parseGroupInviteLink(link) {
    return parseInviteCode(link);
}
function getChannelInviteLink(code) {
    return `https://whatsapp.com/channel/${code}`;
}
function parseChannelInviteLink(link) {
    return parseInviteCode(link);
}
function parseInviteCode(link) {
    const path = link.split(/[?#]/)[0];
    return path.split('/').pop();
}
function getPublicUrlFromDirectPath(directPath) {
    return `https://pps.whatsapp.net${directPath}`;
}
const deviceRegexp = /^.*:(\d+)@.*$/;
function extractDeviceId(jid) {
    if (!jid) {
        return null;
    }
    const match = jid.match(deviceRegexp);
    return match ? match[1] : null;
}
//# sourceMappingURL=session.abc.js.map