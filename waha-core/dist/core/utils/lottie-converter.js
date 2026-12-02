"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LottieConvertError = void 0;
exports.convertLottieZipToWebp = convertLottieZipToWebp;
const canvas_1 = require("@napi-rs/canvas");
const dotlottie_web_1 = require("@lottiefiles/dotlottie-web");
const sharp = require('sharp');
const AdmZip = require('adm-zip');
const { Image: WebpImage } = require('node-webpmux');
const globalAny = global;
if (!globalAny['HTMLCanvasElement']) {
    globalAny['HTMLCanvasElement'] = canvas_1.Canvas;
}
class LottieConvertError extends Error {
    constructor(message, options) {
        super(message);
        this.name = 'LottieConvertError';
        if ((options === null || options === void 0 ? void 0 : options.cause) !== undefined) {
            this.cause = options.cause;
        }
    }
}
exports.LottieConvertError = LottieConvertError;
const STICKER_SIZE = 256;
const envDelayMs = parseInt((_a = process.env['WAHA_LOTTIE_DEFAULT_DELAY_MS']) !== null && _a !== void 0 ? _a : '', 10);
const DEFAULT_DELAY_MS = envDelayMs > 0 ? envDelayMs : 100;
function isZipBuffer(buffer) {
    return (buffer.length >= 4 &&
        buffer[0] === 0x50 &&
        buffer[1] === 0x4b &&
        buffer[2] === 0x03 &&
        buffer[3] === 0x04);
}
function extractAnimationJson(zipBuffer) {
    var _a;
    const zip = new AdmZip(zipBuffer);
    const entry = (_a = zip.getEntry('animation/animation.json')) !== null && _a !== void 0 ? _a : zip.getEntries().find((e) => e.entryName.endsWith('.json'));
    if (!entry) {
        return null;
    }
    return zip.readAsText(entry);
}
async function convertLottieZipToWebp(zipBuffer) {
    if (!isZipBuffer(zipBuffer)) {
        throw new LottieConvertError('Lottie buffer is not a valid ZIP');
    }
    let animationJson;
    try {
        animationJson = extractAnimationJson(zipBuffer);
    }
    catch (err) {
        throw new LottieConvertError(`Failed to unzip Lottie file: ${err}`, {
            cause: err,
        });
    }
    if (!animationJson) {
        throw new LottieConvertError('Lottie ZIP has no animation.json entry');
    }
    let animationData;
    try {
        animationData = JSON.parse(animationJson);
    }
    catch (err) {
        throw new LottieConvertError(`Lottie animation.json is not valid JSON: ${err}`, {
            cause: err,
        });
    }
    return renderLottieToWebp(animationData);
}
function renderLottieToWebp(animationData) {
    return new Promise((resolve, reject) => {
        let settled = false;
        function finish(result) {
            if (settled)
                return;
            settled = true;
            resolve(result);
        }
        function fail(reason) {
            if (settled)
                return;
            settled = true;
            reject(reason instanceof LottieConvertError
                ? reason
                : new LottieConvertError(String(reason), { cause: reason }));
        }
        let canvas;
        let dotLottie;
        try {
            canvas = (0, canvas_1.createCanvas)(STICKER_SIZE, STICKER_SIZE);
        }
        catch (err) {
            return fail(err);
        }
        try {
            dotLottie = new dotlottie_web_1.DotLottie({
                loop: false,
                useFrameInterpolation: false,
                autoplay: false,
                canvas: canvas,
                data: animationData,
                renderConfig: {
                    autoResize: false,
                    devicePixelRatio: 1,
                    freezeOnOffscreen: false,
                },
            });
        }
        catch (err) {
            return fail(err);
        }
        function onLoad() {
            if (settled)
                return;
            const totalFrames = dotLottie.totalFrames;
            const duration = dotLottie.duration;
            let delayMs;
            let framePixels;
            try {
                if (totalFrames <= 0) {
                    throw new Error(`Animation has no frames (totalFrames=${totalFrames})`);
                }
                let rawDelayMs = DEFAULT_DELAY_MS;
                if (duration > 0 && isFinite(duration)) {
                    const fps = totalFrames / duration;
                    const computed = Math.round(1000 / fps);
                    if (computed > 0 && isFinite(computed)) {
                        rawDelayMs = computed;
                    }
                }
                delayMs = Math.max(30, rawDelayMs);
                const frameStep = delayMs / rawDelayMs;
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    throw new Error('canvas.getContext("2d") returned null');
                }
                framePixels = [];
                for (let t = 0; t < totalFrames; t += frameStep) {
                    if (t > 0) {
                        dotLottie.setFrame(t);
                    }
                    framePixels.push(Buffer.from(ctx.getImageData(0, 0, STICKER_SIZE, STICKER_SIZE).data));
                }
            }
            catch (err) {
                dotLottie.destroy();
                fail(err);
                return;
            }
            dotLottie.destroy();
            if (framePixels.length === 1) {
                sharp(framePixels[0], {
                    raw: { width: STICKER_SIZE, height: STICKER_SIZE, channels: 4 },
                })
                    .webp({ quality: 80, effort: 3 })
                    .toBuffer()
                    .then(finish)
                    .catch(fail);
                return;
            }
            Promise.all(framePixels.map((px) => sharp(px, {
                raw: { width: STICKER_SIZE, height: STICKER_SIZE, channels: 4 },
            })
                .webp({ quality: 80, effort: 3 })
                .toBuffer()))
                .then((webpFrames) => Promise.all(webpFrames.map((buf) => WebpImage.generateFrame({
                buffer: buf,
                delay: delayMs,
                x: 0,
                y: 0,
                blend: false,
                dispose: true,
            }))))
                .then((frames) => WebpImage.save(null, {
                width: STICKER_SIZE,
                height: STICKER_SIZE,
                bgColor: [0, 0, 0, 0],
                loops: 0,
                frames: frames,
            }))
                .then(finish)
                .catch(fail);
        }
        function onLoadError(payload) {
            var _a;
            if (settled)
                return;
            dotLottie.destroy();
            fail(new LottieConvertError(`DotLottie failed to load animation: ${(_a = payload === null || payload === void 0 ? void 0 : payload.error) !== null && _a !== void 0 ? _a : 'unknown error'}`, { cause: payload === null || payload === void 0 ? void 0 : payload.error }));
        }
        dotLottie.addEventListener('load', onLoad);
        dotLottie.addEventListener('loadError', onLoadError);
    });
}
//# sourceMappingURL=lottie-converter.js.map