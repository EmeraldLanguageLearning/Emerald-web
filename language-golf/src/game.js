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
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
/* Language Golf – game controller: setup, turns, aiming, shots, cards,
   cameras, scoring, speaking mode.                                       */
(function () {
    'use strict';
    var _this = this;
    var T = function (k, v) { return LGI18n.T(k, v); };
    var SFX = LGAudio.SFX;
    var P = LGPhysics;
    var $ = function (id) { return document.getElementById(id); };
    var MAX_STROKES = 7, MAX_TILES = 14;
    var COLORS = [0x2f6fd8, 0xd9701a, 0x8a5cd6, 0xd8452f];
    var COURSES = [
        { id: 'office', img: 'assets/courses/office.jpg', name: 'Open-plan Office', d: 'Desk-fan windmill, monitor arch, rolling chair' },
        { id: 'fal', img: 'assets/courses/fal.jpg', name: 'Airbus FAL', d: 'Fuselage tunnel and a shuttling AGV' },
        { id: 'cleanroom', img: 'assets/courses/clean.jpg', name: 'Satellite Clean Room', d: 'Air-shower airlock, reaction wheel, ESD mat' },
        { id: 'airport', img: 'assets/courses/airport.jpg', name: 'Airport Apron', d: 'Baggage conveyor, landing gear, crossing tug' },
        { id: 'library', img: 'assets/courses/library.jpg', name: 'The Library', d: 'Book arch, rug, library cart, book carousel' },
        { id: 'controlroom', img: 'assets/courses/controlroom.jpg', name: 'Satellite Control Room', d: 'Console bridge, ground-station dish, rolling operator' }
    ];
    var hex = function (c) { return '#' + c.toString(16).padStart(6, '0'); };
    var store = { get: function (k, d) { try {
            var v = localStorage.getItem(k);
            return v === null ? d : JSON.parse(v);
        }
        catch (e) {
            return d;
        } }, set: function (k, v) { try {
            localStorage.setItem(k, JSON.stringify(v));
        }
        catch (e) { } } };
    /* ================= settings ================= */
    var S = Object.assign({ mode: 'ffa', count: 2, level: 'B1', answer: 'type', courses: COURSES.map(function (c) { return c.id; }), coursesSeen: COURSES.map(function (c) { return c.id; }), names: ['', '', '', ''], sheetUrl: '' }, store.get('lg-settings', {}));
    var save = function () { return store.set('lg-settings', S); };
    // courses added in an update are switched on for players with saved settings
    COURSES.forEach(function (c) { if (!(S.coursesSeen || []).includes(c.id)) {
        S.courses.push(c.id);
        (S.coursesSeen = S.coursesSeen || []).push(c.id);
    } });
    S.courses = COURSES.map(function (c) { return c.id; }).filter(function (id) { return S.courses.includes(id); });
    save();
    var sheetItems = store.get('lg-sheet-items', []);
    var judged = store.get('lg-judged', {});
    /* ================= setup screen ================= */
    function renderSetup() {
        var g = $('course-grid');
        g.innerHTML = '';
        COURSES.forEach(function (c) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'course';
            b.setAttribute('aria-pressed', String(S.courses.includes(c.id)));
            b.innerHTML = "<img src=\"".concat(c.img, "\" alt=\"\"><span class=\"ct\"><b>").concat(c.name, "</b><small>").concat(c.d, "</small></span><span class=\"tick\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12l5 5 9-10\"/></svg></span>");
            b.onclick = function () {
                var i = S.courses.indexOf(c.id);
                if (i >= 0 && S.courses.length > 1)
                    S.courses.splice(i, 1);
                else if (i < 0)
                    S.courses.push(c.id);
                S.courses.sort(function (a, b2) { return COURSES.findIndex(function (x) { return x.id === a; }) - COURSES.findIndex(function (x) { return x.id === b2; }); });
                save();
                renderSetup();
            };
            g.appendChild(b);
        });
        document.querySelectorAll('#mode-seg button').forEach(function (b) { return b.setAttribute('aria-pressed', String(b.dataset.mode === S.mode)); });
        if (S.mode === 'teams')
            S.count = 4;
        document.querySelectorAll('#count-seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.n === S.count)); b.disabled = S.mode === 'teams'; });
        document.querySelectorAll('#level-seg button').forEach(function (b) { return b.setAttribute('aria-pressed', String(b.dataset.level === S.level)); });
        document.querySelectorAll('[data-answer]').forEach(function (b) { return b.setAttribute('aria-pressed', String(b.dataset.answer === S.answer)); });
        var pl = $('player-list');
        pl.innerHTML = '';
        var _loop_1 = function (i) {
            var row = document.createElement('div');
            row.className = 'player-row';
            var id = 'pname' + i;
            row.innerHTML = "<span class=\"dot\" style=\"background:".concat(hex(COLORS[S.mode === 'teams' ? (i < 2 ? 0 : 1) : i]), "\"></span>\n        <label class=\"sr\" for=\"").concat(id, "\">").concat(T('player', { n: i + 1 }), "</label>\n        <input id=\"").concat(id, "\" type=\"text\" maxlength=\"16\" placeholder=\"").concat(T('player', { n: i + 1 }), "\" value=\"").concat((S.names[i] || '').replace(/"/g, '&quot;'), "\">\n        ").concat(S.mode === 'teams' ? "<span class=\"team-tag\">".concat(i < 2 ? T('teamBlue') : T('teamOrange'), "</span>") : '');
            row.querySelector('input').oninput = function (e) { S.names[i] = e.target.value; save(); };
            pl.appendChild(row);
        };
        for (var i = 0; i < S.count; i++) {
            _loop_1(i);
        }
        $('sheet-url').value = S.sheetUrl || '';
        if (sheetItems.length)
            $('sheet-status').textContent = T('sheetOk', { n: sheetItems.length });
        var nJ = Object.values(judged).reduce(function (n, o) { return n + Object.keys(o).length; }, 0);
        $('judged-row').hidden = !nJ;
        $('judged-status').textContent = T('judged', { n: nJ });
        speechStatus();
    }
    document.querySelectorAll('#mode-seg button').forEach(function (b) { return b.onclick = function () { S.mode = b.dataset.mode; if (S.mode === 'ffa' && S.count === 4)
        S.count = 2; save(); renderSetup(); }; });
    document.querySelectorAll('#count-seg button').forEach(function (b) { return b.onclick = function () { S.count = +b.dataset.n; save(); renderSetup(); }; });
    document.querySelectorAll('#level-seg button').forEach(function (b) { return b.onclick = function () { S.level = b.dataset.level; save(); renderSetup(); }; });
    document.querySelectorAll('[data-answer]').forEach(function (b) { return b.onclick = function () { return setAnswerMode(b.dataset.answer); }; });
    document.querySelectorAll('[data-lang]').forEach(function (b) { return b.onclick = function () { LGI18n.set(b.dataset.lang); renderSetup(); if (G)
        refreshTurnUI(); }; });
    $('sheet-load').onclick = function () { return __awaiter(_this, void 0, void 0, function () {
        var url, r, items, _a, _b, e_1;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    url = $('sheet-url').value.trim();
                    S.sheetUrl = url;
                    save();
                    if (!url) {
                        sheetItems = [];
                        store.set('lg-sheet-items', []);
                        $('sheet-status').textContent = '';
                        return [2 /*return*/];
                    }
                    $('sheet-status').textContent = T('sheetLoading');
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, fetch(url)];
                case 2:
                    r = _c.sent();
                    if (!r.ok)
                        throw new Error(r.status);
                    _b = (_a = LGContent).importCSV;
                    return [4 /*yield*/, r.text()];
                case 3:
                    items = _b.apply(_a, [_c.sent()]);
                    if (!items.length)
                        throw new Error('empty');
                    sheetItems = items;
                    store.set('lg-sheet-items', items);
                    $('sheet-status').textContent = T('sheetOk', { n: items.length });
                    return [3 /*break*/, 5];
                case 4:
                    e_1 = _c.sent();
                    $('sheet-status').textContent = T('sheetBad');
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    $('judged-clear').onclick = function () { judged = {}; store.set('lg-judged', judged); renderSetup(); };
    function speechStatus(st) {
        var el = $('speech-status');
        if (!el)
            return;
        if (S.answer !== 'speak') {
            el.textContent = '';
            return;
        }
        var s = st || LGSpeech.state.state;
        el.textContent = s === 'loading' ? T('speechLoading') : s === 'ready' ? T('speechReady') : s === 'error' ? (LGSpeech.available() ? T('speechNeedModel') : T('speechError')) : '';
    }
    function setAnswerMode(m) {
        S.answer = m;
        save();
        document.querySelectorAll('[data-answer]').forEach(function (b) { return b.setAttribute('aria-pressed', String(b.dataset.answer === S.answer)); });
        if (m === 'speak') {
            if (!LGSpeech.available()) {
                speechStatus('error');
            }
            else
                LGSpeech.load(speechStatus).catch(function () { return speechStatus('error'); });
        }
        speechStatus();
        if (G)
            refreshTurnUI();
    }
    /* ================= 3D stage ================= */
    var canvas = $('c');
    var stage = LG.makeStage(canvas, {});
    var renderer = stage.renderer, scene = stage.scene, camera = stage.camera;
    var dpr = Math.min(2, window.devicePixelRatio || 1), quality = 2;
    renderer.setPixelRatio(dpr);
    function resize() {
        var r = $('stage').getBoundingClientRect();
        if (!r.width || !r.height)
            return;
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height;
        camera.fov = camera.aspect < 0.9 ? 52 : 40;
        camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe($('stage'));
    /* aim markers */
    var markers = new THREE.Group();
    scene.add(markers);
    var dotG = new THREE.CircleGeometry(0.05, 16), dotG2 = new THREE.CircleGeometry(0.075, 20);
    var dotM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false });
    var dotM2 = new THREE.MeshBasicMaterial({ color: 0xfff3a6, transparent: true, opacity: 0.95, depthWrite: false });
    var dots = [], nums = [];
    for (var n = 1; n <= MAX_TILES; n++) {
        var d = new THREE.Mesh(n % 2 ? dotG : dotG2, n % 2 ? dotM : dotM2);
        d.rotation.x = -Math.PI / 2;
        markers.add(d);
        dots.push(d);
        if (n % 2 === 0) {
            var s = LG.numberSprite(n, 0.42);
            markers.add(s);
            nums[n] = s;
        }
    }
    var ring = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.22, 32), new THREE.MeshBasicMaterial({ color: 0x49b190, transparent: true, opacity: 0.95, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    markers.add(ring);
    var arrow = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 3), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    arrow.rotation.x = Math.PI / 2;
    var arrowG = new THREE.Group();
    arrowG.add(arrow);
    markers.add(arrowG);
    /* ================= game state ================= */
    var G = null;
    function buildEntrants() {
        var names = function (i) { return (S.names[i] || '').trim() || T('player', { n: i + 1 }); };
        if (S.mode === 'teams')
            return [
                { name: T('teamBlue'), team: true, members: [names(0), names(1)], color: COLORS[0] },
                { name: T('teamOrange'), team: true, members: [names(2), names(3)], color: COLORS[1] }
            ];
        return Array.from({ length: S.count }, function (_, i) { return ({ name: names(i), team: false, members: [names(i)], color: COLORS[i] }); });
    }
    /* visible error report, so a problem on a learner's device can be photographed and sent */
    function showCrash(err, where) {
        var box = $('crash');
        if (!box)
            return;
        var msg = (err && (err.stack || err.message)) || String(err);
        $('crash-text').textContent = "[".concat(where || 'game', "] ").concat(msg, "\n\n").concat(navigator.userAgent);
        box.hidden = false;
        try {
            console.error(err);
        }
        catch (e) { }
    }
    window.addEventListener('error', function (e) { return showCrash(e.error || e.message, 'window'); });
    window.addEventListener('unhandledrejection', function (e) { var r = e.reason; if (r && /model missing|unsupported/.test(String(r.message || r)))
        return; showCrash(r, 'promise'); });
    $('crash-close').onclick = function () { $('crash').hidden = true; };
    function startGame() { try {
        startGame_();
    }
    catch (e) {
        showCrash(e, 'start');
    } }
    function startGame_() {
        try {
            SFX.unlock();
        }
        catch (e) { /* audio is optional */ }
        var holes = S.courses.map(function (id) { return LG.HOLES.find(function (h) { return h.id === id; }); }).filter(Boolean);
        if (!holes.length)
            holes = LG.HOLES.slice();
        G = { holes: holes, hi: 0, entrants: buildEntrants(), used: new Set(), t0: performance.now() / 1000 };
        G.entrants.forEach(function (e) { e.scores = []; e.memberTurn = 0; });
        document.querySelectorAll('.screen').forEach(function (s) { return s.classList.toggle('active', s.id === 'game'); });
        $('speak-row').hidden = S.answer !== 'speak';
        $('type-row').hidden = S.answer === 'speak';
        if (S.answer === 'speak')
            LGSpeech.load().catch(function () { });
        resize();
        loadHole(0);
    }
    $('tee-off').onclick = startGame;
    function disposeHole() {
        if (!G || !G.hole)
            return;
        scene.remove(G.hole.root);
        G.hole.root.traverse(function (o) { if (o.geometry)
            o.geometry.dispose(); });
        G.entrants.forEach(function (e) { if (e.mesh)
            scene.remove(e.mesh); });
    }
    function loadHole(i) {
        disposeHole();
        G.hi = i;
        var def = G.holes[i];
        var hole = LG.buildHole(def, renderer);
        hole.def = def;
        G.hole = hole;
        G.world = new P.World(hole);
        scene.add(hole.root);
        scene.background = new THREE.Color(hole.theme.sky);
        var b = hole.bounds, span = Math.hypot(b.x1 - b.x0, b.z1 - b.z0);
        scene.fog = new THREE.Fog(hole.theme.sky, span * 1.4, span * 3.5);
        stage.fitShadow(b, 12);
        G.entrants.forEach(function (e, k) {
            e.ball = { x: def.tee[0] + (k - (G.entrants.length - 1) / 2) * 0.05, z: def.tee[1], vx: 0, vz: 0, sunk: false, still: true, onCourse: false, last: null, rest: { x: def.tee[0], z: def.tee[1] } };
            e.strokes = 0;
            e.holed = false;
            e.cards = { joker: true, words: true, auto: true };
            if (!e.mesh)
                e.mesh = LG.makeBall(e.color);
            e.mesh.visible = false;
            e.mesh.position.set(e.ball.x, hole.H + P.R, e.ball.z);
            scene.add(e.mesh);
        });
        var dx = def.cup[0] - def.tee[0], dz = def.cup[1] - def.tee[1];
        G.firstAim = firstLegAim(def);
        G.turn = -1;
        G.phase = 'aim';
        G.overview = true;
        G.camT = 0;
        setZoom(0);
        $('view-btn').setAttribute('aria-pressed', 'true');
        setCameraOverview(true);
        nextTurn();
        // after a short look at the whole course, swing behind the ball
        setTimeout(function () { if (G && G.phase === 'aim') {
            G.overview = false;
            $('view-btn').setAttribute('aria-pressed', 'false');
        } }, 1600);
    }
    /* aim up the first leg: direction towards the polygon point the tee "sees" furthest */
    function firstLegAim(def) {
        var best = 0, bestA = 0;
        for (var a = 0; a < Math.PI * 2; a += Math.PI / 90) {
            var d = G.world.rayFree(def.tee[0], def.tee[1], Math.cos(a), Math.sin(a), 30);
            var cupBias = -Math.hypot(def.tee[0] + Math.cos(a) * d - def.cup[0], def.tee[1] + Math.sin(a) * d - def.cup[1]) * 0.15;
            if (d + cupBias > best) {
                best = d + cupBias;
                bestA = a;
            }
        }
        return bestA;
    }
    function current() { return G.entrants[G.turn]; }
    function nextTurn() {
        var n = G.entrants.length;
        var left = G.entrants.filter(function (e) { return !e.holed; });
        if (!left.length)
            return holeComplete();
        // the player whose ball is furthest from the cup plays first (golf rule), unplayed balls first
        var pick = -1, far = -1;
        G.entrants.forEach(function (e, k) {
            if (e.holed)
                return;
            var d = e.ball.onCourse ? Math.hypot(e.ball.x - G.hole.def.cup[0], e.ball.z - G.hole.def.cup[1]) : 1e6 - k;
            if (d > far) {
                far = d;
                pick = k;
            }
        });
        G.turn = pick;
        var e = current();
        e.mesh.visible = true;
        if (!e.ball.onCourse) {
            e.ball.onCourse = true;
            e.aim = G.firstAim;
        }
        if (e.aim === undefined)
            e.aim = G.firstAim;
        G.phase = 'aim';
        G.item = pickItem(null);
        G.answer = '';
        G.speech = null;
        G.cardHelp = '';
        $('answer').value = '';
        $('heard').textContent = '';
        $('card-help').innerHTML = '';
        hideToast();
        $('judge').hidden = true;
        refreshTurnUI();
        if (S.answer === 'type' && !matchMedia('(pointer: coarse)').matches)
            setTimeout(function () { return $('answer').focus({ preventScroll: true }); }, 50);
    }
    /* ================= sentence selection ================= */
    var LV = { A2: 1, B1: 2, B2: 3 };
    function pool() {
        var ctx = G.hole.def.theme, lv = LV[S.level] || 2;
        var all = LGContent.BANK.concat(sheetItems);
        var p = all.filter(function (it) { return (it.ctx === ctx || it.ctx === 'any') && (LV[it.level] || 2) <= lv; });
        if (p.length < 4)
            p = all.filter(function (it) { return it.ctx === ctx || it.ctx === 'any'; });
        return p;
    }
    function pickItem(excludeRule) {
        var p = pool().filter(function (it) { return !G.used.has(it.id) && it.rule !== excludeRule; });
        if (!p.length) {
            pool().forEach(function (it) { return G.used.delete(it.id); });
            p = pool().filter(function (it) { return it.rule !== excludeRule; });
        }
        if (!p.length)
            p = pool();
        var it = p[Math.floor(Math.random() * p.length)];
        G.used.add(it.id);
        return it;
    }
    /* ================= UI per turn ================= */
    function cupLetters() {
        var e = current();
        if (!e)
            return 0;
        var d = Math.hypot(G.hole.def.cup[0] - e.ball.x, G.hole.def.cup[1] - e.ball.z);
        return Math.max(1, Math.round(d / P.PER_LETTER));
    }
    function refreshTurnUI() {
        if (!G || !G.hole)
            return;
        var def = G.hole.def, e = current();
        var course = COURSES.find(function (c) { return c.id === def.id; });
        $('hole-title').textContent = T('hole', { n: G.hi + 1, t: G.holes.length });
        $('hole-sub').textContent = "".concat(course ? course.name : '', " \u00B7 ").concat(T('par', { p: def.par }));
        if (e) {
            var member = e.members[e.memberTurn % e.members.length];
            $('turn-chip').innerHTML = "<span class=\"dot\" style=\"background:".concat(hex(e.color), "\"></span>") +
                (e.team ? T('turnTeam', { team: e.name, name: member, s: e.strokes + 1 }) : T('turn', { name: e.name, s: e.strokes + 1 }));
            $('who').innerHTML = "<span class=\"dot\" style=\"background:".concat(hex(e.color), "\"></span>").concat(e.team ? member + ' · ' + e.name : e.name);
            var cl = cupLetters();
            $('cup-chip').innerHTML = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 21V3M6 4h12l-3 4 3 4H6\"/></svg>".concat(cl > MAX_TILES ? T('cupFar', { n: MAX_TILES }) : T('cup', { n: cl }));
            ['joker', 'words', 'auto'].forEach(function (k) {
                var b = $('card-' + k);
                b.disabled = !e.cards[k] || G.phase !== 'aim';
                b.querySelector('.card-left').textContent = e.cards[k] ? T('left1') : T('used');
            });
        }
        $('rule').textContent = G.item ? G.item.rule : '';
        renderSentence();
        renderBoard();
        $('speak-row').hidden = S.answer !== 'speak';
        $('type-row').hidden = S.answer === 'speak';
        $('putt').disabled = G.phase !== 'aim';
        $('answer').disabled = G.phase !== 'aim';
        $('mic').disabled = G.phase !== 'aim';
    }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); }
    function renderSentence() {
        if (!G.item)
            return;
        var parts = G.item.s.split('___');
        var w = G.answer ? esc(G.answer) : '&nbsp;';
        $('sentence').innerHTML = esc(parts[0]) + "<span class=\"gap\">".concat(w, "</span>") + esc(parts[1] || '');
        var ex = G.item.a.slice().sort(function (a, b) { return LGContent.letters(a) - LGContent.letters(b); })[0];
        $('hint').innerHTML = esc(T('hintLine', { h: T('h_' + (G.item.form || 'any')), ex: '\u0001' })).replace('\u0001', '<b>' + esc(ex) + '</b>');
        renderTiles();
    }
    function renderTiles() {
        var L = LGContent.letters(G.answer), cl = Math.min(cupLetters(), MAX_TILES);
        var chars = LGContent.norm(G.answer).replace(/[^a-z]/g, '');
        var t = $('tiles');
        var h = '';
        for (var i = 0; i < MAX_TILES; i++) {
            var on = i < L, isCup = i + 1 === cl;
            h += "<span class=\"tile".concat(on ? ' on' : '').concat(isCup ? ' cup' : '', "\">").concat(on ? (chars[i] || '').toUpperCase() : '').concat(isCup ? '<span class="fl"><svg viewBox="0 0 24 24"><path d="M6 21V3M6 4h12l-3 4 3 4H6"/></svg></span>' : '', "<span class=\"n\">").concat(i + 1, "</span></span>");
        }
        t.innerHTML = h;
        var r = $('readout');
        if (!L) {
            r.textContent = S.answer === 'speak' ? T('readSpeak') : T('readEmpty');
            return;
        }
        var m = L * P.PER_LETTER, dc = Math.hypot(G.hole.def.cup[0] - current().ball.x, G.hole.def.cup[1] - current().ball.z);
        var diff = m - dc;
        var rel = Math.abs(diff) < 0.4 ? T('readOn') : diff < 0 ? T('readShort', { d: LGI18n.fmtM(-diff) }) : T('readLong', { d: LGI18n.fmtM(diff) });
        r.innerHTML = "<b>".concat(L, "</b> ").concat(T('readLetters', { n: '', m: LGI18n.fmtM(m).replace(' m', '') }).replace(/^\s*/, ''), " \u00B7 ").concat(rel);
    }
    function renderBoard() {
        var par0 = G.holes.slice(0, G.hi).reduce(function (s, h) { return s + h.par; }, 0);
        var rows = G.entrants.map(function (e, k) {
            var tot = e.scores.reduce(function (s, x) { return s + x; }, 0) + (e.holed ? 0 : e.strokes);
            return { e: e, k: k, tot: tot };
        });
        $('board').innerHTML = "<h3>".concat(T('strokes').toUpperCase(), "</h3>") + rows.map(function (r) {
            return "<div class=\"lb-row".concat(r.k === G.turn ? ' now' : '', "\"><span class=\"dot\" style=\"background:").concat(hex(r.e.color), "\"></span><span class=\"nm\">").concat(esc(r.e.name), "</span><span class=\"sc\">").concat(r.e.strokes).concat(r.e.holed ? '✓' : '', "</span><span class=\"sc\">").concat(r.tot, "</span></div>");
        }).join('');
    }
    /* ================= typing ================= */
    $('answer').addEventListener('input', function (e) { G.answer = e.target.value; renderSentence(); updateMarkers(); SFX.tick(); });
    $('answer').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            putt();
        }
        if (e.key === 'ArrowLeft' && e.altKey) {
            rotateAim(0.035);
            e.preventDefault();
        }
        if (e.key === 'ArrowRight' && e.altKey) {
            rotateAim(-0.035);
            e.preventDefault();
        }
    });
    /* ================= speaking ================= */
    var mic = $('mic');
    var micDown = false;
    function micStart(ev) {
        return __awaiter(this, void 0, void 0, function () {
            var r, e_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        ev.preventDefault();
                        if (!G || G.phase !== 'aim' || micDown)
                            return [2 /*return*/];
                        micDown = true;
                        mic.classList.add('on');
                        mic.querySelector('span').textContent = T('listening');
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        if (LGSpeech.state.state !== 'ready')
                            $('heard').textContent = T('speechLoading');
                        return [4 /*yield*/, LGSpeech.start()];
                    case 2:
                        r = _a.sent();
                        $('heard').textContent = '';
                        r.onPartial = function (t) { $('heard').textContent = T('heard', { t: t }); };
                        if (!micDown) {
                            micDown = true;
                            micStop();
                        }
                        return [3 /*break*/, 4];
                    case 3:
                        e_2 = _a.sent();
                        micDown = false;
                        mic.classList.remove('on');
                        mic.querySelector('span').textContent = T('holdToTalk');
                        $('heard').textContent = LGSpeech.available() ? T('speechNeedModel') : T('speechError');
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    }
    function micStop() {
        return __awaiter(this, void 0, void 0, function () {
            var res, x;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!micDown)
                            return [2 /*return*/];
                        micDown = false;
                        if (!LGSpeech.recording) {
                            mic.classList.remove('on');
                            mic.querySelector('span').textContent = T('holdToTalk');
                            if (LGSpeech.state.state === 'loading')
                                $('heard').textContent = T('speechLoading');
                            return [2 /*return*/];
                        }
                        mic.querySelector('span').textContent = T('thinking');
                        return [4 /*yield*/, LGSpeech.stop()];
                    case 1:
                        res = _a.sent();
                        mic.classList.remove('on');
                        mic.querySelector('span').textContent = T('holdToTalk');
                        if (!res.words.length) {
                            $('heard').textContent = T('heardNothing');
                            return [2 /*return*/];
                        }
                        x = LGSpeech.extract(G.item.s, G.item.a, res.words);
                        G.speech = x;
                        G.answer = x.word;
                        $('heard').textContent = T('heard', { t: x.heard });
                        renderSentence();
                        updateMarkers();
                        return [2 /*return*/];
                }
            });
        });
    }
    mic.addEventListener('pointerdown', micStart);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { return mic.addEventListener(ev, function () { return micStop(); }); });
    mic.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat)
        micStart(e); });
    mic.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter')
        micStop(); });
    /* ================= cards ================= */
    function useCard(k) {
        var e = current();
        if (!e || !e.cards[k] || G.phase !== 'aim')
            return;
        e.cards[k] = false;
        SFX.card();
        var help = $('card-help');
        if (k === 'joker') {
            G.item = pickItem(G.item.rule);
            G.answer = '';
            $('answer').value = '';
            G.speech = null;
            $('heard').textContent = '';
            help.textContent = T('jokerUsed', { r: G.item.rule });
        }
        else if (k === 'words') {
            var four = spread(G.item.a, 4);
            help.innerHTML = esc(T('wordsShow', { w: '' })) + '<br>' + four.map(function (w) { return S.answer === 'type'
                ? "<button type=\"button\" data-w=\"".concat(esc(w), "\">").concat(esc(w), " (").concat(LGContent.letters(w), ")</button>") : "<b>".concat(esc(w), "</b> (").concat(LGContent.letters(w), ") "); }).join('');
            help.querySelectorAll('button[data-w]').forEach(function (b) { return b.onclick = function () { $('answer').value = b.dataset.w; G.answer = b.dataset.w; renderSentence(); updateMarkers(); $('answer').focus(); }; });
        }
        else if (k === 'auto') {
            var want_1 = cupLetters();
            var best = G.item.a.slice().sort(function (a, b) { return Math.abs(LGContent.letters(a) - want_1) - Math.abs(LGContent.letters(b) - want_1); })[0];
            var n = LGContent.letters(best);
            var pattern = LGContent.norm(best).split('').map(function (c, i) { return c === ' ' ? '  ' : (i === 0 ? c : (c.match(/[a-z]/) ? '_' : c)); }).join(' ');
            help.textContent = T('autoShow', { n: n, p: pattern });
        }
        refreshTurnUI();
    }
    function spread(arr, n) {
        var s = arr.slice().sort(function (a, b) { return LGContent.letters(a) - LGContent.letters(b); });
        if (s.length <= n)
            return s;
        var out = [];
        for (var i = 0; i < n; i++)
            out.push(s[Math.round(i * (s.length - 1) / (n - 1))]);
        return __spreadArray([], __read(new Set(out)), false);
    }
    $('card-joker').onclick = function () { return useCard('joker'); };
    $('card-words').onclick = function () { return useCard('words'); };
    $('card-auto').onclick = function () { return useCard('auto'); };
    /* ================= aiming ================= */
    function rotateAim(da) { var e = current(); if (!e || G.phase !== 'aim')
        return; e.aim += da; updateMarkers(); }
    var drag = null;
    var touches = new Map();
    var pinch = null;
    canvas.addEventListener('pointerdown', function (ev) {
        if (!G)
            return;
        touches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        canvas.setPointerCapture(ev.pointerId);
        if (touches.size === 2) {
            var _a = __read(__spreadArray([], __read(touches.values()), false), 2), a = _a[0], b = _a[1];
            pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoomWant };
            drag = null;
            return;
        }
        if (G.phase === 'aim' && touches.size === 1)
            drag = { x: ev.clientX, id: ev.pointerId };
    });
    canvas.addEventListener('pointermove', function (ev) {
        if (!touches.has(ev.pointerId))
            return;
        touches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        if (pinch && touches.size === 2) {
            var _a = __read(__spreadArray([], __read(touches.values()), false), 2), a = _a[0], b = _a[1];
            var d = Math.hypot(a.x - b.x, a.y - b.y);
            setZoom(pinch.z + (d - pinch.d) / 260);
            return;
        }
        if (!drag || ev.pointerId !== drag.id)
            return;
        var dx = ev.clientX - drag.x;
        drag.x = ev.clientX;
        rotateAim(-dx * (G.overview && zoom < 0.5 ? 0.006 : 0.004));
    });
    ['pointerup', 'pointercancel'].forEach(function (t) { return canvas.addEventListener(t, function (ev) { touches.delete(ev.pointerId); if (touches.size < 2)
        pinch = null; if (!touches.size)
        drag = null; }); });
    var hold = function (btn, da) {
        var iv = null;
        var go = function () { rotateAim(da); iv = setTimeout(go, iv ? 40 : 300); };
        btn.addEventListener('pointerdown', function (e) { e.preventDefault(); iv = null; go(); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { return btn.addEventListener(t, function () { clearTimeout(iv); iv = null; }); });
    };
    hold($('aim-left'), 0.02);
    hold($('aim-right'), -0.02);
    document.addEventListener('keydown', function (e) {
        if (!G || !$('game').classList.contains('active') || document.activeElement === $('answer'))
            return;
        if (e.key === 'ArrowLeft') {
            rotateAim(e.shiftKey ? 0.005 : 0.03);
            e.preventDefault();
        }
        if (e.key === 'ArrowRight') {
            rotateAim(e.shiftKey ? -0.005 : -0.03);
            e.preventDefault();
        }
        if (e.key === 'Escape')
            closeMenu();
        if (e.key === '+' || e.key === '=')
            setZoom(zoomWant + 0.25);
        if (e.key === '-' || e.key === '_')
            setZoom(zoomWant - 0.25);
    });
    function updateMarkers() {
        if (!G || !G.hole)
            return;
        var e = current();
        markers.visible = !!e && G.phase === 'aim';
        if (!markers.visible)
            return;
        var H = G.hole.H, ux = Math.cos(e.aim), uz = Math.sin(e.aim);
        var free = G.world.rayFree(e.ball.x, e.ball.z, ux, uz, 30);
        for (var n = 1; n <= MAX_TILES; n++) {
            var d = n * P.PER_LETTER, vis = d <= free;
            dots[n - 1].visible = vis;
            dots[n - 1].position.set(e.ball.x + ux * d, H + 0.006, e.ball.z + uz * d);
            if (nums[n]) {
                nums[n].visible = vis;
                nums[n].position.set(e.ball.x + ux * d, H + 0.4, e.ball.z + uz * d);
            }
        }
        var L = LGContent.letters(G.answer);
        ring.visible = L > 0;
        var rd = Math.min(L * P.PER_LETTER, free);
        ring.position.set(e.ball.x + ux * rd, H + 0.008, e.ball.z + uz * rd);
        arrowG.position.set(e.ball.x + ux * 0.42, H + 0.08, e.ball.z + uz * 0.42);
        arrowG.rotation.y = -e.aim + Math.PI / 2;
    }
    /* ================= cameras ================= */
    var camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(), wantPos = new THREE.Vector3(), wantTgt = new THREE.Vector3();
    var followDir = new THREE.Vector2(0, -1);
    function overviewPose(pos, tgt) {
        var b = G.hole.bounds, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
        var r = Math.hypot(b.x1 - b.x0, b.z1 - b.z0) / 2 * 0.98;
        var vf = THREE.MathUtils.degToRad(camera.fov) / 2, hf = Math.atan(Math.tan(vf) * camera.aspect);
        var dist = r / Math.sin(Math.min(vf, hf));
        var pitch = THREE.MathUtils.degToRad(58), yaw = THREE.MathUtils.degToRad(-10);
        pos.set(cx + Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist, cz + Math.cos(yaw) * Math.cos(pitch) * dist);
        tgt.set(cx, 0, cz);
    }
    function setCameraOverview(snap) { overviewPose(wantPos, wantTgt); if (snap) {
        camPos.copy(wantPos);
        camTgt.copy(wantTgt);
    } }
    /* zoom: 0 = the normal view (aim view or overview), 1 = down behind the ball at eye level,
       looking along the aim (or the roll), so you can see under tunnels and arches */
    var zoom = 0, zoomWant = 0;
    var basePos = new THREE.Vector3(), baseTgt = new THREE.Vector3(), eyePos = new THREE.Vector3(), eyeTgt = new THREE.Vector3();
    function setZoom(z) { zoomWant = Math.max(0, Math.min(1, z)); $('zoom-in').disabled = zoomWant >= 1; $('zoom-out').disabled = zoomWant <= 0; }
    function cameraWant(dt) {
        var e = current();
        if (!e)
            return overviewPose(wantPos, wantTgt);
        var H = G.hole.H;
        var bx = e.ball.x, bz = e.ball.z, dx, dz;
        if (G.phase === 'rolling' && G.rolling) {
            var b = G.rolling.ball, sp = Math.hypot(b.vx, b.vz);
            if (sp > 0.3) {
                var nd = new THREE.Vector2(b.vx / sp, b.vz / sp);
                followDir.lerp(nd, 0.04).normalize();
            }
            bx = b.x;
            bz = b.z;
            dx = followDir.x;
            dz = followDir.y;
            basePos.set(bx - dx * 4.2, H + 3.4, bz - dz * 4.2);
            baseTgt.set(bx + dx * 1.5, H, bz + dz * 1.5);
        }
        else {
            dx = Math.cos(e.aim);
            dz = Math.sin(e.aim);
            var back = camera.aspect < 0.9 ? 4.4 : 3.6;
            basePos.set(bx - dx * back, H + (camera.aspect < 0.9 ? 3.6 : 2.9), bz - dz * back);
            baseTgt.set(bx + dx * 2.4, H, bz + dz * 2.4);
            followDir.set(dx, dz);
        }
        if (G.overview)
            overviewPose(basePos, baseTgt);
        eyePos.set(bx - dx * 0.8, H + 0.38, bz - dz * 0.8);
        eyeTgt.set(bx + dx * 4, H + 0.12, bz + dz * 4);
        zoom += (zoomWant - zoom) * Math.min(1, (dt || 0.016) * 7);
        var k = zoom * zoom * (3 - 2 * zoom); // smoothstep
        wantPos.lerpVectors(basePos, eyePos, k);
        wantTgt.lerpVectors(baseTgt, eyeTgt, k);
    }
    $('zoom-in').onclick = function () { return setZoom(zoomWant + 0.25); };
    $('zoom-out').onclick = function () { return setZoom(zoomWant - 0.25); };
    canvas.addEventListener('wheel', function (ev) { if (!G)
        return; ev.preventDefault(); setZoom(zoomWant - ev.deltaY * 0.0015); }, { passive: false });
    $('view-btn').onclick = function () { if (!G)
        return; G.overview = !G.overview; $('view-btn').setAttribute('aria-pressed', String(G.overview)); };
    $('sound-btn').onclick = function () { SFX.enabled = !SFX.enabled; $('sound-btn').setAttribute('aria-pressed', String(SFX.enabled)); };
    $('sound-btn').setAttribute('aria-pressed', String(SFX.enabled));
    /* ================= putting ================= */
    function explain(j) {
        if (j.why === 'form')
            return T('w_form', Object.assign({}, j.vars, { have: T('f_' + j.vars.have), need: T('f_' + j.vars.need) }));
        return T('w_' + j.why, j.vars || {});
    }
    function putt() {
        if (!G || G.phase !== 'aim')
            return;
        var word = (G.answer || '').trim();
        var j = LGGrammar.judge(G.item, word, judged);
        if (j.status === 'list')
            return shoot(true, word);
        if (j.status === 'wrong')
            return shoot(false, word, explain(j));
        // right form or undecidable: the trainer judges the meaning
        G.phase = 'judge';
        refreshTurnUI();
        updateMarkers();
        $('judge-title').textContent = T('judgeTitle', { w: word });
        $('judge-why').textContent = j.status === 'form' ? T('j_form', { h: T('h_' + (G.item.form || 'any')) }) : j.why === 'spelling' ? T('j_spelling', { w: word }) : T('j_unsure');
        var parts = G.item.s.split('___');
        $('judge-sentence').innerHTML = esc(parts[0]) + '<u>' + esc(word) + '</u>' + esc(parts[1] || '');
        $('judge').hidden = false;
        $('judge-ok').focus();
        var decide = function (ok) {
            $('judge').hidden = true;
            var key = LGContent.norm(word);
            (judged[G.item.id] = judged[G.item.id] || {})[key] = ok;
            store.set('lg-judged', judged);
            G.phase = 'aim';
            shoot(ok, word, ok ? '' : T('w_rejected'));
        };
        $('judge-ok').onclick = function () { return decide(true); };
        $('judge-no').onclick = function () { return decide(false); };
    }
    function shoot(ok, word, why) {
        var e = current();
        var L = LGContent.letters(word);
        var ang = e.aim, speed;
        var byLen = G.item.a.slice().sort(function (a, b) { return LGContent.letters(a) - LGContent.letters(b); });
        var full = G.item.s.replace('___', ok ? word : byLen[Math.floor(byLen.length / 2)]);
        if (ok) {
            speed = P.speedFor(L);
            var wob = 0;
            if (S.answer === 'speak' && G.speech && G.speech.conf < 0.9)
                wob = (0.9 - G.speech.conf) * 0.6 * (Math.random() < 0.5 ? -1 : 1);
            ang += Math.max(-0.4, Math.min(0.4, wob));
            showToast(wob ? T('wobble') : T('good', { w: word, n: L }), 'good', full);
            SFX.good();
        }
        else {
            speed = P.speedFor(Math.max(3, L)) * 0.5; // quarter of the distance
            ang += (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.8);
            showToast(T('shank') + ' ' + (why ? why + ' ' : '') + T('examples', { a: spread(G.item.a, 4).join(', ') }), 'bad', full);
            SFX.shank();
        }
        e.ball.last = { x: e.ball.x, z: e.ball.z };
        e.ball.rest = { x: e.ball.x, z: e.ball.z };
        e.ball.vx = Math.cos(ang) * speed;
        e.ball.vz = Math.sin(ang) * speed;
        e.ball.still = false;
        e.strokes++;
        e.memberTurn++;
        SFX.putt(Math.min(1, speed / 7));
        G.phase = 'rolling';
        G.rolling = { e: e, ball: e.ball, t: 0 };
        $('card-help').innerHTML = '';
        refreshTurnUI();
        updateMarkers();
    }
    $('putt').onclick = putt;
    function settle() {
        var e = G.rolling.e;
        G.rolling = null;
        if (e.ball.sunk) {
            e.holed = true;
            e.scores.push(e.strokes);
            showToast(T('sunk', { name: e.name, n: e.strokes }) + ' ' + parWord(e.strokes, G.hole.def.par), 'good');
            SFX.sink();
        }
        else if (e.strokes >= MAX_STROKES) {
            e.holed = true;
            e.scores.push(MAX_STROKES);
            e.mesh.visible = false;
            showToast(T('pickedUp', { name: e.name }), 'bad');
        }
        G.phase = 'wait';
        setTimeout(function () { if (G)
            nextTurn(); }, (e.ball.sunk ? 1800 : 1300) / (window.LG_TIMESCALE || 1));
    }
    function parWord(n, par) {
        if (n === 1)
            return T('hio');
        var d = n - par;
        return d <= -2 ? T('eagle') : d === -1 ? T('birdie') : d === 0 ? T('parT') : d === 1 ? T('bogey') : T('dbl');
    }
    function holeComplete() {
        G.phase = 'done';
        var last = G.hi === G.holes.length - 1;
        $('hd-title').textContent = last ? T('results') : T('holeDone', { n: G.hi + 1 });
        var parTot = G.holes.slice(0, G.hi + 1).reduce(function (s, h) { return s + h.par; }, 0);
        var rows = G.entrants.map(function (e) { return ({ e: e, tot: e.scores.reduce(function (s, x) { return s + x; }, 0) }); }).sort(function (a, b) { return a.tot - b.tot; });
        $('hd-table').innerHTML = "<table class=\"score-table\"><thead><tr><th></th><th class=\"num\">".concat(T('strokes'), "</th><th class=\"num\">").concat(T('total'), "</th><th class=\"num\">").concat(T('vsPar'), "</th></tr></thead><tbody>") +
            rows.map(function (r) { var d = r.tot - parTot; return "<tr><td><span class=\"dot\" style=\"background:".concat(hex(r.e.color), "\"></span> ").concat(esc(r.e.name), "</td><td class=\"num\">").concat(r.e.scores[G.hi], "</td><td class=\"num\">").concat(r.tot, "</td><td class=\"num\">").concat(d > 0 ? '+' + d : d === 0 ? 'E' : d, "</td></tr>"); }).join('') + '</tbody></table>';
        var nb = $('hd-next');
        nb.textContent = last ? T('playAgain') : T('nextHole');
        nb.onclick = function () { $('hole-done').hidden = true; if (last)
            quit();
        else
            loadHole(G.hi + 1); };
        $('hole-done').hidden = false;
        nb.focus();
    }
    /* ================= toast ================= */
    var toastTimer = null;
    function showToast(text, kind, speakText) {
        var t = $('toast');
        t.className = 'toast ' + (kind || '');
        t.innerHTML = "<span>".concat(esc(text), "</span>");
        if (speakText && LGAudio.canSpeak()) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn-outline';
            b.textContent = T('hearIt');
            b.onclick = function () { return LGAudio.speak(speakText); };
            t.appendChild(b);
        }
        t.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(hideToast, kind === 'bad' ? 7000 : 4500);
    }
    function hideToast() { $('toast').hidden = true; }
    /* ================= menu ================= */
    function openMenu() { $('menu').hidden = false; $('menu-close').focus(); }
    function closeMenu() { $('menu').hidden = true; }
    $('menu-btn').onclick = openMenu;
    $('menu-close').onclick = closeMenu;
    $('menu').addEventListener('click', function (e) { if (e.target === $('menu'))
        closeMenu(); });
    $('skip-hole').onclick = function () { closeMenu(); if (!G)
        return; G.entrants.forEach(function (e) { if (!e.holed) {
        e.holed = true;
        e.scores.push(MAX_STROKES);
    } }); holeComplete(); };
    function quit() { closeMenu(); $('judge').hidden = true; disposeHole(); G = null; document.querySelectorAll('.screen').forEach(function (s) { return s.classList.toggle('active', s.id === 'setup'); }); renderSetup(); }
    $('quit').onclick = quit;
    /* ================= main loop ================= */
    var lastT = performance.now(), fpsAcc = 0, fpsN = 0, fpsT = 0;
    function frame(now) {
        requestAnimationFrame(frame);
        var ts = window.LG_TIMESCALE || 1;
        var dt = Math.min(1 / 30, (now - lastT) / 1000) * ts;
        lastT = now;
        if (!G || !G.hole || !$('game').classList.contains('active'))
            return;
        try {
            step(now, dt, ts);
        }
        catch (e) {
            G = null;
            showCrash(e, 'frame');
        }
    }
    function step(now, dt, ts) {
        var t = now / 1000 - G.t0;
        G.hole.update(t);
        G.world.snapshot(dt);
        // physics
        if (G.phase === 'rolling' && G.rolling) {
            var b = G.rolling.ball, balls_1 = G.entrants.map(function (x) { return x.ball; }).filter(function (x) { return x.onCourse; });
            var sub = Math.ceil(6 * ts), h_1 = dt / sub;
            var stopped = false;
            for (var i = 0; i < sub && !stopped; i++) {
                balls_1.forEach(function (bb) {
                    if (bb.still || bb.sunk)
                        return;
                    var ev = G.world.step(bb, h_1, balls_1);
                    ev.forEach(function (x) {
                        if (x.t === 'hit')
                            SFX.hit(x.v);
                        else if (x.t === 'click')
                            SFX.click(x.v);
                        else if (x.t === 'out') {
                            G.world.resetBall(bb, balls_1);
                            showToast(T('outReset'), 'bad');
                        }
                        else if (x.t === 'stop')
                            bb.rest = { x: bb.x, z: bb.z };
                    });
                });
                G.rolling.t += h_1;
                if (balls_1.every(function (bb) { return bb.still || bb.sunk; }))
                    stopped = true;
                if (G.rolling.t > 25) {
                    balls_1.forEach(function (bb) { bb.vx = bb.vz = 0; bb.still = true; });
                    stopped = true;
                }
            }
            if (stopped)
                settle();
        }
        else {
            // movers can still push resting balls
            var balls_2 = G.entrants.map(function (x) { return x.ball; }).filter(function (x) { return x.onCourse && !x.sunk; });
            G.entrants.forEach(function (e) {
                var b = e.ball;
                if (!b.onCourse || b.sunk)
                    return;
                b.still = false;
                var ev = G.world.step(b, dt, null);
                if (ev.some(function (x) { return x.t === 'out'; })) {
                    G.world.resetBall(b, balls_2);
                    showToast(T('outReset'), 'bad');
                    return;
                }
                b.still = Math.hypot(b.vx, b.vz) < 0.04;
                if (b.still) {
                    b.vx = b.vz = 0;
                    if (!b.rest || Math.hypot(b.x - b.rest.x, b.z - b.rest.z) > 0.02)
                        b.rest = { x: b.x, z: b.z };
                }
            });
            if (G.phase === 'aim')
                updateMarkers();
        }
        // balls
        G.entrants.forEach(function (e) {
            if (!e.mesh)
                return;
            var b = e.ball;
            if (b.sunk) {
                e.mesh.position.y = Math.max(G.hole.H - 0.25, e.mesh.position.y - dt * 1.2);
                e.mesh.position.x += (G.hole.def.cup[0] - e.mesh.position.x) * 0.3;
                e.mesh.position.z += (G.hole.def.cup[1] - e.mesh.position.z) * 0.3;
                if (e.mesh.position.y <= G.hole.H - 0.2)
                    e.mesh.visible = false;
                return;
            }
            var dx = b.x - e.mesh.position.x, dz = b.z - e.mesh.position.z, dist = Math.hypot(dx, dz);
            if (dist > 1e-5) {
                var ax = new THREE.Vector3(dz, 0, -dx).normalize();
                e.mesh.rotateOnWorldAxis(ax, dist / P.R);
            }
            e.mesh.position.set(b.x, G.hole.H + P.R, b.z);
        });
        // camera
        cameraWant(dt);
        var k = zoom > 0.6 ? 1 - Math.exp(-dt * 9) : 1 - Math.exp(-dt * (G.phase === 'rolling' ? 3.2 : 4.5));
        camPos.lerp(wantPos, k);
        camTgt.lerp(wantTgt, k);
        camera.position.copy(camPos);
        camera.lookAt(camTgt);
        // keep the ball in sight: fade whatever stands between the camera and the ball in play
        var inPlay = G.rolling ? G.rolling.e : current();
        if (inPlay && inPlay.mesh && inPlay.mesh.visible) {
            var pts = [inPlay.mesh.position.clone()];
            if (G.phase === 'aim') {
                var a = inPlay.aim;
                pts.push(new THREE.Vector3(inPlay.ball.x + Math.cos(a) * 1.2, G.hole.H + 0.1, inPlay.ball.z + Math.sin(a) * 1.2));
            }
            LG.updateOcclusion(G.hole, camera, pts, dt);
        }
        G.entrants.forEach(function (e) { if (!e.mesh)
            return; var q = e.mesh.quaternion.clone().invert().multiply(camera.quaternion); e.mesh.children.forEach(function (c) { if (c.userData.billboard)
            c.quaternion.copy(q); }); });
        renderer.render(scene, camera);
        // adaptive quality
        fpsAcc += dt;
        fpsN++;
        if (fpsAcc > 2) {
            var fps = fpsN / fpsAcc;
            fpsAcc = 0;
            fpsN = 0;
            adapt(fps);
        }
    }
    function adapt(fps) {
        if (fps < 42 && quality > 0) {
            quality--;
            if (quality === 1) {
                dpr = Math.max(1, dpr * 0.75);
                renderer.setPixelRatio(dpr);
                resize();
            }
            if (quality === 0) {
                renderer.shadowMap.enabled = false;
                scene.traverse(function (o) { if (o.material)
                    o.material.needsUpdate = true; });
            }
        }
    }
    requestAnimationFrame(frame);
    /* ================= boot ================= */
    LGI18n.apply();
    renderSetup();
    if (S.answer === 'speak')
        setTimeout(function () { return setAnswerMode('speak'); }, 300);
    window.LGGame = { setZoom: setZoom, get state() { return G; }, putt: putt, startGame: startGame, settings: S, useCard: useCard, rotateAim: rotateAim, get judged() { return judged; } };
})();
