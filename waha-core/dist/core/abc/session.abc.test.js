"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const session_abc_1 = require("./session.abc");
const enums_dto_1 = require("../../structures/enums.dto");
const sessions_dto_1 = require("../../structures/sessions.dto");
const logger = {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
};
logger.child = () => logger;
const BaseSession = session_abc_1.WhatsappSession;
class TestSession extends BaseSession {
    getSessionMeInfo() {
        return { id: '123@c.us', pushName: 'Test' };
    }
    setStatusPublic(status) {
        this.setStatus(status);
    }
    updateReachoutTimelockPublic(timelock) {
        this.reachoutTimelock.update(timelock);
    }
}
function buildSession() {
    return new TestSession({
        name: 'test',
        printQR: false,
        loggerBuilder: { child: () => logger },
        sessionStore: null,
        mediaManager: null,
        sessionConfig: null,
        engineConfig: null,
        ignore: {},
        media: { api: {}, events: {} },
    });
}
const ACTIVE_TIMELOCK = {
    enforcementType: sessions_dto_1.ReachoutTimelockEnforcementType.RESTRICT_ALL_COMPANIONS,
    isActive: true,
    timeEnforcementEnds: Math.floor(Date.now() / 1000) + 3600,
};
describe('WhatsappSession reachout timelock', () => {
    let session;
    let statuses;
    beforeEach(() => {
        session = buildSession();
        statuses = [];
        session
            .getEventObservable(enums_dto_1.WAHAEvents.SESSION_STATUS)
            .subscribe((body) => statuses.push(body));
    });
    it('re-issues WORKING with data when a timelock arrives', () => {
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.updateReachoutTimelockPublic(ACTIVE_TIMELOCK);
        expect(statuses).toHaveLength(2);
        expect(statuses[1].status).toEqual(enums_dto_1.WAHASessionStatus.WORKING);
        expect(statuses[1].data).toEqual({ reachoutTimelock: ACTIVE_TIMELOCK });
    });
    it('keeps attaching the timelock on plain WORKING assignments', () => {
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.updateReachoutTimelockPublic(ACTIVE_TIMELOCK);
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.STARTING);
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        const last = statuses.at(-1);
        expect(last.status).toEqual(enums_dto_1.WAHASessionStatus.WORKING);
        expect(last.data).toEqual({ reachoutTimelock: ACTIVE_TIMELOCK });
    });
    it('collapses consecutive WORKING statuses with the same data', () => {
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.updateReachoutTimelockPublic(ACTIVE_TIMELOCK);
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        expect(statuses).toHaveLength(2);
    });
    it('ignores duplicate timelock updates', () => {
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.updateReachoutTimelockPublic(ACTIVE_TIMELOCK);
        session.updateReachoutTimelockPublic(Object.assign({}, ACTIVE_TIMELOCK));
        expect(statuses).toHaveLength(2);
    });
    it('ignores an inactive timelock when none has been seen', () => {
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.updateReachoutTimelockPublic({
            enforcementType: sessions_dto_1.ReachoutTimelockEnforcementType.DEFAULT,
            isActive: false,
            timeEnforcementEnds: null,
        });
        expect(statuses).toHaveLength(1);
        expect(statuses[0].data).toBeNull();
    });
    it('re-issues WORKING when the timelock is lifted by an event', () => {
        session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
        session.updateReachoutTimelockPublic(ACTIVE_TIMELOCK);
        const lifted = Object.assign(Object.assign({}, ACTIVE_TIMELOCK), { isActive: false });
        session.updateReachoutTimelockPublic(lifted);
        expect(statuses).toHaveLength(3);
        expect(statuses[2].data).toEqual({ reachoutTimelock: lifted });
    });
    it('marks the timelock inactive when the enforcement expires', () => {
        jest.useFakeTimers();
        try {
            const endsAt = Math.floor(Date.now() / 1000) + 600;
            session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
            session.updateReachoutTimelockPublic(Object.assign(Object.assign({}, ACTIVE_TIMELOCK), { timeEnforcementEnds: endsAt }));
            jest.advanceTimersByTime(601 * 1000);
            const last = statuses.at(-1);
            expect(last.data.reachoutTimelock.isActive).toBe(false);
        }
        finally {
            jest.useRealTimers();
        }
    });
    it('does not fire the expiry timer after the session stops', () => {
        jest.useFakeTimers();
        try {
            session.setStatusPublic(enums_dto_1.WAHASessionStatus.WORKING);
            session.updateReachoutTimelockPublic(Object.assign(Object.assign({}, ACTIVE_TIMELOCK), { timeEnforcementEnds: Math.floor(Date.now() / 1000) + 600 }));
            session.setStatusPublic(enums_dto_1.WAHASessionStatus.STOPPED);
            const count = statuses.length;
            jest.advanceTimersByTime(601 * 1000);
            expect(statuses).toHaveLength(count);
        }
        finally {
            jest.useRealTimers();
        }
    });
});
describe('parseGroupInviteLink', () => {
    it.each([
        ['AbCdEf123', 'AbCdEf123'],
        ['https://chat.whatsapp.com/AbCdEf123', 'AbCdEf123'],
        ['https://chat.whatsapp.com/AbCdEf123?s=sw&p=a&mlu=4&ilr=4', 'AbCdEf123'],
        ['https://chat.whatsapp.com/AbCdEf123#ref', 'AbCdEf123'],
        ['AbCdEf123?s=sw', 'AbCdEf123'],
    ])('%s => %s', (link, code) => {
        expect((0, session_abc_1.parseGroupInviteLink)(link)).toBe(code);
    });
});
describe('parseChannelInviteLink', () => {
    it.each([
        ['https://whatsapp.com/channel/AbCdEf123', 'AbCdEf123'],
        ['https://www.whatsapp.com/channel/AbCdEf123?utm=x', 'AbCdEf123'],
    ])('%s => %s', (link, code) => {
        expect((0, session_abc_1.parseChannelInviteLink)(link)).toBe(code);
    });
});
//# sourceMappingURL=session.abc.test.js.map