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
/* Language Golf – workplace detail: people, equipment, signage, and
   on-course features (tunnels, arches, moving obstacles, timed doors,
   spinners, conveyor, slow zones). Loaded after engine.js.               */
(function (global) {
    'use strict';
    var LG = global.LG;
    var _a = LG._, T = _a.T, M = _a.M, at = _a.at, G = _a.G, rbox = _a.rbox, cylG = _a.cylG, lathe = _a.lathe, sph = _a.sph, tube = _a.tube, toon = _a.toon, basic = _a.basic, ctex = _a.ctex, P = _a.P, rnd = _a.rnd, tex = _a.tex;
    var cap = function (r, len, rs) { return new T.CapsuleGeometry(r, len, 4, rs || 12); };
    /* ================= signage ================= */
    var signCache = {};
    function signTex(text, bg, fg, w, h) {
        var k = text + bg + fg;
        if (signCache[k])
            return signCache[k];
        var c = document.createElement('canvas');
        c.width = w || 512;
        c.height = h || 128;
        var x = c.getContext('2d');
        x.fillStyle = bg;
        x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = fg;
        x.font = "800 ".concat(Math.round(c.height * 0.46), "px Montserrat, Arial, sans-serif");
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(text, c.width / 2, c.height / 2 + 4);
        var t = new T.CanvasTexture(c);
        t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = 8;
        return signCache[k] = t;
    }
    P.sign = function (text, w, h, bg, fg, post) {
        var g = G();
        var board = M(rbox(w, h, 0.05, 0.015), 0xdfe3e6);
        g.add(at(board, 0, post ? post + h / 2 : 0, 0));
        g.add(at(M(new T.PlaneGeometry(w - 0.06, h - 0.06), basic(0xffffff, { map: signTex(text, bg, fg, 512, Math.round(512 * h / w)) }), { outline: false, cast: false }), 0, post ? post + h / 2 : 0, 0.027));
        if (post)
            [-1, 1].forEach(function (s) { return g.add(at(M(cylG(0.025, 0.025, post, 10), 0x5b6064), s * (w / 2 - 0.08), post / 2, -0.02)); });
        return g;
    };
    /* ================= people ================= */
    var SKIN = [0xf1c7a5, 0xd9a47e, 0xa8714f, 0x7a4a32, 0xe8b896];
    var HAIR = [0x2b1d14, 0x5a3a22, 0x111111, 0xb88a4a, 0x7a7a7a];
    var pi = 0;
    P.person = function (o) {
        o = o || {};
        var i = pi++;
        var skin = o.skin || SKIN[i % SKIN.length], hair = o.hair || HAIR[(i * 3) % HAIR.length];
        var top = o.suit || o.shirt || 0x3d6f8f, legs = o.suit || o.pants || 0x2b3236;
        var sit = o.pose === 'sit';
        var g = G();
        var hip = sit ? 0.5 : 0.92;
        if (!sit) {
            [-1, 1].forEach(function (s) {
                g.add(at(M(cap(0.075, 0.68), legs), s * 0.1, 0.48, 0));
                g.add(at(M(rbox(0.13, 0.09, 0.26, 0.04), o.shoes || 0x2b3236), s * 0.1, 0.045, 0.04));
            });
        }
        else {
            [-1, 1].forEach(function (s) {
                var th = M(cap(0.08, 0.36), legs);
                th.rotation.x = Math.PI / 2;
                at(th, s * 0.1, hip, 0.2);
                g.add(th);
                g.add(at(M(cap(0.07, 0.36), legs), s * 0.1, 0.27, 0.42));
                g.add(at(M(rbox(0.13, 0.09, 0.26, 0.04), o.shoes || 0x2b3236), s * 0.1, 0.045, 0.47));
            });
        }
        // torso
        g.add(at(M(cap(0.19, 0.34, 20), top), 0, hip + 0.33, 0));
        if (o.vest) {
            g.add(at(M(cylG(0.205, 0.215, 0.42, 24, true), toon(0xd8f22a, { side: T.DoubleSide })), 0, hip + 0.32, 0));
            [hip + 0.22, hip + 0.4].forEach(function (y) { return g.add(at(M(cylG(0.212, 0.212, 0.035, 24, true), toon(0xd9dde0, { side: T.DoubleSide }), { outline: false }), 0, y, 0)); });
        }
        if (o.badge)
            g.add(at(M(rbox(0.07, 0.09, 0.01, 0.01), 0xffffff, { outline: false }), 0.09, hip + 0.42, 0.19));
        // arms
        [-1, 1].forEach(function (s) {
            var up = o.armsUp && s > 0;
            var a = M(cap(0.058, 0.48), top);
            if (sit) {
                a.rotation.x = -1.1;
                at(a, s * 0.26, hip + 0.38, 0.2);
            }
            else if (up) {
                a.rotation.z = -s * 2.5;
                at(a, s * 0.38, hip + 0.72, 0);
            }
            else {
                a.rotation.z = s * 0.12;
                at(a, s * 0.26, hip + 0.32, 0);
            }
            g.add(a);
            var hand = M(sph(0.055, 14, 10), o.gloves || skin, { outline: false });
            if (sit)
                at(hand, s * 0.26, hip + 0.2, 0.45);
            else if (up)
                at(hand, s * 0.62, hip + 0.92, 0);
            else
                at(hand, s * 0.29, hip + 0.02, 0);
            g.add(hand);
            if (o.wands) {
                var w = M(cylG(0.025, 0.025, 0.45, 10), basic(0xff7a1a));
                at(w, hand.position.x, hand.position.y + (up ? 0.2 : -0.2), hand.position.z);
                if (up)
                    w.rotation.z = -0.5;
                g.add(w);
            }
        });
        // head
        var hy = hip + 0.78;
        g.add(at(M(cylG(0.06, 0.07, 0.1, 14), skin), 0, hy - 0.15, 0));
        g.add(at(M(sph(0.135, 18, 12), o.hood ? o.suit : skin), 0, hy, 0));
        if (o.hood) {
            // clean-room hood with face opening + mask
            var face = M(sph(0.125, 20, 14), skin, { outline: false });
            face.scale.set(0.8, 0.55, 0.5);
            at(face, 0, hy + 0.02, 0.09);
            g.add(face);
            g.add(at(M(rbox(0.16, 0.07, 0.04, 0.02), 0x9fc7e8, { outline: false }), 0, hy - 0.04, 0.125));
        }
        else {
            var hr = M(sph(0.142, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), hair);
            hr.scale.set(1, 0.8, 1.05);
            at(hr, 0, hy + 0.02, -0.012);
            g.add(hr);
            [-0.045, 0.045].forEach(function (x) { return g.add(at(M(sph(0.016, 8, 6), 0x1b2421, { outline: false }), x, hy + 0.02, 0.125)); });
        }
        if (o.helmet) {
            g.add(at(M(sph(0.16, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), o.helmet), 0, hy + 0.04, 0));
            g.add(at(M(cylG(0.17, 0.17, 0.02, 24), o.helmet), 0, hy + 0.04, 0.02));
        }
        if (o.ears)
            [-1, 1].forEach(function (s) { return g.add(at(M(cylG(0.06, 0.06, 0.05, 16), o.ears), s * 0.15, hy, 0, 0, 0, Math.PI / 2)); });
        return g;
    };
    /* ================= office equipment ================= */
    P.filingCabinet = function (h) {
        var g = G();
        h = h || 1.3;
        g.add(at(M(rbox(0.5, h, 0.62, 0.02), 0xc9ced1), 0, h / 2, 0));
        var n = Math.round(h / 0.33);
        for (var i = 0; i < n; i++) {
            var y = 0.18 + i * (h - 0.1) / n;
            g.add(at(M(rbox(0.44, 0.005, 0.01, 0.002), 0x8a9196, { outline: false }), 0, y + 0.13, 0.311));
            g.add(at(M(rbox(0.16, 0.025, 0.03, 0.01), 0x5b6064), 0, y + 0.02, 0.32));
            g.add(at(M(rbox(0.08, 0.04, 0.005, 0.002), 0xffffff, { outline: false }), 0, y + 0.08, 0.313));
        }
        return g;
    };
    P.copier = function () {
        var g = G();
        g.add(at(M(rbox(0.75, 0.9, 0.65, 0.04), 0xeceeef), 0, 0.45, 0));
        g.add(at(M(rbox(0.75, 0.12, 0.65, 0.03), 0x5b6064), 0, 0.96, 0));
        g.add(at(M(rbox(0.3, 0.03, 0.2, 0.01), basic(0x7fd0e8)), 0.15, 1.03, 0.22, 0, -0.4));
        g.add(at(M(rbox(0.36, 0.02, 0.28, 0.005), 0xfbfbfb), -0.48, 0.7, 0));
        for (var i = 0; i < 3; i++)
            g.add(at(M(rbox(0.66, 0.006, 0.01, 0.002), 0xa3aaae, { outline: false }), 0, 0.2 + i * 0.22, 0.326));
        return g;
    };
    P.coffeeCorner = function () {
        var g = G();
        g.add(at(M(rbox(2.4, 0.9, 0.6, 0.02), 0xf4f1ea), 0, 0.45, 0));
        g.add(at(M(rbox(2.44, 0.04, 0.64, 0.01), 0x6b4a33), 0, 0.92, 0));
        for (var i = 0; i < 4; i++)
            g.add(at(M(rbox(0.56, 0.8, 0.01, 0.01), 0xe9e4da, { outline: false }), -0.9 + i * 0.6, 0.45, 0.301));
        // coffee machine
        g.add(at(M(rbox(0.36, 0.5, 0.36, 0.04), 0x2b3236), -0.6, 1.19, 0));
        g.add(at(M(rbox(0.2, 0.06, 0.02, 0.01), basic(0x49b190)), -0.6, 1.33, 0.18));
        g.add(at(P.mug(0xffffff, 0.6), -0.6, 0.98, 0.08));
        [0.2, 0.35, 0.5].forEach(function (x, i) { return g.add(at(P.mug([0x2f6fd8, 0xd8452f, 0xf2b632][i], 0.6), x, 0.94, 0.1)); });
        g.add(at(M(cylG(0.13, 0.11, 0.08, 24), 0xeeeeee), 0.85, 0.98, 0));
        for (var i = 0; i < 5; i++)
            g.add(at(M(sph(0.05, 10, 8), [0xf2b632, 0x7fbf4f, 0xd8452f][i % 3], { outline: false }), 0.8 + (i % 3) * 0.05, 1.04, -0.04 + (i % 2) * 0.06));
        // wall cabinets
        g.add(at(M(rbox(2.4, 0.6, 0.35, 0.02), 0xf4f1ea), 0, 1.85, -0.12));
        return g;
    };
    P.meetingRoom = function () {
        var g = G();
        var glass = toon(0xbfe3f2, { transparent: true, opacity: 0.35 });
        g.add(at(M(rbox(4.2, 2.4, 0.04, 0.01), glass, { outline: false, cast: false }), 0, 1.2, 1.6));
        g.add(at(M(rbox(0.04, 2.4, 3.2, 0.01), glass, { outline: false, cast: false }), 2.1, 1.2, 0));
        [[0, 2.42, 1.6, 4.24, 0.06, 0.08], [2.1, 2.42, 0, 0.08, 0.06, 3.24], [2.1, 1.2, 1.6, 0.08, 2.4, 0.08], [-2.1, 1.2, 1.6, 0.08, 2.4, 0.08]].forEach(function (b) {
            return g.add(at(M(rbox(b[3], b[4], b[5], 0.01), 0x5b6064), b[0], b[1], b[2]));
        });
        g.add(at(M(rbox(0.9, 0.05, 0.02, 0.01), basic(0x49b190), { outline: false }), -0.8, 1.2, 1.625));
        g.add(at(M(lathe([[0, 0.74], [1.0, 0.74], [1.02, 0.76], [1.0, 0.78], [0, 0.78]], 48), 0xdccbb0), 0, 0, 0));
        g.add(at(M(cylG(0.05, 0.05, 0.72, 12), 0xa3aaae), 0, 0.36, 0));
        g.add(at(M(cylG(0.35, 0.35, 0.03, 24), 0xa3aaae), 0, 0.015, 0));
        for (var i = 0; i < 5; i++) {
            var a = i / 5 * Math.PI * 2;
            g.add(at(P.officeChair(0x5b6064), Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35, -a - Math.PI / 2));
        }
        g.add(at(M(rbox(0.32, 0.02, 0.22, 0.005), 0x2b3236), 0.2, 0.79, 0.1, 0.4));
        g.add(at(P.sign('MEETING ROOM', 1.2, 0.22, '#457865', '#ffffff'), -0.9, 2.15, 1.65));
        return g;
    };
    P.bookshelf = function () {
        var g = G();
        g.add(at(M(rbox(1.6, 1.9, 0.4, 0.02), 0x8a5a3c), 0, 0.95, 0));
        var cols = [0x2f6fd8, 0xd8452f, 0xf2b632, 0x49b190, 0x8a5cd6, 0x323232, 0xeeeeee];
        for (var r = 0; r < 4; r++) {
            g.add(at(M(rbox(1.52, 0.03, 0.36, 0.005), 0xa06a43, { outline: false }), 0, 0.1 + r * 0.45, 0.02));
            var x = -0.7;
            while (x < 0.68) {
                var w = 0.04 + rnd() * 0.05, h = 0.26 + rnd() * 0.12;
                g.add(at(M(rbox(w, h, 0.26, 0.006), cols[Math.floor(rnd() * cols.length)], { outline: false }), x + w / 2, 0.115 + r * 0.45 + h / 2, 0.04));
                x += w + 0.008;
            }
        }
        return g;
    };
    P.wallClock = function () { return G(at(M(cylG(0.25, 0.25, 0.05, 40), 0xffffff), 0, 0, 0, 0, Math.PI / 2), at(M(new T.TorusGeometry(0.25, 0.02, 8, 40), 0x2b3236), 0, 0, 0.0), at(M(rbox(0.015, 0.16, 0.01, 0.003), 0x1b2421, { outline: false }), 0.04, 0.05, 0.03, 0, 0, -0.6), at(M(rbox(0.015, 0.11, 0.01, 0.003), 0x1b2421, { outline: false }), -0.03, 0.03, 0.03, 0, 0, 0.9)); };
    P.coatStand = function () {
        var g = G(at(M(cylG(0.03, 0.03, 1.8, 12), 0x5b3a22), 0, 0.9, 0), at(M(cylG(0.22, 0.25, 0.04, 24), 0x5b3a22), 0, 0.02, 0));
        for (var i = 0; i < 4; i++) {
            var h = M(cylG(0.015, 0.015, 0.22, 8), 0x5b3a22);
            h.rotation.z = 0.9;
            h.rotation.y = i * Math.PI / 2;
            h.position.y = 1.7;
            g.add(h);
        }
        var coat = M(cap(0.16, 0.6), 0x3d4a5c);
        at(coat, 0.15, 1.2, 0);
        g.add(coat);
        return g;
    };
    /* ================= factory (FAL) equipment ================= */
    P.gantry = function (span, h) {
        var g = G();
        [-1, 1].forEach(function (s) { g.add(at(M(rbox(0.4, h, 0.4, 0.04), 0xf2b632), s * span / 2, h / 2, 0)); g.add(at(M(rbox(0.9, 0.12, 0.9, 0.03), 0x5b6064), s * span / 2, 0.06, 0)); });
        g.add(at(M(rbox(span + 0.6, 0.6, 0.5, 0.05), 0xf2b632), 0, h + 0.1, 0));
        g.add(at(M(rbox(0.8, 0.4, 0.7, 0.05), 0x2b3236), span * 0.15, h - 0.35, 0));
        g.add(at(M(cylG(0.02, 0.02, 2.2, 8), 0x5b6064), span * 0.15, h - 1.6, 0));
        g.add(at(M(new T.TorusGeometry(0.12, 0.035, 8, 20, Math.PI * 1.4), 0xf2b632), span * 0.15, h - 2.75, 0, 0, 0, Math.PI * 1.2));
        return g;
    };
    P.engineStand = function () {
        var g = G();
        var nac = M(lathe([[0.85, -1.4], [0.95, -1.1], [0.95, 0.8], [0.72, 1.3], [0.62, 1.3], [0.78, -1.2], [0.85, -1.4]], 48), 0xdfe4e8);
        nac.rotation.z = -Math.PI / 2;
        nac.position.y = 1.4;
        g.add(nac);
        var fan = M(cylG(0.8, 0.8, 0.05, 40), 0x3a4146, { outline: false });
        fan.rotation.z = Math.PI / 2;
        fan.position.set(1.32, 1.4, 0);
        g.add(fan);
        for (var i = 0; i < 16; i++) {
            var b = M(rbox(0.04, 0.7, 0.12, 0.01), 0x9aa3a8, { outline: false });
            b.position.set(1.33, 1.4, 0);
            b.rotation.x = i / 16 * Math.PI * 2;
            b.translateY(0.38);
            b.rotateY(0.5);
            g.add(b);
        }
        var sp = M(lathe([[0, 0], [0.22, 0], [0, 0.4]], 24), 0xf4f6f8);
        sp.rotation.z = -Math.PI / 2;
        sp.position.set(1.34, 1.4, 0);
        g.add(sp);
        g.add(at(M(rbox(2.6, 0.2, 1.4, 0.05), 0x2f6fd8), 0, 0.25, 0));
        [-0.9, 0.9].forEach(function (x) { g.add(at(M(rbox(0.15, 0.6, 1.3, 0.04), 0x2f6fd8), x, 0.6, 0)); });
        [[-1.1, -0.6], [1.1, -0.6], [-1.1, 0.6], [1.1, 0.6]].forEach(function (p) { var w = M(cylG(0.12, 0.12, 0.08, 18), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.12, p[1]); g.add(w); });
        return g;
    };
    P.wingJig = function () {
        var g = G();
        var ws = new T.Shape();
        ws.moveTo(0, 0);
        ws.lineTo(4, 0);
        ws.lineTo(3.2, 9);
        ws.lineTo(1.9, 9);
        ws.lineTo(0, 0);
        var wg = new T.ExtrudeGeometry(ws, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 3 });
        var w = M(wg, 0x9bbf6a);
        w.rotation.x = -Math.PI / 2;
        w.position.set(-2, 1.5, 0);
        g.add(w);
        // ribs visible (lines) + jig towers
        for (var i = 0; i < 4; i++) {
            g.add(at(M(rbox(0.3, 1.5, 0.3, 0.04), 0xf2b632), -1.4 + (i % 2) * 2.8, 0.75, -1 - Math.floor(i / 2) * 5));
        }
        g.add(at(M(rbox(3.2, 0.25, 0.3, 0.04), 0xf2b632), 0, 1.45, -1));
        g.add(at(M(rbox(3.2, 0.25, 0.3, 0.04), 0xf2b632), 0, 1.45, -6));
        return g;
    };
    P.partsRack = function () {
        var g = G();
        [-0.9, 0.9].forEach(function (x) { return [-0.3, 0.3].forEach(function (z) { return g.add(at(M(rbox(0.06, 2.0, 0.06, 0.01), 0x2f6fd8), x, 1.0, z)); }); });
        for (var r = 0; r < 4; r++) {
            g.add(at(M(rbox(1.9, 0.04, 0.7, 0.01), 0xf2b632), 0, 0.2 + r * 0.55, 0));
            for (var i = 0; i < 4; i++)
                g.add(at(M(rbox(0.38, 0.22, 0.5, 0.03), [0x2f6fd8, 0xd8452f, 0x49b190, 0xf2b632][(r + i) % 4]), -0.66 + i * 0.44, 0.33 + r * 0.55, 0));
        }
        return g;
    };
    /* ================= clean room equipment ================= */
    P.tvacChamber = function () {
        var g = G();
        var body = M(cylG(1.6, 1.6, 4.5, 56), 0xd9dde0);
        body.rotation.z = Math.PI / 2;
        body.position.set(0, 1.9, 0);
        g.add(body);
        var ring = M(new T.TorusGeometry(1.6, 0.12, 10, 56), 0xb7c0c5);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(2.25, 1.9, 0);
        g.add(ring);
        var inner = M(cylG(1.5, 1.5, 0.02, 56), 0x2b3236, { outline: false });
        inner.rotation.z = Math.PI / 2;
        inner.position.set(2.26, 1.9, 0);
        g.add(inner);
        var door = M(lathe([[0, 0], [1.62, 0], [1.62, 0.12], [1.2, 0.35], [0, 0.42]], 48), 0xc9cfd2);
        door.rotation.z = -Math.PI / 2;
        door.rotation.y = 0;
        var dg = G(door);
        dg.position.set(2.3, 1.9, 1.62);
        dg.rotation.y = -1.9;
        g.add(dg);
        for (var i = 0; i < 4; i++)
            g.add(at(M(rbox(0.3, 0.6, 3.6, 0.05), 0x7d868b), -1.6 + i * 1.07, 0.3, 0));
        g.add(at(M(cylG(0.12, 0.12, 2, 16), 0x9aa3a8), -2.0, 3.6, 0));
        g.add(at(P.sign('TVAC 2', 1.0, 0.3, '#2b3236', '#ffffff'), 0, 3.7, 0.95));
        return g;
    };
    P.gowningBench = function () {
        var g = G();
        g.add(at(M(rbox(2.0, 0.08, 0.45, 0.02), 0xf4f6f7), 0, 0.45, 0));
        [-0.85, 0.85].forEach(function (x) { return g.add(at(M(rbox(0.06, 0.45, 0.4, 0.02), 0xb7c0c5), x, 0.22, 0)); });
        g.add(at(M(rbox(2.0, 1.6, 0.06, 0.02), 0xf4f6f7), 0, 1.3, -0.3));
        for (var i = 0; i < 4; i++) {
            g.add(at(M(cylG(0.015, 0.015, 0.1, 8), 0x9aa3a8), -0.75 + i * 0.5, 1.75, -0.24, 0, Math.PI / 2));
            g.add(at(M(cap(0.14, 0.55), 0xffffff), -0.75 + i * 0.5, 1.4, -0.12));
        }
        return g;
    };
    P.particleCounter = function () { return G.apply(void 0, __spreadArray([at(M(rbox(0.3, 0.2, 0.25, 0.04), 0xf4f6f7), 0, 1.2, 0), at(M(rbox(0.18, 0.08, 0.01, 0.01), basic(0x49b190)), 0, 1.22, 0.13)], __read([0, 2.1, 4.2].map(function (a) { var l = M(cylG(0.015, 0.015, 1.15, 8), 0x9aa3a8); l.position.set(Math.cos(a) * 0.18, 0.55, Math.sin(a) * 0.18); l.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3); return l; })), false)); };
    P.laminarWall = function (w) {
        var g = G();
        var grille = ctex(256, function (x, s) { x.fillStyle = '#eef3f4'; x.fillRect(0, 0, s, s); x.fillStyle = '#c9d2d5'; for (var i = 6; i < s; i += 12)
            for (var j = 6; j < s; j += 12) {
                x.beginPath();
                x.arc(i, j, 3, 0, 7);
                x.fill();
            } }, 1);
        grille.repeat.set(w / 1.2, 2);
        g.add(at(M(new T.PlaneGeometry(w, 2.4), toon(0xffffff, { map: grille }), { outline: false, cast: false }), 0, 1.6, 0));
        return g;
    };
    /* ================= airport equipment ================= */
    P.jetBridge = function () {
        var g = G();
        g.add(at(M(rbox(9, 2.6, 2.4, 0.1), 0xd9dde0), -4.5, 4.2, 0));
        g.add(at(M(rbox(7, 2.5, 2.3, 0.1), 0xc9cfd2), 3, 4.1, 0));
        for (var x = -8.5; x < 6; x += 1.2)
            g.add(at(M(rbox(0.7, 1.0, 0.04, 0.02), toon(0xffffff, { map: tex.windowsTex() }), { outline: false }), x, 4.4, 1.22));
        g.add(at(M(rbox(2.6, 2.9, 2.8, 0.12), 0xb7c0c5), 7, 4.15, 0));
        g.add(at(M(rbox(2.4, 0.3, 3.0, 0.05), 0x2b3236), 7.2, 5.6, 0));
        [5.5].forEach(function (x) { g.add(at(M(rbox(0.3, 2.8, 0.3, 0.04), 0x8a979d), x, 1.4, 0)); [-0.6, 0.6].forEach(function (z) { var w = M(cylG(0.35, 0.35, 0.3, 24), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, x, 0.35, z); g.add(w); }); });
        g.add(at(M(cylG(1.4, 1.4, 4, 40), 0xc9cfd2), -10.5, 2, 0));
        g.add(at(P.sign('GATE 12', 1.6, 0.5, '#f2d232', '#1b2421'), -4.5, 4.9, 1.25));
        return g;
    };
    P.fuelTruck = function () {
        var g = G();
        g.add(at(M(rbox(1.8, 1.6, 2.2, 0.15), 0xe9ecee), 3.2, 1.3, 0));
        g.add(at(M(rbox(0.06, 0.7, 2.0, 0.03), toon(0xffffff, { map: tex.windowsTex() }), { outline: false }), 4.11, 1.6, 0));
        var tank = M(cylG(1.05, 1.05, 5, 40), 0xf4f6f8);
        tank.rotation.z = Math.PI / 2;
        tank.position.set(-0.6, 1.65, 0);
        g.add(tank);
        [-1, 1].forEach(function (s) { return g.add(at(M(rbox(5, 0.25, 0.04, 0.02), 0xd8452f, { outline: false }), -0.6, 1.65, s * 1.04)); });
        g.add(at(M(rbox(7.2, 0.3, 2.0, 0.05), 0x2b3236), 0.4, 0.55, 0));
        [[3.2, 1], [3.2, -1], [-1.5, 1], [-1.5, -1], [-2.6, 1], [-2.6, -1]].forEach(function (p) { var w = M(cylG(0.45, 0.45, 0.35, 28), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.45, p[1]); g.add(w); });
        g.add(at(P.sign('JET A-1', 1.4, 0.4, '#ffffff', '#d8452f'), -0.6, 1.7, 1.08));
        return g;
    };
    P.beltLoader = function () {
        var g = G();
        g.add(at(M(rbox(3.4, 0.5, 1.4, 0.1), 0xf2d232), 0, 0.55, 0));
        var belt = M(rbox(5.5, 0.15, 0.9, 0.05), 0x2b3236);
        belt.position.set(0.6, 1.9, 0);
        belt.rotation.z = 0.38;
        g.add(belt);
        [-1, 1].forEach(function (s) { var r = M(rbox(5.5, 0.08, 0.05, 0.02), 0xf2d232); r.position.set(0.6, 2.05, s * 0.47); r.rotation.z = 0.38; g.add(r); });
        [[-1.2, -0.65], [1.2, -0.65], [-1.2, 0.65], [1.2, 0.65]].forEach(function (p) { var w = M(cylG(0.3, 0.3, 0.25, 24), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.3, p[1]); g.add(w); });
        g.add(at(P.suitcase(), 1.8, 2.45, 0, 0, 0, 0.38));
        return g;
    };
    P.windsock = function () {
        var g = G(at(M(cylG(0.05, 0.06, 5, 12), 0x9aa3a8), 0, 2.5, 0));
        for (var i = 0; i < 5; i++) {
            var r0 = 0.32 - i * 0.045, r1 = 0.32 - (i + 1) * 0.045;
            var s = M(cylG(r1, r0, 0.42, 24, true), toon(i % 2 ? 0xffffff : 0xff7a1a, { side: T.DoubleSide }));
            s.rotation.z = Math.PI / 2 + 0.18;
            s.position.set(0.25 + i * 0.42, 4.85 - i * 0.075, 0);
            g.add(s);
        }
        return g;
    };
    P.terminal = function (w) {
        var g = G();
        g.add(at(M(rbox(w, 7, 3, 0.1), 0xe8e2d6), 0, 3.5, 0));
        g.add(at(M(rbox(w - 1, 3.2, 0.08, 0.04), toon(0xffffff, { map: tex.windowsTex() }), { outline: false }), 0, 3.6, 1.52));
        for (var x = -w / 2 + 2; x < w / 2; x += 3)
            g.add(at(M(rbox(0.15, 3.4, 0.15, 0.03), 0x5b6064), x, 3.6, 1.56));
        g.add(at(M(rbox(w + 1, 0.4, 4, 0.08), 0xc9cfd2), 0, 7.1, 0.2));
        return g;
    };
    P.landingGear = function () {
        var g = G();
        g.add(at(M(cylG(0.09, 0.11, 1.4, 18), 0xb7c0c5), 0, 0.7, 0));
        g.add(at(M(rbox(0.16, 0.16, 1.0, 0.04), 0xb7c0c5), 0, 0.42, 0));
        [-0.42, 0.42].forEach(function (z) {
            var tyre = M(new T.TorusGeometry(0.28, 0.13, 16, 40), 0x1d2226);
            at(tyre, 0, 0.41, z);
            g.add(tyre);
            g.add(at(M(cylG(0.2, 0.2, 0.2, 28), 0xc9cfd2), 0, 0.41, z, 0, Math.PI / 2));
        });
        return g;
    };
    P.edgeLight = function (color) { return G(at(M(cylG(0.04, 0.05, 0.22, 12), 0xf2d232), 0, 0.11, 0), at(M(sph(0.06, 14, 10), basic(color)), 0, 0.26, 0)); };
    /* ================= on-course features ================= */
    var F = LG.featureBuilders;
    // generic helpers for colliders (physics reads these)
    var boxCol = function (x, z, w, d, r) { return ({ k: 'box', x: x, z: z, w: w, d: d, r: r || 0 }); };
    // OFFICE: desk-fan windmill — legs either side of an opening, blades sweep the opening
    F.deskFan = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var stat = G();
        [-1, 1].forEach(function (sd) { stat.add(at(M(rbox(0.3, 2.0, 0.3, 0.05), 0xeceeef), sd * 0.62, 1.0, -0.15)); stat.add(at(M(rbox(0.42, 0.06, 0.5, 0.025), 0xc9ced1), sd * 0.62, 0.03, -0.15)); });
        stat.add(at(M(rbox(1.56, 0.2, 0.34, 0.06), 0xeceeef), 0, 2.02, -0.15));
        stat.add(at(M(cylG(0.05, 0.05, 0.9, 14), 0xb7c0c5), 0, 1.52, -0.12));
        stat.add(at(M(sph(0.2, 24, 16), 0xeceeef), 0, 1.0, -0.12));
        var cage = M(new T.TorusGeometry(0.98, 0.03, 8, 64), 0xb7c0c5);
        at(cage, 0, 1.0, 0.12);
        stat.add(cage);
        for (var i = 0; i < 12; i++) {
            var sp = M(cylG(0.01, 0.01, 1.96, 6), 0xb7c0c5, { outline: false });
            sp.rotation.z = i / 12 * Math.PI;
            at(sp, 0, 1.0, 0.14);
            stat.add(sp);
        }
        stat.add(at(P.sign('DESK FAN 3000', 0.9, 0.16, '#2b3236', '#ffffff'), 0, 2.02, 0.03));
        // filing pedestals blocking the rest of the fairway
        f.block.forEach(function (b) { return stat.add(at(P.filingCabinet(0.62), b[0], 0, -0.15, 0)); });
        g.add(stat);
        LG._.bake(stat);
        var rotor = G();
        rotor.position.set(0, 1.0, 0.2);
        rotor.userData.dynRoot = true;
        rotor.add(at(M(sph(0.12, 20, 14), 0x49b190), 0, 0, 0.02));
        for (var i = 0; i < 3; i++) {
            var bl = new T.Shape();
            bl.moveTo(-0.06, 0.1);
            bl.quadraticCurveTo(-0.32, 0.6, -0.08, 0.92);
            bl.quadraticCurveTo(0.3, 0.75, 0.08, 0.1);
            var bm = M(new T.ExtrudeGeometry(bl, { depth: 0.015, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }), toon(0x8fd3c0, { transparent: true, opacity: 0.92 }));
            bm.rotation.z = i / 3 * Math.PI * 2;
            rotor.add(bm);
        }
        LG._.bake(rotor);
        g.add(rotor);
        var cols = [boxCol(f.x - 0.62, f.z - 0.15, 0.3, 0.3), boxCol(f.x + 0.62, f.z - 0.15, 0.3, 0.3)];
        f.block.forEach(function (b) { return cols.push(boxCol(f.x + b[0], f.z - 0.15, 0.5, 0.62)); });
        var ang = 0;
        return { group: g, colliders: cols, dynamic: false, kind: 'windmill',
            update: function (t) { ang = -t * 1.6; rotor.rotation.z = ang; },
            // the gap under the hub is blocked while a blade points down (±20°)
            blocked: function () { for (var i = 0; i < 3; i++) {
                var a = ((ang + i / 3 * Math.PI * 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
                if (Math.abs(a - Math.PI) < 0.35)
                    return true;
            } return false; },
            gate: { x: f.x, z: f.z, w: 0.94 } };
    };
    // OFFICE: oversized monitor arch — ball rolls under the screen between the feet
    F.monitorArch = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        g.add(at(M(rbox(2.6, 1.45, 0.09, 0.04), 0x1d2226), 0, 1.32, 0));
        g.add(at(M(new T.PlaneGeometry(2.48, 1.33), basic(0xffffff, { map: tex.screenTex() }), { outline: false, cast: false }), 0, 1.32, 0.047));
        g.add(at(M(new T.PlaneGeometry(2.48, 1.33), basic(0xffffff, { map: tex.screenTex() }), { outline: false, cast: false }), 0, 1.32, -0.047, Math.PI));
        [-1, 1].forEach(function (s) { g.add(at(M(rbox(0.12, 0.62, 0.12, 0.03), 0x2b3236), s * 1.05, 0.31, 0)); g.add(at(M(rbox(0.34, 0.06, 0.5, 0.025), 0x2b3236), s * 1.05, 0.03, 0)); });
        g.add(at(M(rbox(0.5, 0.1, 0.04, 0.02), basic(0x49b190), { outline: false }), 0, 0.68, 0.05));
        return { group: g, colliders: [boxCol(f.x - 1.05, f.z, 0.34, 0.5), boxCol(f.x + 1.05, f.z, 0.34, 0.5)], dynamic: false };
    };
    // generic mover: a prop sliding back and forth along a segment
    var mover = function (build, colW, colD) { return function (f, H) {
        var g = G();
        var body = build();
        g.add(body);
        g.position.set(f.a[0], H, f.a[1]);
        if (f.ry)
            g.rotation.y = f.ry;
        var col = boxCol(f.a[0], f.a[1], colW, colD, f.ry || 0);
        return { group: g, colliders: [col], dynamic: true, kind: 'mover',
            update: function (t) {
                var u = 0.5 - 0.5 * Math.cos(t / f.period * Math.PI * 2);
                var x = f.a[0] + (f.b[0] - f.a[0]) * u, z = f.a[1] + (f.b[1] - f.a[1]) * u;
                g.position.x = x;
                g.position.z = z;
                col.x = x;
                col.z = z;
                if (f.spin) {
                    g.rotation.y = (f.ry || 0) + Math.sin(t * 0.8) * 0.5;
                    col.r = g.rotation.y;
                }
            } };
    }; };
    F.rollingChair = mover(function () { return P.officeChair(0xd9701a); }, 0.62, 0.62);
    F.agv = mover(function () { var g = P.agv(); g.add(at(P.toolbox(0x2f6fd8), 0.2, 0.42, 0, 0.3)); return g; }, 1.8, 1.1);
    F.tug = mover(function () { return P.tug(); }, 2.4, 1.4);
    // FAL: fuselage-barrel tunnel with jig cradles closing the sides
    F.barrelTunnel = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var R = 0.95, L = f.len;
        var skin = M(cylG(R, R, L, 56, true), toon(0xdfe5e8, { side: T.DoubleSide }));
        skin.rotation.z = Math.PI / 2;
        skin.position.y = R - 0.18;
        g.add(skin);
        var prim = M(cylG(R - 0.03, R - 0.03, L - 0.01, 56, true), toon(0x9bbf6a, { side: T.BackSide }), { outline: false });
        prim.rotation.z = Math.PI / 2;
        prim.position.y = R - 0.18;
        g.add(prim);
        for (var x = -L / 2 + 0.2; x <= L / 2; x += 0.4) {
            var fr = M(new T.TorusGeometry(R - 0.06, 0.03, 6, 56), 0x8ba85d, { outline: false });
            fr.rotation.y = Math.PI / 2;
            fr.position.set(x, R - 0.18, 0);
            g.add(fr);
        }
        [-L / 2, L / 2].forEach(function (x) { var e = M(new T.TorusGeometry(R, 0.05, 8, 56), 0xb7c0c5); e.rotation.y = Math.PI / 2; e.position.set(x, R - 0.18, 0); g.add(e); });
        for (var x = -L / 2 + 0.35; x < L / 2; x += 0.42) {
            var w = M(rbox(0.14, 0.22, 0.05, 0.06, 3), 0x22313a, { outline: false });
            w.position.set(x, R - 0.18 + R * Math.sin(0.35), R * Math.cos(0.35) - 0.005);
            w.rotation.x = -0.35;
            g.add(w);
        }
        // rivet lines (decals)
        g.add(at(M(new T.PlaneGeometry(L, 0.86), basic(0x9bbf6a), { outline: false, cast: false }), 0, 0.003, 0, 0, -Math.PI / 2)); // floor of tunnel painted primer
        // jig cradles filling the fairway either side
        f.sides.forEach(function (sd) {
            g.add(at(M(rbox(L, 0.45, sd[1], 0.05), toon(0xffffff, { map: tex.hazardTex() })), 0, 0.22, sd[0]));
            [-L / 2 + 0.3, L / 2 - 0.3].forEach(function (x) { return g.add(at(M(rbox(0.25, 1.0, 0.25, 0.04), 0xf2b632), x, 0.5, sd[0] - Math.sign(sd[0]) * (sd[1] / 2 - 0.15))); });
        });
        g.add(at(P.sign('SECTION 15', 0.9, 0.24, '#2b3236', '#f2d232'), 0, R * 2 - 0.05, 0, 0, 0, 0));
        var cols = [boxCol(f.x, f.z - 0.84, L, 0.08), boxCol(f.x, f.z + 0.84, L, 0.08)];
        f.sides.forEach(function (sd) { return cols.push(boxCol(f.x, f.z + sd[0], L, sd[1])); });
        return { group: g, colliders: cols, dynamic: false, kind: 'tunnel' };
    };
    // CLEAN ROOM: air-shower airlock — portal frames with sliding doors on a timer
    F.airlock = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var W = f.w, D = f.d;
        var frame = G();
        [-D / 2, D / 2].forEach(function (z) {
            [-1, 1].forEach(function (s) { return frame.add(at(M(rbox(0.22, 2.2, 0.3, 0.05), 0xf4f7f8), s * (W / 2 + 0.11), 1.1, z)); });
            frame.add(at(M(rbox(W + 0.66, 0.4, 0.3, 0.05), 0xf4f7f8), 0, 2.2, z));
            frame.add(at(M(rbox(0.5, 0.12, 0.02, 0.02), basic(0x49b190), { outline: false }), 0, 2.2, z + 0.16));
        });
        var _loop_1 = function (z) {
            [-1, 1].forEach(function (s) { return frame.add(at(M(cylG(0.04, 0.05, 0.08, 12), 0x9aa3a8), s * (W / 2 + 0.02), 0.9, z, 0, 0, Math.PI / 2)); });
        };
        // nozzles along the inside
        for (var z = -D / 2 + 0.4; z < D / 2; z += 0.45) {
            _loop_1(z);
        }
        frame.add(at(P.sign('AIR SHOWER', 1.1, 0.22, '#3d8fb8', '#ffffff'), 0, 2.2, D / 2 + 0.17));
        g.add(frame);
        LG._.bake(frame);
        var doors = [];
        var glass = toon(0xbfe3f2, { transparent: true, opacity: 0.55 });
        [-D / 2, D / 2].forEach(function (z, k) { return [-1, 1].forEach(function (s) {
            var d = G(at(M(rbox(W / 2, 1.9, 0.05, 0.02), glass), 0, 0.95, 0), at(M(rbox(W / 2, 0.08, 0.06, 0.02), 0xb7c0c5), 0, 1.92, 0), at(M(rbox(W / 2, 0.08, 0.06, 0.02), 0xb7c0c5), 0, 0.04, 0));
            LG._.bake(d);
            d.userData.dynRoot = true;
            d.position.set(s * W / 4, 0, z);
            g.add(d);
            doors.push({ d: d, s: s, k: k, z: z });
        }); });
        var cols = [boxCol(f.x - W / 2 - 0.11, f.z - D / 2, 0.22, 0.3), boxCol(f.x + W / 2 + 0.11, f.z - D / 2, 0.22, 0.3), boxCol(f.x - W / 2 - 0.11, f.z + D / 2, 0.22, 0.3), boxCol(f.x + W / 2 + 0.11, f.z + D / 2, 0.22, 0.3)];
        var doorCols = [boxCol(f.x, f.z - D / 2, W, 0.06), boxCol(f.x, f.z + D / 2, W, 0.06)];
        doorCols.forEach(function (c) { c.active = true; cols.push(c); });
        return { group: g, colliders: cols, dynamic: false, kind: 'doors',
            update: function (t) {
                doors.forEach(function (o) {
                    var ph = (t / f.period + o.k * 0.5) % 1; // the two doors alternate
                    var open = ph < 0.1 ? ph / 0.1 : ph < 0.45 ? 1 : ph < 0.55 ? 1 - (ph - 0.45) / 0.1 : 0;
                    o.d.position.x = o.s * (W / 4 + open * W / 2 * 0.95);
                    doorCols[o.k].active = open < 0.6;
                });
            } };
    };
    // CLEAN ROOM: reaction-wheel spinner — a rotating bar on a flywheel
    F.reactionWheel = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var base = G(at(M(cylG(0.42, 0.46, 0.22, 48), 0xd9dde0), 0, 0.11, 0), at(M(new T.TorusGeometry(0.44, 0.03, 8, 48), 0x9aa3a8), 0, 0.22, 0, 0, Math.PI / 2), at(P.sign('RW-3', 0.5, 0.14, '#2b3236', '#ffffff'), 0, 0.11, 0.47));
        g.add(base);
        LG._.bake(base);
        var rotor = G();
        rotor.position.y = 0.24;
        rotor.userData.dynRoot = true;
        rotor.add(M(cylG(0.36, 0.36, 0.08, 48), 0xc99a2e));
        rotor.add(at(M(rbox(f.len, 0.12, 0.14, 0.05), 0x3d8fb8), 0, 0.04, 0));
        [-1, 1].forEach(function (s) { return rotor.add(at(M(sph(0.09, 16, 12), 0xf4f6f7), s * f.len / 2, 0.04, 0)); });
        LG._.bake(rotor);
        g.add(rotor);
        var bar = { k: 'segment', x: f.x, z: f.z, len: f.len, ang: 0, r: 0.07, omega: f.speed };
        return { group: g, colliders: [{ k: 'circle', x: f.x, z: f.z, r: 0.46 }, bar], dynamic: false, kind: 'spinner',
            update: function (t) { bar.ang = t * f.speed; rotor.rotation.y = bar.ang; } };
    };
    // CLEAN ROOM: ESD mat — a slow zone
    F.esdMat = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var t = ctex(256, function (x, s) { x.fillStyle = '#3d8fb8'; x.fillRect(0, 0, s, s); x.strokeStyle = 'rgba(255,255,255,.18)'; for (var i = 0; i < s; i += 16) {
            x.beginPath();
            x.moveTo(i, 0);
            x.lineTo(i, s);
            x.stroke();
        } }, 1);
        t.repeat.set(f.w, f.d);
        g.add(at(M(new T.PlaneGeometry(f.w, f.d), toon(0xffffff, { map: t }), { outline: false, cast: false }), 0, 0.004, 0, 0, -Math.PI / 2));
        g.add(at(M(new T.PlaneGeometry(0.9, 0.22), basic(0xffffff, { map: signTex('ESD MAT', '#3d8fb8', '#ffffff') }), { outline: false, cast: false }), 0, 0.006, 0, 0, -Math.PI / 2));
        g.add(at(M(cylG(0.05, 0.05, 0.02, 16), 0xf2d232, { outline: false }), f.w / 2 - 0.15, 0.012, f.d / 2 - 0.15));
        return { group: g, colliders: [], zones: [{ k: 'slow', x: f.x, z: f.z, w: f.w, d: f.d, friction: 2.2 }], dynamic: false };
    };
    // AIRPORT: baggage conveyor with suitcases riding along it
    F.conveyor = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        var beltTex = ctex(128, function (x, s) { x.fillStyle = '#2b3236'; x.fillRect(0, 0, s, s); x.fillStyle = '#3a4246'; for (var i = 0; i < s; i += 16)
            x.fillRect(i, 0, 6, s); }, 1);
        beltTex.repeat.set(f.len * 2, 1);
        var belt = M(new T.PlaneGeometry(f.len, f.w), toon(0xffffff, { map: beltTex }), { outline: false, cast: false });
        belt.rotation.x = -Math.PI / 2;
        belt.position.y = 0.006;
        var st = G(belt);
        [-1, 1].forEach(function (s) { return st.add(at(M(new T.PlaneGeometry(f.len, 0.06), basic(0xf2d232), { outline: false, cast: false }), 0, 0.008, s * (f.w / 2 + 0.03), 0, -Math.PI / 2)); });
        for (var i = 0; i < 3; i++)
            st.add(at(M(new T.PlaneGeometry(0.3, 0.3), basic(0xf2d232, { map: signTex('>', '#2b3236', '#f2d232', 128, 128) }), { outline: false, cast: false }), -f.len / 2 + 0.6 + i * f.len / 3, 0.009, 0, 0, -Math.PI / 2));
        [-f.len / 2 - 0.1, f.len / 2 + 0.1].forEach(function (x) { var r = M(cylG(0.08, 0.08, f.w, 20), 0x9aa3a8); r.rotation.x = Math.PI / 2; at(r, x, 0.0, 0); st.add(r); });
        g.add(st);
        var cases = [];
        var cols = [];
        var colors = [0xd8452f, 0x2f6fd8, 0x323232];
        var _loop_2 = function (i) {
            var c = P.suitcase();
            c.children.forEach(function (m) { if (m.material && m.material.color && m.material.color.getHex() === 0xd8452f)
                m.material = toon(colors[i % 3]); });
            LG._.bake(c);
            c.rotation.y = Math.PI / 2;
            c.scale.setScalar(0.8);
            c.userData.dynRoot = true;
            g.add(c);
            var col = boxCol(f.x, f.z, 0.3, 0.65);
            cols.push(col);
            cases.push({ c: c, col: col, off: i / f.cases });
        };
        for (var i = 0; i < f.cases; i++) {
            _loop_2(i);
        }
        return { group: g, colliders: cols, zones: [{ k: 'conveyor', x: f.x, z: f.z, w: f.len, d: f.w, dir: [1, 0], speed: f.speed }], dynamic: false,
            update: function (t) {
                beltTex.offset.x = -t * f.speed * 2 % 1;
                cases.forEach(function (o) { var u = (t * f.speed / f.len + o.off) % 1; var x = -f.len / 2 + u * f.len; o.c.position.set(x, 0.01, (o.off - 0.5) * 0.2); o.col.x = f.x + x; o.col.z = f.z + o.c.position.z; o.c.visible = u > 0.04 && u < 0.96; o.col.active = o.c.visible; });
            } };
    };
    F.prop = function (f, H) {
        var g = P[f.p].apply(P, __spreadArray([], __read((f.args || [])), false));
        g.position.set(f.x, H, f.z);
        g.rotation.y = f.r || 0;
        return { group: g, colliders: f.col ? [f.col.k === 'circle' ? { k: 'circle', x: f.x, z: f.z, r: f.col.r } : boxCol(f.x, f.z, f.col.w, f.col.d, f.r)] : [], dynamic: false };
    };
    F.decal = function (f, H) {
        var g = G();
        g.position.set(f.x, H, f.z);
        if (f.p === 'sticky')
            g.add(at(M(new T.PlaneGeometry(0.3, 0.3), basic(f.c || 0xf7e463), { outline: false, cast: false }), 0, 0.004, 0, f.r || 0, -Math.PI / 2));
        if (f.p === 'paper')
            g.add(at(M(rbox(0.42, 0.006, 0.6, 0.002), 0xfbfbfb, { outline: false }), 0, 0.004, 0, f.r || 0));
        if (f.p === 'pencil') {
            var pc = M(cylG(0.03, 0.03, 0.9, 6), 0xf2b632);
            pc.rotation.set(0, f.r || 0, Math.PI / 2);
            pc.position.y = 0.03;
            g.add(pc);
        }
        if (f.p === 'cable')
            g.add(at(M(tube([[-1, 0.025, 0], [-0.3, 0.025, 0.25], [0.4, 0.025, -0.2], [1, 0.025, 0.05]], 0.03, 40), 0x2b3236), 0, 0, 0, f.r || 0));
        if (f.p === 'stencil') {
            var sm = new T.MeshBasicMaterial({ map: signTex(f.text, 'rgba(0,0,0,0)', f.c || '#f2d232', 512, 128), transparent: true, depthWrite: false });
            g.add(at(M(new T.PlaneGeometry(1.8, 0.45), sm, { outline: false, cast: false, dyn: true }), 0, 0.005, 0, f.r || 0, -Math.PI / 2));
        }
        return { group: g, colliders: f.p === 'pencil' ? [boxCol(f.x, f.z, 0.9, 0.06, f.r)] : [], dynamic: false };
    };
    // transparent stencil text needs alpha
    var _signTex = signTex;
    /* ================= extra scenery around each course ================= */
    var D = LG.decorExtra;
    D.office = function (root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, L = b.x0 - 2.6, R = b.x1 + 2.6, F_ = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry || 0)); };
        add(P.person({ pose: 'sit', shirt: 0x2f6fd8, pants: 0x2b3236, badge: true }), L - 0.4 + 0.62, cz + 0.6 - 0.0, -Math.PI / 2); // at desk 2
        add(P.person({ pose: 'sit', shirt: 0xd8452f, pants: 0x3d4a5c, badge: true }), R + 0.4 - 0.62, cz + 1.5, Math.PI / 2);
        for (var i = 0; i < 5; i++)
            add(P.filingCabinet(1.3), R + 3.2, cz - 6 + i * 0.55, -Math.PI / 2);
        add(P.copier(), R + 3.0, cz - 1.8, -Math.PI / 2);
        add(P.coffeeCorner(), cx + 8.5, F_ - 2.7, 0);
        add(P.person({ shirt: 0x49b190, pants: 0x2b3236, badge: true }), cx + 7.6, F_ - 1.5, 2.6);
        add(P.person({ shirt: 0xf4f1ea, pants: 0x3d4a5c, armsUp: false }), cx + 8.4, F_ - 1.2, -2.4);
        add(P.meetingRoom(), L - 3.6, b.z1 - 0.5, 0);
        add(P.bookshelf(), L - 4.5, cz - 6.5, Math.PI / 2);
        add(P.coatStand(), L - 1.5, F_ - 1.8);
        root.add(at(P.wallClock(), cx + 1.5, 2.55, F_ - 3.05));
        add(P.sign('OPEN SPACE · 2ND FLOOR', 2.6, 0.4, '#457865', '#ffffff', 1.4), cx - 5.5, F_ - 2.9);
    };
    D.fal = function (root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, L = b.x0 - 2.6, R = b.x1 + 2.6, F_ = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry || 0)); };
        add(P.gantry(14, 6.5), cx - 1, F_ - 5.5);
        add(P.engineStand(), R + 3.5, cz + 4.5, -0.4);
        add(P.wingJig(), L - 5.5, cz + 4, 0.3);
        add(P.partsRack(), R + 3.8, cz - 2.5, -Math.PI / 2);
        add(P.partsRack(), R + 3.8, cz - 0.3, -Math.PI / 2);
        var worker = { shirt: 0x2f4f8a, pants: 0x2f4f8a, helmet: 0xffffff, ears: 0xf2b632, shoes: 0x1d2226 };
        add(P.person(worker), cx + 3.3, F_ - 2.6, 0.3); // on the floor by the platform
        root.add(at(P.person(Object.assign({}, worker, { armsUp: true })), cx + 4.6, 1.64, F_ - 2.7, 0.2)); // on the platform
        add(P.person(Object.assign({}, worker, { helmet: 0xf2b632, vest: true })), R + 2.2, cz + 3.2, -2.2);
        add(P.person(Object.assign({}, worker, { helmet: 0xffffff })), L - 3.2, cz + 2.0, 1.2);
        add(P.sign('STATION 40', 2.0, 0.5, '#2b3236', '#f2d232', 2.2), L - 1.6, F_ - 1.2, 0.2);
        add(P.sign('FOD FREE ZONE', 1.8, 0.4, '#f2d232', '#1b2421', 1.2), R + 1.2, B + 0.4, -0.3);
        // painted floor zones
        root.add(at(M(new T.PlaneGeometry(4, 3), basic(0x9fc7a8), { outline: false, cast: false }), R + 3.5, 0.008, cz + 4.5, 0, -Math.PI / 2));
    };
    D.cleanroom = function (root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, L = b.x0 - 2.6, R = b.x1 + 2.6, F_ = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry || 0)); };
        var bunny = { suit: 0xf6f8f9, hood: true, gloves: 0x6fa8dc, shoes: 0xf6f8f9 };
        add(P.person(bunny), R + 2.4, cz + 1.2, -1.2);
        add(P.person(Object.assign({}, bunny, { armsUp: true })), R + 6.4, cz - 3.2, 2.2);
        add(P.person(bunny), L - 1.8, cz - 1.0, 1.0);
        add(P.tvacChamber(), L - 5.5, cz - 4.5, 0.25);
        add(P.gowningBench(), L - 2.5, B + 0.6, 0.2);
        add(P.particleCounter(), R + 1.3, cz - 4.8);
        root.add(at(P.laminarWall(40), cx, 0, F_ - 3.83));
        add(P.sign('ISO 8 CLEAN ROOM', 2.6, 0.45, '#3d8fb8', '#ffffff', 2.4), cx - 4, F_ - 3.6);
        add(P.sign('GOWNING', 1.2, 0.3, '#ffffff', '#3d8fb8', 1.9), L - 2.5, B + 0.25, 0.2);
    };
    D.airport = function (root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, L = b.x0 - 2.6, R = b.x1 + 2.6, F_ = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry || 0)); };
        add(P.terminal(60), cx - 6, F_ - 26);
        add(P.jetBridge(), cx - 0.2, F_ - 17.6, 0.08);
        add(P.fuelTruck(), L - 4.5, cz - 2, 1.4);
        add(P.beltLoader(), cx - 8, F_ - 10.5, -0.2);
        add(P.windsock(), L - 3, B + 2);
        var crew = { shirt: 0x2b3236, pants: 0x2b3236, vest: true, ears: 0xd8452f };
        add(P.person(Object.assign({}, crew, { armsUp: true, wands: true })), R + 0.5, F_ - 3.2, 0.6);
        add(P.person(crew), R + 2.6, cz + 1.2, -2.2);
        add(P.person(crew), L - 3.2, cz - 0.5, 1.4);
        add(P.sign('STAND 12', 1.6, 0.4, '#f2d232', '#1b2421', 1.6), R + 4.4, B - 1);
        // edge lights along the course walls
        for (var x = b.x0; x <= b.x1; x += 2)
            add(P.edgeLight(0x3d7fff), x, b.z1 + 0.6);
        for (var z = b.z0; z <= b.z1; z += 2)
            add(P.edgeLight(0x3d7fff), b.x0 - 0.6, z);
    };
    /* ================= holes with on-course workplace features ================= */
    LG.HOLES = [
        { id: 'office', theme: 'office', par: 3, tee: [0, 7.5], cup: [6.4, -7],
            poly: [[-2, 9], [2, 9], [2, -5], [8, -5], [8, -9], [-2, -9]],
            obstacles: [{ t: 'binder', x: -1.3, z: 5.6, r: 0.25 }, { t: 'mug', x: 1.3, z: -6.6 }],
            features: [
                { t: 'deskFan', x: 0, z: 3.0, block: [[-1.08], [-1.6], [1.08], [1.6]] },
                { t: 'monitorArch', x: 0, z: -1.6 },
                { t: 'rollingChair', a: [3.6, -6.0], b: [3.6, -8.0], period: 5.5, spin: true },
                { t: 'decal', p: 'sticky', x: -1.4, z: 7.8, r: 0.3 }, { t: 'decal', p: 'sticky', x: 1.5, z: 0.5, r: -0.2, c: 0xf28fb4 },
                { t: 'decal', p: 'paper', x: 1.2, z: -3.6, r: 0.4 }, { t: 'decal', p: 'pencil', x: -1.1, z: -3.8, r: 0.7 },
                { t: 'decal', p: 'cable', x: 5.5, z: -5.8, r: 0.1 },
                { t: 'prop', p: 'stapler', x: 7.3, z: -6.0, r: 0.8, col: { w: 0.6, d: 0.16 } }
            ] },
        { id: 'fal', theme: 'fal', par: 3, tee: [-6, 4.3], cup: [6.3, -2.9],
            poly: [[-8, 5.5], [-4, 5.5], [-4, 2.5], [8, 2.5], [8, -4], [4, -4], [4, -1.5], [-8, -1.5]],
            obstacles: [{ t: 'toolbox', x: -5.2, z: -0.7, r: 0.2 }, { t: 'cone', x: 7.3, z: 1.8 }],
            features: [
                { t: 'barrelTunnel', x: -0.5, z: 0.5, len: 3.2, sides: [[-1.42, 1.16], [1.42, 1.16]] },
                { t: 'agv', a: [3.0, -0.5], b: [3.0, 1.5], period: 6, ry: Math.PI / 2 },
                { t: 'decal', p: 'stencil', x: -5.5, z: 1.6, text: 'STATION 40', r: 0 },
                { t: 'decal', p: 'cable', x: 5.8, z: 0.9, r: 1.2 },
                { t: 'prop', p: 'toolbox', args: [0x2f6fd8], x: 5.0, z: -3.3, r: 0.3, col: { w: 0.75, d: 0.5 } }
            ] },
        { id: 'cleanroom', theme: 'cleanroom', par: 3, tee: [0, 6.4], cup: [0.7, -6.2],
            poly: [[-2.5, 7.5], [2.5, 7.5], [2.5, 1.5], [1.2, 1.5], [1.2, -1.5], [2.5, -1.5], [2.5, -7.5], [-2.5, -7.5], [-2.5, -1.5], [-1.2, -1.5], [-1.2, 1.5], [-2.5, 1.5]],
            obstacles: [{ t: 'rbf', x: -1.7, z: -6.6 }],
            features: [
                { t: 'esdMat', x: 0, z: 3.4, w: 5, d: 1.6 },
                { t: 'airlock', x: 0, z: 0, w: 2.4, d: 2.8, period: 5 },
                { t: 'reactionWheel', x: 0, z: -3.9, len: 2.6, speed: 1.3 },
                { t: 'prop', p: 'panelObstacle', x: 1.5, z: 5.6, r: 0.4, col: { w: 1.6, d: 0.6 } }
            ] },
        { id: 'airport', theme: 'airport', par: 3, tee: [-5, 5.6], cup: [5.6, -5],
            poly: [[-7, 7], [-3, 7], [-3, -3], [7, -3], [7, -7], [-7, -7]],
            obstacles: [{ t: 'cone', x: -3.6, z: 3.2 }, { t: 'chock', x: -6.2, z: -1.2, r: 0.4 }],
            features: [
                { t: 'prop', p: 'landingGear', x: -5, z: 1.2, r: Math.PI / 2, col: { w: 0.4, d: 1.5 } },
                { t: 'conveyor', x: 0.2, z: -5.0, len: 5.2, w: 1.3, speed: 0.8, cases: 3 },
                { t: 'tug', a: [4.3, -5.7], b: [4.3, -4.3], period: 6, ry: Math.PI / 2 },
                { t: 'decal', p: 'stencil', x: -5, z: -5.2, text: 'NO PARKING', c: '#ffffff', r: 0 }
            ] }
    ];
})(window);
