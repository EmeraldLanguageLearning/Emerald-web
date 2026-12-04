var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
/* Language Golf – synthesized sound effects (WebAudio, no files needed)
   and "Hear it" text-to-speech (browser speechSynthesis, or the Capacitor
   TextToSpeech plugin inside the Android app).                            */
(function (global) {
    'use strict';
    var ctx = null, master = null, on = true;
    try {
        on = localStorage.getItem('lg-sound') !== 'off';
    }
    catch (e) { }
    function ac() {
        if (!ctx) {
            var C = global.AudioContext || global.webkitAudioContext;
            if (!C)
                return null;
            ctx = new C();
            master = ctx.createGain();
            master.gain.value = 0.7;
            master.connect(ctx.destination);
        }
        if (ctx.state === 'suspended')
            ctx.resume();
        return ctx;
    }
    function noise(dur) {
        var c = ac(), b = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0);
        for (var i = 0; i < d.length; i++)
            d[i] = Math.random() * 2 - 1;
        var s = c.createBufferSource();
        s.buffer = b;
        return s;
    }
    function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
    function tone(type, f0, f1, t, dur, vol) {
        var c = ac(), o = c.createOscillator(), g = c.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f0, t);
        if (f1)
            o.frequency.exponentialRampToValueAtTime(f1, t + dur);
        env(g, t, 0.005, vol, dur);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + dur + 0.05);
    }
    var SFX = {
        putt: function (power) {
            var c = ac();
            if (!c || !on)
                return;
            var t = c.currentTime;
            var n = noise(0.08), f = c.createBiquadFilter(), g = c.createGain();
            f.type = 'bandpass';
            f.frequency.value = 2400;
            f.Q.value = 1.2;
            env(g, t, 0.002, 0.5 + power * 0.4, 0.07);
            n.connect(f);
            f.connect(g);
            g.connect(master);
            n.start(t);
            tone('sine', 1100, 700, t, 0.09, 0.25);
        },
        hit: function (v) {
            var c = ac();
            if (!c || !on)
                return;
            var t = c.currentTime, vol = Math.min(0.6, 0.08 + v * 0.12);
            tone('sine', 190, 90, t, 0.12, vol);
            var n = noise(0.05), f = c.createBiquadFilter(), g = c.createGain();
            f.type = 'lowpass';
            f.frequency.value = 900;
            env(g, t, 0.002, vol * 0.6, 0.05);
            n.connect(f);
            f.connect(g);
            g.connect(master);
            n.start(t);
        },
        click: function (v) { var c = ac(); if (!c || !on)
            return; tone('triangle', 1800, 1200, c.currentTime, 0.05, Math.min(0.4, 0.1 + v * 0.1)); },
        sink: function () {
            var c = ac();
            if (!c || !on)
                return;
            var t = c.currentTime;
            tone('sine', 620, 260, t, 0.18, 0.5);
            [0.12, 0.2, 0.26].forEach(function (d, i) { return tone('triangle', 1500 - i * 250, 900, t + d, 0.04, 0.2); });
            [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { return tone('square', f, null, t + 0.45 + i * 0.09, 0.16, 0.08); });
        },
        shank: function () {
            var c = ac();
            if (!c || !on)
                return;
            var t = c.currentTime;
            var o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
            o.type = 'sawtooth';
            o.frequency.setValueAtTime(260, t);
            o.frequency.exponentialRampToValueAtTime(90, t + 0.55);
            lfo.frequency.value = 14;
            lg.gain.value = 18;
            lfo.connect(lg);
            lg.connect(o.frequency);
            env(g, t, 0.01, 0.22, 0.55);
            o.connect(g);
            g.connect(master);
            o.start(t);
            lfo.start(t);
            o.stop(t + 0.62);
            lfo.stop(t + 0.62);
        },
        card: function () { var c = ac(); if (!c || !on)
            return; var t = c.currentTime; [880, 1320].forEach(function (f, i) { return tone('sine', f, null, t + i * 0.07, 0.18, 0.18); }); },
        good: function () { var c = ac(); if (!c || !on)
            return; var t = c.currentTime; [659.25, 987.77].forEach(function (f, i) { return tone('triangle', f, null, t + i * 0.08, 0.14, 0.18); }); },
        tick: function () { var c = ac(); if (!c || !on)
            return; tone('square', 2200, null, c.currentTime, 0.015, 0.05); },
        unlock: function () { ac(); },
        get enabled() { return on; },
        set enabled(v) { on = v; try {
            localStorage.setItem('lg-sound', v ? 'on' : 'off');
        }
        catch (e) { } }
    };
    /* text-to-speech for the model answer */
    function pickVoice() {
        var vs = (global.speechSynthesis && speechSynthesis.getVoices()) || [];
        return vs.find(function (v) { return /en-GB/i.test(v.lang); }) || vs.find(function (v) { return /^en/i.test(v.lang); }) || null;
    }
    function speak(text) {
        return __awaiter(this, void 0, void 0, function () {
            var cap, e_1, u, v;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        cap = global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.TextToSpeech;
                        if (!cap) return [3 /*break*/, 5];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, cap.stop()];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, cap.speak({ text: text, lang: 'en-GB', rate: 0.95 })];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 4:
                        e_1 = _a.sent();
                        return [3 /*break*/, 5];
                    case 5:
                        if (!global.speechSynthesis)
                            return [2 /*return*/, false];
                        speechSynthesis.cancel();
                        u = new SpeechSynthesisUtterance(text);
                        u.lang = 'en-GB';
                        u.rate = 0.95;
                        v = pickVoice();
                        if (v)
                            u.voice = v;
                        speechSynthesis.speak(u);
                        return [2 /*return*/, true];
                }
            });
        });
    }
    var canSpeak = function () { return !!((global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.TextToSpeech) || global.speechSynthesis); };
    global.LGAudio = { SFX: SFX, speak: speak, canSpeak: canSpeak };
})(window);
