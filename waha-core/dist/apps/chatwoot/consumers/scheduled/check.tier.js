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
var CheckTierConsumer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckTierConsumer = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const constants_1 = require("../../../app_sdk/constants");
const QueueName_1 = require("../QueueName");
const manager_abc_1 = require("../../../../core/abc/manager.abc");
const constants_2 = require("../../../../core/constants");
const rmutex_service_1 = require("../../../../modules/rmutex/rmutex.service");
const version_1 = require("../../../../version");
const nestjs_pino_1 = require("nestjs-pino");
const templates_1 = require("../../i18n/templates");
const base_1 = require("./base");
let CheckTierConsumer = CheckTierConsumer_1 = class CheckTierConsumer extends base_1.ChatWootScheduledConsumer {
    constructor(manager, log, rmutex) {
        super(manager, log, rmutex, CheckTierConsumer_1.name);
    }
    ErrorHeaderKey() {
        return templates_1.TKey.JOB_SCHEDULED_ERROR_HEADER;
    }
    async Process(container, job) {
        const logger = container.Logger();
        const locale = container.Locale();
        const conversation = await container
            .ContactConversationService()
            .InboxNotifications();
        if (version_1.VERSION.tier !== version_1.WAHAVersion.CORE) {
            logger.info('WAHA is not using the CORE version');
            return;
        }
        logger.info('WAHA is using the CORE version');
        const supportMessage = locale.key(templates_1.TKey.WAHA_CORE_VERSION_USED).render({
            supportUrl: constants_2.SUPPORT_US_URL,
        });
        await conversation.incoming(supportMessage);
    }
};
exports.CheckTierConsumer = CheckTierConsumer;
exports.CheckTierConsumer = CheckTierConsumer = CheckTierConsumer_1 = __decorate([
    (0, bullmq_1.Processor)(QueueName_1.QueueName.SCHEDULED_CHECK_TIER, { concurrency: constants_1.JOB_CONCURRENCY }),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager, nestjs_pino_1.PinoLogger, rmutex_service_1.RMutexService])
], CheckTierConsumer);
//# sourceMappingURL=check.tier.js.map