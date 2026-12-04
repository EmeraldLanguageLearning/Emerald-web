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
/* Language Golf – two more workplaces: The Library and the Satellite
   Control Room (themes, props, on-course features, holes).               */
(function (global) {
    'use strict';
    var LG = global.LG;
    var _a = LG._, T = _a.T, M = _a.M, at = _a.at, G = _a.G, rbox = _a.rbox, cylG = _a.cylG, lathe = _a.lathe, sph = _a.sph, toon = _a.toon, basic = _a.basic, ctex = _a.ctex, wrapDraw = _a.wrapDraw, P = _a.P, rnd = _a.rnd, tex = _a.tex;
    var F = LG.featureBuilders, D = LG.decorExtra;
    var cap = function (r, len, rs) { return new T.CapsuleGeometry(r, len, 4, rs || 12); };
    var boxCol = function (x, z, w, d, r) { return ({ k: 'box', x: x, z: z, w: w, d: d, r: r || 0 }); };
    /* ================= textures ================= */
    var TX = {};
    var parquet = function () { return TX.parquet || (TX.parquet = ctex(512, function (x, s) {
        var w = s / 8, h = s / 2;
        for (var r = 0; r < 2; r++)
            for (var c = 0; c < 8; c++) {
                var off = r ? h / 2 : 0;
                for (var k = -1; k < 2; k++) {
                    var y = r * h + k * h + off;
                    var l = 38 + rnd() * 10;
                    x.fillStyle = "hsl(".concat(28 + rnd() * 6, ",").concat(45 + rnd() * 10, "%,").concat(l, "%)");
                    x.fillRect(c * w, y, w, h);
                    x.strokeStyle = 'rgba(40,20,5,.35)';
                    x.lineWidth = 2;
                    x.strokeRect(c * w + 1, y + 1, w - 2, h - 2);
                    for (var g = 0; g < 7; g++) {
                        x.strokeStyle = "rgba(60,30,10,".concat(0.05 + rnd() * 0.08, ")");
                        x.beginPath();
                        var gx = c * w + rnd() * w;
                        x.moveTo(gx, y);
                        x.lineTo(gx + rnd() * 6 - 3, y + h);
                        x.stroke();
                    }
                }
            }
    }, 1)); };
    var darkWood = function () { return TX.dw || (TX.dw = ctex(512, function (x, s) {
        x.fillStyle = '#5a3420';
        x.fillRect(0, 0, s, s);
        for (var i = 0; i < 160; i++) {
            var y = rnd() * s;
            x.strokeStyle = "rgba(".concat(rnd() > .5 ? '25,12,5' : '140,90,55', ",").concat(0.1 + rnd() * 0.15, ")");
            x.lineWidth = 1 + rnd() * 2.5;
            x.beginPath();
            for (var px = 0; px <= s; px += 16)
                x.lineTo(px, y + Math.sin(px * 0.02 + i) * 3);
            x.stroke();
        }
    }, 1)); };
    var spines = function () { return TX.spines || (TX.spines = ctex(512, function (x, s) {
        x.fillStyle = '#3b2216';
        x.fillRect(0, 0, s, s);
        var shelf = s / 4, cols = ['#7a1f1f', '#1f3d7a', '#2f5d3a', '#6b4a1f', '#3a2a5a', '#8a6a2a', '#1f1f1f', '#a33a2a', '#2a4f5f', '#5f2a3f', '#c9b48a'];
        for (var r = 0; r < 4; r++) {
            var px = 2;
            while (px < s - 4) {
                var w = 8 + rnd() * 16, h = shelf * (0.62 + rnd() * 0.3), y = r * shelf + shelf - h - 6;
                x.fillStyle = cols[Math.floor(rnd() * cols.length)];
                x.fillRect(px, y, w, h);
                x.fillStyle = 'rgba(230,200,120,.7)';
                x.fillRect(px + 2, y + h * 0.18, w - 4, 2);
                x.fillRect(px + 2, y + h * 0.75, w - 4, 2);
                x.fillStyle = 'rgba(0,0,0,.25)';
                x.fillRect(px + w - 2, y, 2, h);
                px += w + 1;
                if (rnd() < 0.05)
                    px += 20;
            }
            x.fillStyle = '#5a3420';
            x.fillRect(0, r * shelf + shelf - 6, s, 6);
        }
    }, 1)); };
    var rugTex = function () { return TX.rug || (TX.rug = ctex(256, function (x, s) {
        x.fillStyle = '#7a1f2a';
        x.fillRect(0, 0, s, s);
        x.strokeStyle = '#d9b46a';
        x.lineWidth = 6;
        x.strokeRect(14, 14, s - 28, s - 28);
        x.lineWidth = 2;
        x.strokeRect(26, 26, s - 52, s - 52);
        x.fillStyle = '#1f3d5a';
        x.beginPath();
        x.moveTo(s / 2, 50);
        x.lineTo(s - 50, s / 2);
        x.lineTo(s / 2, s - 50);
        x.lineTo(50, s / 2);
        x.fill();
        x.fillStyle = '#d9b46a';
        x.beginPath();
        x.arc(s / 2, s / 2, 18, 0, 7);
        x.fill();
    }, 1)); };
    var navyCarpet = function () { return TX.navy || (TX.navy = ctex(512, function (x, s) {
        x.fillStyle = '#2a3442';
        x.fillRect(0, 0, s, s);
        for (var i = 0; i < 9000; i++) {
            x.fillStyle = "hsl(215,".concat(12 + rnd() * 10, "%,").concat(18 + rnd() * 14, "%)");
            x.fillRect(rnd() * s, rnd() * s, 2, 2);
        }
        x.strokeStyle = 'rgba(0,0,0,.25)';
        x.lineWidth = 2;
        x.strokeRect(0, 0, s / 2, s / 2);
        x.strokeRect(s / 2, s / 2, s / 2, s / 2);
        x.strokeRect(s / 2, 0, s / 2, s / 2);
        x.strokeRect(0, s / 2, s / 2, s / 2);
    }, 1)); };
    var groundTrack = function () { return TX.gt || (TX.gt = ctex(1024, function (x, s) {
        var W = s, H = s / 2;
        x.fillStyle = '#0b1a2b';
        x.fillRect(0, 0, s, s);
        x.strokeStyle = 'rgba(80,140,200,.18)';
        x.lineWidth = 1;
        for (var i = 0; i <= 12; i++) {
            x.beginPath();
            x.moveTo(i * W / 12, 0);
            x.lineTo(i * W / 12, H);
            x.stroke();
        }
        for (var j = 0; j <= 6; j++) {
            x.beginPath();
            x.moveTo(0, j * H / 6);
            x.lineTo(W, j * H / 6);
            x.stroke();
        }
        // stylised land masses (abstract shapes)
        x.fillStyle = '#1f4a3a';
        [[0.18, 0.3, 0.09, 0.12], [0.26, 0.62, 0.06, 0.16], [0.5, 0.28, 0.06, 0.08], [0.53, 0.55, 0.07, 0.17], [0.7, 0.32, 0.15, 0.13], [0.82, 0.72, 0.06, 0.06]].forEach(function (b) {
            x.beginPath();
            for (var a = 0; a < 6.3; a += 0.3) {
                var r = 1 + Math.sin(a * 3 + b[0] * 20) * 0.18;
                x.lineTo((b[0] + Math.cos(a) * b[2] * r) * W, (b[1] + Math.sin(a) * b[3] * r) * H);
            }
            x.fill();
        });
        // three ground tracks
        [['#f2b632', 0], ['#49b190', 0.33], ['#ff6b6b', 0.66]].forEach(function (_a) {
            var _b = __read(_a, 2), c = _b[0], ph = _b[1];
            x.strokeStyle = c;
            x.lineWidth = 3;
            x.beginPath();
            for (var px = 0; px <= W; px += 4) {
                var y = H / 2 - Math.sin((px / W + ph) * Math.PI * 4) * H * 0.36;
                px ? x.lineTo(px, y) : x.moveTo(px, y);
            }
            x.stroke();
        });
        x.fillStyle = '#f2b632';
        x.beginPath();
        x.arc(W * 0.47, H / 2 - Math.sin((0.47) * Math.PI * 4) * H * 0.36, 9, 0, 7);
        x.fill();
        // telemetry panels underneath
        x.font = 'bold 26px monospace';
        x.textBaseline = 'top';
        var rows = [['BUS V', '28.1 V'], ['BATT', '86 %'], ['TEMP', '21.4 C'], ['RSSI', '-92 dBm'], ['AOS', '14:32:05'], ['LOS', '14:44:51']];
        rows.forEach(function (r, i) {
            var px = 20 + (i % 3) * (W / 3), py = H + 30 + Math.floor(i / 3) * 110;
            x.fillStyle = '#132a40';
            x.fillRect(px - 10, py - 10, W / 3 - 30, 90);
            x.fillStyle = '#7fb0d8';
            x.fillText(r[0], px, py);
            x.fillStyle = '#e8f2fa';
            x.font = 'bold 40px monospace';
            x.fillText(r[1], px, py + 34);
            x.font = 'bold 26px monospace';
        });
        x.fillStyle = '#ff6b6b';
        x.fillRect(20, H + 260, 18, 18);
        x.fillStyle = '#e8f2fa';
        x.fillText('PASS IN PROGRESS · SAT-2', 50, H + 256);
        for (var k = 0; k < 2; k++) {
            x.strokeStyle = k ? '#49b190' : '#7fb0d8';
            x.lineWidth = 3;
            x.beginPath();
            for (var px = 20; px < W - 20; px += 6) {
                var y = H + 330 + k * 70 + Math.sin(px * 0.03 + k * 2) * 18 + (rnd() - 0.5) * 8;
                px > 20 ? x.lineTo(px, y) : x.moveTo(px, y);
            }
            x.stroke();
        }
    })); };
    var raisedFloor = function () { return TX.rf || (TX.rf = ctex(256, function (x, s) {
        x.fillStyle = '#b9c4cf';
        x.fillRect(0, 0, s, s);
        x.fillStyle = '#8f9cab';
        for (var a = 10; a < s; a += 16)
            for (var b = 10; b < s; b += 16) {
                x.beginPath();
                x.arc(a, b, 3, 0, 7);
                x.fill();
            }
        x.strokeStyle = '#6f7c8b';
        x.lineWidth = 4;
        x.strokeRect(2, 2, s - 4, s - 4);
    }, 1)); };
    var consoleScreen = function () { return TX.cs || (TX.cs = ctex(256, function (x, s) {
        x.fillStyle = '#0b1a2b';
        x.fillRect(0, 0, s, s);
        x.fillStyle = '#132a40';
        x.fillRect(8, 8, s - 16, 26);
        x.fillStyle = '#7fb0d8';
        x.font = 'bold 16px monospace';
        x.fillText('TM / TC', 14, 27);
        for (var i = 0; i < 9; i++) {
            x.fillStyle = i === 4 ? '#ff6b6b' : i % 3 ? '#49b190' : '#e8f2fa';
            x.fillRect(14, 48 + i * 20, 60 + rnd() * 120, 10);
        }
        x.strokeStyle = '#f2b632';
        x.lineWidth = 2;
        x.beginPath();
        for (var px = 10; px < s - 10; px += 4) {
            var y = 236 - Math.abs(Math.sin(px * 0.05)) * 30;
            px > 10 ? x.lineTo(px, y) : x.moveTo(px, y);
        }
        x.stroke();
    })); };
    LG.THEMES.library = { name: 'The Library', sky: 0xe9dcc6, turfHue: 150, railColor: 0x5a3420, post: 0x3b2216, floor: 'parquet', floorTex: parquet, floorRepeat: 40, railMap: darkWood };
    LG.THEMES.controlroom = { name: 'Satellite Control Room', sky: 0x1c2533, turfHue: 165, railColor: 0x3a4656, post: 0x1d2226, floor: 'navy', floorTex: navyCarpet, floorRepeat: 40 };
    /* ================= library props ================= */
    P.bookshelf2 = function (w, h) {
        w = w || 3;
        h = h || 2.6;
        var g = G();
        g.add(at(M(rbox(w, h, 0.5, 0.03), toon(0xffffff, { map: darkWood() })), 0, h / 2, 0));
        var t = spines().clone();
        t.needsUpdate = true;
        t.repeat.set(w / 1.6, h / 2.6);
        [-1, 1].forEach(function (s) { return g.add(at(M(new T.PlaneGeometry(w - 0.12, h - 0.16), toon(0xffffff, { map: t }), { outline: false, cast: false }), 0, h / 2, s * 0.252, s > 0 ? 0 : Math.PI)); });
        g.add(at(M(rbox(w + 0.12, 0.1, 0.56, 0.03), 0x3b2216), 0, h + 0.05, 0));
        return g;
    };
    P.readingTable = function () {
        var g = G();
        g.add(at(M(rbox(2.2, 0.07, 1.1, 0.02), toon(0xffffff, { map: darkWood() })), 0, 0.76, 0));
        [[-0.95, -0.42], [0.95, -0.42], [-0.95, 0.42], [0.95, 0.42]].forEach(function (p) { return g.add(at(M(cylG(0.05, 0.04, 0.73, 12), 0x3b2216), p[0], 0.37, p[1])); });
        [-0.5, 0.5].forEach(function (x) {
            g.add(at(M(cylG(0.08, 0.1, 0.03, 20), 0xc9a24a), x, 0.81, -0.3));
            g.add(at(M(cylG(0.012, 0.012, 0.32, 8), 0xc9a24a), x, 0.97, -0.3));
            var shade = M(new T.CylinderGeometry(0.05, 0.16, 0.12, 24, 1, true), toon(0x1f6b3a, { side: T.DoubleSide }));
            shade.rotation.z = Math.PI / 2;
            at(shade, x, 1.15, -0.3);
            g.add(shade);
            g.add(at(M(sph(0.05, 12, 8), basic(0xfff3c0), { outline: false }), x, 1.12, -0.3));
        });
        g.add(at(M(rbox(0.32, 0.03, 0.24, 0.005), 0xf4ecd8, { outline: false }), -0.4, 0.8, 0.15, 0.2));
        g.add(at(M(rbox(0.32, 0.03, 0.24, 0.005), 0xf4ecd8, { outline: false }), 0.5, 0.8, 0.2, -0.3));
        return g;
    };
    P.woodChair = function () { return G.apply(void 0, __spreadArray(__spreadArray([at(M(rbox(0.45, 0.06, 0.45, 0.02), 0x5a3420), 0, 0.46, 0)], __read([[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].map(function (p) { return at(M(cylG(0.025, 0.025, 0.45, 8), 0x3b2216), p[0], 0.22, p[1]); })), false), [at(M(rbox(0.45, 0.5, 0.05, 0.02), 0x5a3420), 0, 0.74, 0.2)], false)); };
    P.globe = function () {
        var g = G();
        var t = ctex(256, function (x, s) { x.fillStyle = '#d9c79a'; x.fillRect(0, 0, s, s); x.fillStyle = '#7a8f5a'; for (var i = 0; i < 9; i++) {
            x.beginPath();
            x.arc(rnd() * s, 30 + rnd() * (s - 60), 14 + rnd() * 26, 0, 7);
            x.fill();
        } x.strokeStyle = 'rgba(80,60,30,.4)'; for (var i = 0; i < s; i += 32) {
            x.beginPath();
            x.moveTo(i, 0);
            x.lineTo(i, s);
            x.stroke();
        } });
        g.add(at(M(sph(0.32, 32, 20), toon(0xffffff, { map: t })), 0, 1.05, 0));
        var m = M(new T.TorusGeometry(0.36, 0.015, 8, 48, Math.PI), 0xc9a24a);
        m.rotation.z = Math.PI / 2 + 0.4;
        at(m, 0, 1.05, 0);
        g.add(m);
        g.add(at(M(lathe([[0, 0], [0.28, 0], [0.24, 0.06], [0.06, 0.12], [0.05, 0.7], [0.1, 0.72], [0, 0.72]], 32), 0x5a3420), 0, 0, 0));
        return g;
    };
    P.grandfatherClock = function () {
        var g = G(at(M(rbox(0.6, 2.2, 0.4, 0.04), toon(0xffffff, { map: darkWood() })), 0, 1.1, 0));
        g.add(at(M(cylG(0.2, 0.2, 0.02, 32), 0xf4ecd8), 0, 1.85, 0.21, 0, Math.PI / 2));
        g.add(at(M(rbox(0.012, 0.14, 0.01, 0.003), 0x1b2421, { outline: false }), 0.02, 1.88, 0.225, 0, 0, -0.5));
        g.add(at(M(cylG(0.08, 0.08, 0.02, 20), 0xc9a24a), 0, 0.9, 0.21, 0, Math.PI / 2));
        return g;
    };
    P.libraryCart = function () {
        var g = G();
        [0.25, 0.65].forEach(function (y) {
            g.add(at(M(rbox(1.1, 0.05, 0.5, 0.02), 0x8a5a3c), 0, y, 0));
            var px = -0.5;
            while (px < 0.48) {
                var w = 0.05 + rnd() * 0.05, h = 0.22 + rnd() * 0.1;
                g.add(at(M(rbox(w, h, 0.18, 0.008), [0x7a1f1f, 0x1f3d7a, 0x2f5d3a, 0x6b4a1f, 0xc9b48a][Math.floor(rnd() * 5)], { outline: false }), px + w / 2, y + 0.03 + h / 2, 0, 0, 0, (rnd() - 0.5) * 0.1));
                px += w + 0.01;
            }
        });
        [-0.53, 0.53].forEach(function (x) { return g.add(at(M(rbox(0.04, 0.85, 0.5, 0.015), 0x8a5a3c), x, 0.45, 0)); });
        [[-0.45, -0.2], [0.45, -0.2], [-0.45, 0.2], [0.45, 0.2]].forEach(function (p) { return g.add(at(M(sph(0.06, 12, 8), 0x1d2226), p[0], 0.06, p[1])); });
        g.add(at(M(cylG(0.02, 0.02, 0.5, 8), 0x9aa3a8), 0.6, 0.9, 0, 0, Math.PI / 2));
        return g;
    };
    P.cardCatalogue = function () {
        var g = G(at(M(rbox(0.9, 0.95, 0.5, 0.03), toon(0xffffff, { map: darkWood() })), 0, 0.48, 0));
        for (var r = 0; r < 4; r++)
            for (var c = 0; c < 3; c++) {
                g.add(at(M(rbox(0.24, 0.18, 0.02, 0.01), 0x6b4a33), -0.28 + c * 0.28, 0.18 + r * 0.22, 0.255));
                g.add(at(M(rbox(0.06, 0.02, 0.02, 0.006), 0xc9a24a), -0.28 + c * 0.28, 0.2 + r * 0.22, 0.27));
            }
        return g;
    };
    P.ladder = function () {
        var g = G();
        [-0.25, 0.25].forEach(function (x) { var r = M(rbox(0.06, 2.8, 0.06, 0.02), 0x5a3420); r.rotation.x = -0.18; at(r, x, 1.4, 0.25); g.add(r); });
        for (var i = 0; i < 8; i++) {
            var st = M(rbox(0.5, 0.04, 0.12, 0.01), 0x8a5a3c);
            at(st, 0, 0.3 + i * 0.32, 0.47 - i * 0.058);
            g.add(st);
        }
        [-0.25, 0.25].forEach(function (x) { return g.add(at(M(sph(0.05, 10, 8), 0xc9a24a), x, 0.05, 0.5)); });
        return g;
    };
    /* ================= control room props ================= */
    P.console = function (len, chairs) {
        var g = G();
        g.add(at(M(rbox(len, 0.75, 0.8, 0.04), 0x3a4656), 0, 0.375, 0));
        g.add(at(M(rbox(len + 0.05, 0.05, 0.9, 0.02), 0xc9ced1), 0, 0.77, 0.03));
        var n = Math.max(1, Math.round(len / 1.1));
        var _loop_1 = function (i) {
            var x = -len / 2 + (i + 0.5) * len / n;
            [-0.28, 0.28].forEach(function (dx) {
                var mon = G(at(M(rbox(0.52, 0.34, 0.03, 0.01), 0x1d2226), 0, 0, 0), at(M(new T.PlaneGeometry(0.48, 0.3), basic(0xffffff, { map: consoleScreen() }), { outline: false, cast: false }), 0, 0, 0.0161));
                at(mon, x + dx, 1.08, -0.22, -dx * 0.6, -0.08);
                g.add(mon);
            });
            g.add(at(M(rbox(0.05, 0.18, 0.04, 0.01), 0x2b3236), x, 0.88, -0.25));
            g.add(at(M(rbox(0.42, 0.02, 0.14, 0.006), 0x2b3236), x, 0.8, 0.12));
            if (chairs)
                g.add(at(P.officeChair(0x2b3236), x, 0, 0.75, Math.PI));
        };
        for (var i = 0; i < n; i++) {
            _loop_1(i);
        }
        return g;
    };
    P.videoWall = function (w, h) {
        var g = G();
        g.add(at(M(rbox(w + 0.3, h + 0.3, 0.2, 0.04), 0x111820), 0, h / 2 + 1.2, 0));
        var t = groundTrack();
        g.add(at(M(new T.PlaneGeometry(w, h), basic(0xffffff, { map: t }), { outline: false, cast: false }), 0, h / 2 + 1.2, 0.105));
        for (var i = 1; i < 4; i++)
            g.add(at(M(new T.PlaneGeometry(0.02, h), basic(0x111820), { outline: false, cast: false }), -w / 2 + i * w / 4, h / 2 + 1.2, 0.106));
        return g;
    };
    P.wallClock2 = function (label) { return G(at(M(rbox(1.1, 0.42, 0.06, 0.02), 0x111820), 0, 0, 0), at(M(new T.PlaneGeometry(1.0, 0.34), basic(0xffffff, { map: (function () { var c = document.createElement('canvas'); c.width = 256; c.height = 88; var x = c.getContext('2d'); x.fillStyle = '#0b1a2b'; x.fillRect(0, 0, 256, 88); x.fillStyle = '#ff6b6b'; x.font = 'bold 44px monospace'; x.fillText(label[1], 14, 52); x.fillStyle = '#7fb0d8'; x.font = 'bold 18px monospace'; x.fillText(label[0], 14, 80); var tt = new T.CanvasTexture(c); tt.colorSpace = T.SRGBColorSpace; return tt; })() }), { outline: false, cast: false }), 0, 0, 0.031)); };
    P.serverRack = function () {
        var g = G(at(M(rbox(0.65, 2.1, 0.9, 0.03), 0x1d2226), 0, 1.05, 0));
        g.add(at(M(rbox(0.6, 2.0, 0.02, 0.01), 0x2b3236), 0, 1.05, 0.455));
        for (var i = 0; i < 14; i++) {
            g.add(at(M(rbox(0.5, 0.06, 0.01, 0.003), 0x3a4656, { outline: false }), 0, 0.25 + i * 0.13, 0.465));
            g.add(at(M(rbox(0.025, 0.025, 0.01, 0.003), basic(i % 4 ? 0x49b190 : 0xf2b632), { outline: false }), 0.2, 0.25 + i * 0.13, 0.472));
        }
        return g;
    };
    P.dishModel = function () {
        var g = G();
        g.add(at(M(cylG(0.08, 0.12, 0.9, 16), 0xd9dde0), 0, 0.45, 0));
        var dish = M(lathe(Array.from({ length: 12 }, function (_, i) { var r = i / 11 * 0.7; return [r, r * r * 0.5]; }), 40), toon(0xf4f6f8, { side: T.DoubleSide }));
        var dg = G(dish);
        dg.rotation.x = -Math.PI / 2 + 0.7;
        dg.position.set(0, 0.95, 0);
        g.add(dg);
        g.add(at(M(cylG(0.015, 0.015, 0.55, 8), 0xb7c0c5), 0, 1.15, 0.2, 0, 0.7));
        return g;
    };
    /* ================= on-course features ================= */
    // LIBRARY: arch of stacked books; the opening is the only way through
    F.bookArch = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var cols = [0x7a1f1f, 0x1f3d7a, 0x2f5d3a, 0x6b4a1f, 0x3a2a5a, 0xc9b48a, 0x1f1f1f];
        var pillar = function (cx, w) { var y = 0; while (y < 1.5) {
            var h = 0.08 + rnd() * 0.07, d = 0.5 + rnd() * 0.12, ww = w - rnd() * 0.12;
            g.add(at(M(rbox(ww, h, d, 0.012), cols[Math.floor(rnd() * cols.length)]), cx + (rnd() - 0.5) * 0.06, y + h / 2, 0, (rnd() - 0.5) * 0.12));
            y += h;
        } };
        pillar(-(f.open / 2 + f.pw / 2), f.pw);
        pillar(f.open / 2 + f.pw / 2, f.pw);
        for (var i = 0; i < 5; i++) {
            var w = f.open + f.pw * 2 - i * 0.25;
            g.add(at(M(rbox(w, 0.1, 0.62, 0.015), cols[i % cols.length]), 0, 1.55 + i * 0.1, 0, (rnd() - 0.5) * 0.05));
        }
        g.add(at(P.sign('QUIET PLEASE', 1.1, 0.22, '#5a3420', '#f4ecd8'), 0, 2.2, 0.32));
        var cx = f.open / 2 + f.pw / 2;
        return { group: g, colliders: [boxCol(f.x - cx, f.z, f.pw, 0.6), boxCol(f.x + cx, f.z, f.pw, 0.6)], dynamic: false, kind: 'arch' };
    };
    // LIBRARY: revolving book carousel (a spinner with two arms of books)
    F.bookCarousel = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var base = G(at(M(cylG(0.35, 0.42, 0.25, 40), toon(0xffffff, { map: darkWood() })), 0, 0.125, 0), at(M(cylG(0.06, 0.06, 1.3, 16), 0xc9a24a), 0, 0.9, 0), at(M(sph(0.1, 16, 12), 0xc9a24a), 0, 1.58, 0));
        g.add(base);
        LG._.bake(base);
        var rotor = G();
        rotor.position.y = 0.26;
        rotor.userData.dynRoot = true;
        rotor.add(at(M(rbox(f.len, 0.12, 0.2, 0.04), toon(0xffffff, { map: darkWood() })), 0, 0.04, 0));
        [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++)
            rotor.add(at(M(rbox(0.06, 0.26, 0.18, 0.01), [0x7a1f1f, 0x1f3d7a, 0x2f5d3a, 0xc9b48a][i]), s * (f.len / 2 - 0.12 - i * 0.07), 0.23, 0)); });
        LG._.bake(rotor);
        g.add(rotor);
        var bar = { k: 'segment', x: f.x, z: f.z, len: f.len, ang: 0, r: 0.1, omega: f.speed };
        return { group: g, colliders: [{ k: 'circle', x: f.x, z: f.z, r: 0.42 }, bar], dynamic: false, kind: 'spinner',
            update: function (t) { bar.ang = t * f.speed; rotor.rotation.y = bar.ang; } };
    };
    // generic slow zone with any texture (library rug, control-room raised floor)
    F.slowZone = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var t = (f.tex === 'rug' ? rugTex() : f.tex === 'tiles' ? raisedFloor() : navyCarpet()).clone();
        t.needsUpdate = true;
        t.repeat.set(f.rep || 1, f.rep || 1);
        g.add(at(M(new T.PlaneGeometry(f.w, f.d), toon(0xffffff, { map: t }), { outline: false, cast: false }), 0, 0.004, 0, 0, -Math.PI / 2));
        if (f.fringe) {
            var _loop_2 = function (i) {
                [-1, 1].forEach(function (s) { return g.add(at(M(new T.PlaneGeometry(0.03, 0.1), basic(0xd9b46a), { outline: false, cast: false }), i, 0.005, s * (f.d / 2 + 0.05), 0, -Math.PI / 2)); });
            };
            for (var i = -f.w / 2 + 0.05; i < f.w / 2; i += 0.09) {
                _loop_2(i);
            }
        }
        return { group: g, colliders: [], zones: [{ k: 'slow', x: f.x, z: f.z, w: f.w, d: f.d, friction: f.friction || 2 }], dynamic: false };
    };
    // CONTROL ROOM: a console desk spanning the fairway; roll under it between the legs
    F.consoleBridge = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        g.rotation.y = f.r || 0;
        var L = f.len;
        g.add(at(M(rbox(L, 0.08, 0.9, 0.02), 0xc9ced1), 0, 0.78, 0));
        g.add(at(M(rbox(L, 0.3, 0.06, 0.02), 0x3a4656), 0, 0.6, -0.42));
        f.legs.forEach(function (x) { return g.add(at(M(rbox(0.16, 0.74, 0.8, 0.03), 0x3a4656), x, 0.37, 0)); });
        for (var i = 0; i < Math.round(L / 1.2); i++) {
            var x = -L / 2 + (i + 0.5) * L / Math.round(L / 1.2);
            var mon = G(at(M(rbox(0.56, 0.36, 0.03, 0.01), 0x1d2226), 0, 0, 0), at(M(new T.PlaneGeometry(0.52, 0.32), basic(0xffffff, { map: consoleScreen() }), { outline: false, cast: false }), 0, 0, 0.0161));
            at(mon, x, 1.08, -0.25, 0, -0.08);
            g.add(mon);
        }
        g.add(at(P.sign('FLIGHT DYNAMICS', 1.3, 0.2, '#111820', '#7fb0d8'), 0, 1.45, -0.3));
        var cs = Math.cos(f.r || 0), sn = Math.sin(f.r || 0);
        var cols = f.legs.map(function (x) { return boxCol(f.x + x * cs, f.z - x * sn, 0.16, 0.8, f.r || 0); });
        return { group: g, colliders: cols, dynamic: false, kind: 'bridge' };
    };
    // CONTROL ROOM: ground-station dish model on a turntable with a sweeping boom
    F.dishSpinner = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var base = G(at(M(cylG(0.45, 0.5, 0.2, 40), 0x3a4656), 0, 0.1, 0), at(P.sign('GS-1', 0.5, 0.14, '#111820', '#f2b632'), 0, 0.1, 0.5));
        g.add(base);
        LG._.bake(base);
        var rotor = G();
        rotor.position.y = 0.2;
        rotor.userData.dynRoot = true;
        rotor.add(at(M(rbox(f.len, 0.1, 0.14, 0.04), 0xf2b632), 0, 0.05, 0));
        rotor.add(at(P.dishModel(), 0, 0, 0));
        LG._.bake(rotor);
        g.add(rotor);
        var bar = { k: 'segment', x: f.x, z: f.z, len: f.len, ang: 0, r: 0.07, omega: f.speed };
        return { group: g, colliders: [{ k: 'circle', x: f.x, z: f.z, r: 0.5 }, bar], dynamic: false, kind: 'spinner',
            update: function (t) { bar.ang = t * f.speed; rotor.rotation.y = bar.ang; } };
    };
    // movers for these two places
    var mover = function (build, colW, colD) { return function (f, H) {
        var g = G();
        g.add(build());
        g.position.set(f.a[0], H, f.a[1]);
        if (f.ry)
            g.rotation.y = f.ry;
        var col = boxCol(f.a[0], f.a[1], colW, colD, f.ry || 0);
        return { group: g, colliders: [col], dynamic: true, kind: 'mover',
            update: function (t) { var u = 0.5 - 0.5 * Math.cos(t / f.period * Math.PI * 2); var x = f.a[0] + (f.b[0] - f.a[0]) * u, z = f.a[1] + (f.b[1] - f.a[1]) * u; g.position.x = x; g.position.z = z; col.x = x; col.z = z; } };
    }; };
    F.libraryCart = mover(function () { return P.libraryCart(); }, 1.1, 0.5);
    F.operatorChair = mover(function () { var g = P.officeChair(0x2b3236); g.add(at(P.person({ pose: 'sit', shirt: 0x3d6f8f, pants: 0x2b3236, ears: 0x1d2226 }), 0, 0, 0.0, Math.PI)); return g; }, 0.62, 0.62);
    /* ================= scenery ================= */
    D.library = function (root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, L = b.x0 - 2.6, R = b.x1 + 2.6, F_ = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry || 0)); };
        // back wall with tall windows
        root.add(at(M(rbox(44, 5, 0.3, 0.04), 0xe8dcc4), cx, 2.5, F_ - 3.4));
        for (var i = -4; i <= 4; i++) {
            root.add(at(M(rbox(1.6, 3.2, 0.06, 0.02), toon(0xffffff, { map: tex.windowsTex() }), { outline: false }), cx + i * 4.4, 2.6, F_ - 3.24));
            root.add(at(M(rbox(1.8, 0.12, 0.2, 0.02), 0x5a3420), cx + i * 4.4, 0.95, F_ - 3.2));
        }
        // shelf rows
        [[L - 1.2, cz - 4], [L - 1.2, cz], [L - 1.2, cz + 4]].forEach(function (p) { return add(P.bookshelf2(3.4, 2.6), p[0], p[1], Math.PI / 2); });
        [[R + 1.4, cz - 5], [R + 1.4, cz - 1]].forEach(function (p) { return add(P.bookshelf2(3.4, 2.6), p[0], p[1], Math.PI / 2); });
        for (var i = -2; i <= 2; i++)
            add(P.bookshelf2(3.6, 2.8), cx + i * 4, F_ - 2.6);
        root.add(at(P.ladder(), cx - 2, 0, F_ - 2.3));
        add(P.readingTable(), R + 1.6, cz + 4.2);
        add(P.woodChair(), R + 1.6, cz + 5.0, Math.PI);
        add(P.woodChair(), R + 1.0, cz + 3.4);
        add(P.person({ pose: 'sit', shirt: 0x8a5cd6, pants: 0x2b3236 }), R + 1.6, cz + 5.0, Math.PI);
        add(P.readingTable(), L - 1.0, B + 0.6);
        add(P.woodChair(), L - 1.6, B + 1.4, Math.PI);
        add(P.person({ pose: 'sit', shirt: 0x49b190, pants: 0x3d4a5c }), L - 1.6, B + 1.4, Math.PI);
        // librarian's desk
        root.add(at(M(rbox(2.4, 1.0, 0.8, 0.04), toon(0xffffff, { map: darkWood() })), R + 4.5, 0.5, B - 1.5));
        add(P.person({ shirt: 0xd8452f, pants: 0x2b3236, badge: true }), R + 4.5, B - 0.8, Math.PI);
        add(P.sign('SILENCE', 1.2, 0.3, '#5a3420', '#f4ecd8', 1.8), R + 4.5, B - 2.3);
        add(P.globe(), L - 2.8, F_ + 0.5);
        add(P.grandfatherClock(), R + 0.8, F_ - 2.9);
        add(P.cardCatalogue(), L - 0.6, F_ - 0.2, 0.3);
        add(P.plant(), R + 3.2, F_ - 1.8);
        add(P.plant(), L - 3.2, B + 2.2);
        add(P.libraryCart(), R + 2.8, cz + 1.2, 0.5);
    };
    D.controlroom = function (root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, L = b.x0 - 2.6, R = b.x1 + 2.6, F_ = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry || 0)); };
        root.add(at(M(rbox(44, 6.5, 0.3, 0.04), 0x2a3442), cx, 3.25, F_ - 4.2));
        root.add(at(P.videoWall(12, 6), cx, 0, F_ - 4.0));
        [['UTC', '14:38:12'], ['TOULOUSE', '15:38:12'], ['KOUROU', '11:38:12']].forEach(function (l, i) { return root.add(at(P.wallClock2(l), cx + 8 + (i % 2) * 1.3, 4.6 - Math.floor(i / 2) * 0.6 + (i === 2 ? 0 : 0), F_ - 4.0)); });
        // consoles inside the U (rows facing the video wall) with operators
        [[0, -1.0, 5], [0, 1.6, 5], [0, 4.2, 5]].forEach(function (r) { add(P.console(r[2], false), cx + r[0], r[1]); });
        [[-1.6, -1.0], [1.6, -1.0], [-0.5, 1.6], [1.6, 4.2]].forEach(function (p) { return add(P.person({ pose: 'sit', shirt: [0x3d6f8f, 0x2f6fd8, 0x8a5cd6, 0x49b190][Math.abs(Math.round(p[0] * 7 + p[1])) % 4], pants: 0x2b3236, ears: 0x1d2226 }), cx + p[0], p[1] + 0.7, Math.PI); });
        [[-1.6, -1.0], [1.6, -1.0], [-0.5, 1.6], [1.6, 4.2]].forEach(function (p) { return add(P.officeChair(0x2b3236), cx + p[0], p[1] + 0.75, Math.PI); });
        // side consoles and racks
        add(P.console(4, true), L - 1.2, cz, Math.PI / 2);
        add(P.console(4, true), R + 1.2, cz, -Math.PI / 2);
        for (var i = 0; i < 5; i++)
            add(P.serverRack(), R + 3.6, F_ + 0.5 + i * 0.7, -Math.PI / 2);
        for (var i = 0; i < 4; i++)
            add(P.serverRack(), L - 3.6, B - 2 - i * 0.7, Math.PI / 2);
        add(P.person({ shirt: 0xf4f6f8, pants: 0x2b3236, badge: true, ears: 0x1d2226 }), R + 2.4, B - 0.5, -2.6);
        add(P.waterCooler(), L - 2.2, F_ - 1.5);
        add(P.plant(), R + 2.6, F_ - 2.8);
        add(P.sign('PASS IN PROGRESS', 2.2, 0.36, '#3a1215', '#ff6b6b', 2.3), cx - 7.5, F_ - 3.6);
        add(P.sign('MISSION CONTROL', 2.4, 0.4, '#111820', '#7fb0d8', 2.3), cx + 7.8, B + 0.6, Math.PI);
    };
    /* ================= holes ================= */
    LG.HOLES.push({ id: 'library', theme: 'library', par: 3, tee: [-5, 5.6], cup: [5, -7.4],
        poly: [[-7, 7], [-3, 7], [-3, -1], [7, -1], [7, -9], [3, -9], [3, -4.5], [-7, -4.5]],
        obstacles: [],
        features: [
            { t: 'bookArch', x: -5, z: 2.2, open: 1.55, pw: 1.2 },
            { t: 'slowZone', x: -3.4, z: -2.75, w: 2.6, d: 3.1, tex: 'rug', fringe: true, friction: 2.2 },
            { t: 'libraryCart', a: [0.9, -1.7], b: [0.9, -3.8], period: 6, ry: Math.PI / 2 },
            { t: 'bookCarousel', x: 5, z: -4.6, len: 2.6, speed: 1.1 },
            { t: 'prop', p: 'cardCatalogue', x: 6.3, z: -1.6, r: Math.PI, col: { w: 0.9, d: 0.5 } },
            { t: 'decal', p: 'paper', x: -5.6, z: -0.6, r: 0.5 }, { t: 'decal', p: 'pencil', x: 3.6, z: -8.3, r: 0.4 }
        ] }, { id: 'controlroom', theme: 'controlroom', par: 4, tee: [-5, 5.6], cup: [5, 5.2],
        poly: [[-7, 7], [-3, 7], [-3, -3], [3, -3], [3, 7], [7, 7], [7, -7], [-7, -7]],
        obstacles: [],
        features: [
            { t: 'consoleBridge', x: -5, z: 0.2, len: 4.1, legs: [-1.95, 0, 1.95] },
            { t: 'dishSpinner', x: 0, z: -5, len: 2.9, speed: 1.0 },
            { t: 'operatorChair', a: [3.7, 1.0], b: [6.3, 1.0], period: 5.5 },
            { t: 'slowZone', x: 5, z: -5, w: 3.6, d: 3.6, tex: 'tiles', rep: 6, friction: 1.9 },
            { t: 'decal', p: 'stencil', x: 5, z: -3.4, text: 'RAISED FLOOR', c: '#f2b632' },
            { t: 'prop', p: 'serverRack', x: -6.6, z: -6.6, r: Math.PI / 4, col: { w: 0.65, d: 0.9 } },
            { t: 'decal', p: 'cable', x: -1.5, z: -5.6, r: 0.2 }, { t: 'decal', p: 'stencil', x: 5, z: 3.4, text: 'MISSION 7', c: '#7fb0d8' }
        ] });
})(window);
