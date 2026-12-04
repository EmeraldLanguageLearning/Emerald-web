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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
/* Language Golf – offline speech recognition with Vosk (vosk-browser, WASM).
   The player says the whole sentence; we pick out the word(s) in the gap.
   The model (vosk-model-small-en-us, ~40 MB) is cached in IndexedDB after
   the first load, so later games start fast and work without internet.   */
(function (global) {
    'use strict';
    var MODEL_URL = 'models/vosk-model-small-en-us.tar.gz';
    var model = null, loading = null;
    var S = { state: 'idle', error: null };
    function available() { return !!(global.Vosk && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && global.WebAssembly); }
    function load(onState) {
        if (model)
            return Promise.resolve(model);
        if (loading)
            return loading;
        if (!available())
            return Promise.reject(new Error('unsupported'));
        S.state = 'loading';
        onState && onState(S.state);
        var url = new URL(MODEL_URL, document.baseURI).href;
        loading = fetch(url, { method: 'HEAD' }).then(function (r) { if (!r.ok)
            throw new Error('model missing'); }, function () { })
            .then(function () { return global.Vosk.createModel(url); }).then(function (m) { model = m; S.state = 'ready'; onState && onState(S.state); return m; })
            .catch(function (e) { S.state = 'error'; S.error = e; loading = null; onState && onState(S.state); throw e; });
        return loading;
    }
    /* push-to-talk session */
    var rec = null;
    function start() {
        return __awaiter(this, void 0, void 0, function () {
            var m, stream, C, ctx, recognizer, words, partial, finalResolve, src, proc;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, load()];
                    case 1:
                        m = _a.sent();
                        return [4 /*yield*/, navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 }, video: false })];
                    case 2:
                        stream = _a.sent();
                        C = global.AudioContext || global.webkitAudioContext;
                        ctx = new C();
                        recognizer = new m.KaldiRecognizer(ctx.sampleRate);
                        recognizer.setWords(true);
                        words = [];
                        partial = '';
                        finalResolve = null;
                        recognizer.on('result', function (msg) {
                            var r = msg.result || {};
                            (r.result || []).forEach(function (w) { return words.push({ word: w.word, conf: w.conf }); });
                            if (finalResolve) {
                                var f = finalResolve;
                                finalResolve = null;
                                setTimeout(f, 30);
                            }
                        });
                        recognizer.on('partialresult', function (msg) { partial = (msg.result && msg.result.partial) || ''; rec && rec.onPartial && rec.onPartial(words.map(function (w) { return w.word; }).concat(partial ? [partial] : []).join(' ')); });
                        src = ctx.createMediaStreamSource(stream);
                        proc = ctx.createScriptProcessor(4096, 1, 1);
                        proc.onaudioprocess = function (e) { try {
                            recognizer.acceptWaveform(e.inputBuffer);
                        }
                        catch (err) { } };
                        src.connect(proc);
                        proc.connect(ctx.destination);
                        rec = { stream: stream, ctx: ctx, recognizer: recognizer, proc: proc, src: src, words: words, onPartial: null,
                            finish: function () { return new Promise(function (res) { finalResolve = res; recognizer.retrieveFinalResult(); setTimeout(function () { if (finalResolve) {
                                finalResolve = null;
                                res();
                            } }, 1500); }); } };
                        return [2 /*return*/, rec];
                }
            });
        });
    }
    function stop() {
        return __awaiter(this, void 0, void 0, function () {
            var r;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!rec)
                            return [2 /*return*/, { words: [], text: '' }];
                        r = rec;
                        rec = null;
                        try {
                            r.proc.disconnect();
                            r.src.disconnect();
                        }
                        catch (e) { }
                        return [4 /*yield*/, r.finish()];
                    case 1:
                        _a.sent();
                        r.stream.getTracks().forEach(function (t) { return t.stop(); });
                        try {
                            r.recognizer.remove();
                        }
                        catch (e) { }
                        try {
                            r.ctx.close();
                        }
                        catch (e) { }
                        return [2 /*return*/, { words: r.words.slice(), text: r.words.map(function (w) { return w.word; }).join(' ') }];
                }
            });
        });
    }
    /* find the gap answer inside the transcript */
    var tok = function (s) { return LGContent.norm(s).replace(/-/g, ' ').split(' ').filter(Boolean); };
    function extract(sentence, answers, words) {
        var e_1, _a;
        var T = words.map(function (w) { return ({ w: LGContent.norm(w.word), c: w.conf == null ? 1 : w.conf }); });
        var text = T.map(function (t) { return t.w; }).join(' ');
        if (!T.length)
            return { word: '', conf: 0, heard: '' };
        // 1) an accepted answer said in full (longest first)
        var sorted = answers.slice().sort(function (a, b) { return LGContent.letters(b) - LGContent.letters(a); });
        try {
            for (var sorted_1 = __values(sorted), sorted_1_1 = sorted_1.next(); !sorted_1_1.done; sorted_1_1 = sorted_1.next()) {
                var a = sorted_1_1.value;
                var at = tok(a);
                for (var i = 0; i + at.length <= T.length; i++) {
                    var ok = true;
                    for (var k = 0; k < at.length; k++)
                        if (T[i + k].w !== at[k]) {
                            ok = false;
                            break;
                        }
                    if (ok) {
                        var seg_1 = T.slice(i, i + at.length);
                        return { word: a, conf: seg_1.reduce(function (s, t) { return s + t.c; }, 0) / seg_1.length, heard: text, ok: true };
                    }
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (sorted_1_1 && !sorted_1_1.done && (_a = sorted_1.return)) _a.call(sorted_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        // 2) otherwise take what sits between the words before and after the gap
        var parts = sentence.split('___');
        var pre = tok(parts[0]), post = tok(parts[1] || '');
        var startI = 0, endI = T.length;
        var _loop_1 = function (k) {
            var i = T.findIndex(function (t) { return t.w === pre[k]; });
            if (i >= 0) {
                startI = i + 1;
                return "break";
            }
        };
        for (var k = pre.length - 1; k >= 0; k--) {
            var state_1 = _loop_1(k);
            if (state_1 === "break")
                break;
        }
        var _loop_2 = function (k) {
            var i = T.findIndex(function (t, j) { return j >= startI && t.w === post[k]; });
            if (i >= 0) {
                endI = i;
                return "break";
            }
        };
        for (var k = 0; k < post.length; k++) {
            var state_2 = _loop_2(k);
            if (state_2 === "break")
                break;
        }
        var seg = T.slice(startI, endI);
        if (!seg.length)
            seg = T.filter(function (t) { return !pre.includes(t.w) && !post.includes(t.w); });
        return { word: seg.map(function (t) { return t.w; }).join(' '), conf: seg.length ? seg.reduce(function (s, t) { return s + t.c; }, 0) / seg.length : 0, heard: text, ok: false };
    }
    global.LGSpeech = { available: available, load: load, start: start, stop: stop, extract: extract, state: S, get recording() { return !!rec; } };
})(window);
