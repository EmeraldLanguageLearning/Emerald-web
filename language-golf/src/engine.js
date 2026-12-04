var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
/* Language Golf – high-detail scene engine (three.js r159, global THREE)
   Phone budget: ~150-250k triangles, < 40 draw calls after static merging,
   one 2048 soft shadow map, MSAA, device pixel ratio capped at 2.
   Look: refined cel shading (4-band toon), ink outlines (one merged draw call),
   procedural textures, beveled geometry everywhere.                         */
(function (global) {
    'use strict';
    var T = THREE;
    var LG = global.LG || (global.LG = {});
    var OUTLINE_W = 0.022;
    var rnd = (function () { var s = 1234567; return function () { return (s = (s * 16807) % 2147483647) / 2147483647; }; })();
    /* ================= geometry helpers ================= */
    var RoundedBox = /** @class */ (function (_super) {
        __extends(RoundedBox, _super);
        function RoundedBox(w, h, d, r, seg) {
            if (w === void 0) { w = 1; }
            if (h === void 0) { h = 1; }
            if (d === void 0) { d = 1; }
            if (r === void 0) { r = 0.05; }
            if (seg === void 0) { seg = 2; }
            var _this = this;
            var s = seg * 2 + 1;
            r = Math.min(w / 2, h / 2, d / 2, r);
            _this = _super.call(this, 1, 1, 1, s, s, s) || this;
            var g2 = _this.toNonIndexed();
            _this.index = null;
            _this.setAttribute('position', g2.getAttribute('position'));
            _this.setAttribute('normal', g2.getAttribute('normal'));
            _this.setAttribute('uv', g2.getAttribute('uv'));
            var p = new T.Vector3(), n = new T.Vector3();
            var box = new T.Vector3(w, h, d).divideScalar(2).subScalar(r);
            var pos = _this.attributes.position.array, nor = _this.attributes.normal.array, uv = _this.attributes.uv.array;
            var half = 0.5 / s;
            var faceTris = pos.length / 6;
            for (var i = 0, j = 0; i < pos.length; i += 3, j += 2) {
                p.fromArray(pos, i);
                n.copy(p);
                n.x -= Math.sign(n.x) * half;
                n.y -= Math.sign(n.y) * half;
                n.z -= Math.sign(n.z) * half;
                n.normalize();
                pos[i] = box.x * Math.sign(p.x) + n.x * r;
                pos[i + 1] = box.y * Math.sign(p.y) + n.y * r;
                pos[i + 2] = box.z * Math.sign(p.z) + n.z * r;
                nor[i] = n.x;
                nor[i + 1] = n.y;
                nor[i + 2] = n.z;
                // planar UVs in metres for the face this vertex belongs to
                var side = Math.floor(i / faceTris);
                if (side < 2) {
                    uv[j] = pos[i + 2];
                    uv[j + 1] = pos[i + 1];
                }
                else if (side < 4) {
                    uv[j] = pos[i];
                    uv[j + 1] = pos[i + 2];
                }
                else {
                    uv[j] = pos[i];
                    uv[j + 1] = pos[i + 1];
                }
            }
            return _this;
        }
        return RoundedBox;
    }(T.BoxGeometry));
    LG.RoundedBox = RoundedBox;
    var rbox = function (w, h, d, r, seg) {
        var mn = Math.min(w, h, d), mx = Math.max(w, h, d);
        if (mn < 0.045 || (r !== undefined && r < 0.004))
            return new T.BoxGeometry(w, h, d); // tiny parts: plain box (12 tris)
        return new RoundedBox(w, h, d, r === undefined ? mn * 0.12 : r, seg || (mx < 0.6 ? 1 : 2));
    };
    var cylG = function (rt, rb, h, seg, open) { return new T.CylinderGeometry(rt, rb, h, seg || 32, 1, !!open); };
    var lathe = function (pts, seg) { return new T.LatheGeometry(pts.map(function (p) { return new T.Vector2(p[0], p[1]); }), seg || 40); };
    var sph = function (r, ws, hs) { return new T.SphereGeometry(r, ws || 32, hs || 20); };
    var tube = function (pts, r, seg, closed) { return new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), !!closed), seg || 32, r, 10, !!closed); };
    /* smoothed normals for the outline hull (welds hard edges) */
    function outlineNormals(g) {
        if (g.getAttribute('outlineNormal'))
            return g;
        var pos = g.getAttribute('position'), nor = g.getAttribute('normal');
        var map = new Map(), key = function (i) { return Math.round(pos.getX(i) * 1e4) + '_' + Math.round(pos.getY(i) * 1e4) + '_' + Math.round(pos.getZ(i) * 1e4); };
        for (var i = 0; i < pos.count; i++) {
            var k = key(i);
            var a = map.get(k);
            if (!a)
                map.set(k, a = [0, 0, 0]);
            a[0] += nor.getX(i);
            a[1] += nor.getY(i);
            a[2] += nor.getZ(i);
        }
        var out = new Float32Array(pos.count * 3);
        for (var i = 0; i < pos.count; i++) {
            var a = map.get(key(i));
            var l = Math.hypot(a[0], a[1], a[2]) || 1;
            out[i * 3] = a[0] / l;
            out[i * 3 + 1] = a[1] / l;
            out[i * 3 + 2] = a[2] / l;
        }
        g.setAttribute('outlineNormal', new T.BufferAttribute(out, 3));
        return g;
    }
    /* ================= textures ================= */
    var MAX_ANISO = 8;
    function ctex(size, draw, rep, opts) {
        opts = opts || {};
        var c = document.createElement('canvas');
        c.width = c.height = size;
        var x = c.getContext('2d');
        draw(x, size);
        var t = new T.CanvasTexture(c);
        t.wrapS = t.wrapT = T.RepeatWrapping;
        if (!opts.data)
            t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = MAX_ANISO;
        if (rep)
            t.repeat.set(rep, rep);
        return t;
    }
    var wrapDraw = function (x, s, fn) {
        var e_1, _a, e_2, _b;
        try {
            for (var _c = __values([-s, 0, s]), _d = _c.next(); !_d.done; _d = _c.next()) {
                var ox = _d.value;
                try {
                    for (var _e = (e_2 = void 0, __values([-s, 0, s])), _f = _e.next(); !_f.done; _f = _e.next()) {
                        var oy = _f.value;
                        x.save();
                        x.translate(ox, oy);
                        fn();
                        x.restore();
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_1) throw e_1.error; }
        }
    };
    function hsl(h, s, l) { return "hsl(".concat(h, ",").concat(s, "%,").concat(l, "%)"); }
    var TEX = {};
    function turfTex(hue) {
        var k = 'turf' + hue;
        if (TEX[k])
            return TEX[k];
        return TEX[k] = ctex(512, function (x, s) {
            x.fillStyle = hsl(hue, 42, 46);
            x.fillRect(0, 0, s, s);
            var _loop_1 = function (i) {
                var px = rnd() * s, py = rnd() * s, l = 38 + rnd() * 18, a = rnd() * Math.PI;
                x.strokeStyle = hsl(hue + (rnd() * 10 - 5), 40 + rnd() * 10, l);
                x.lineWidth = 1 + rnd();
                wrapDraw(x, s, function () { x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 5, py + Math.sin(a) * 5); x.stroke(); });
            };
            for (var i = 0; i < 9000; i++) {
                _loop_1(i);
            }
        }, 0.5);
    }
    function carpetTex() {
        if (TEX.carpet)
            return TEX.carpet;
        return TEX.carpet = ctex(512, function (x, s) {
            var q = s / 2;
            for (var i = 0; i < 4; i++) {
                var tx = (i % 2) * q, ty = (i >> 1) * q;
                x.fillStyle = hsl(210, 9, 47 + (i % 3) * 1.5);
                x.fillRect(tx, ty, q, q);
                for (var k = 0; k < 2600; k++) {
                    x.fillStyle = hsl(210, 10, 41 + rnd() * 14);
                    x.fillRect(tx + rnd() * q, ty + rnd() * q, 2, 2);
                }
                // pile direction alternates (quarter turn tiles)
                x.globalAlpha = 0.04;
                x.strokeStyle = '#000';
                for (var k = 0; k < q; k += 6) {
                    x.beginPath();
                    if (i % 3 === 0) {
                        x.moveTo(tx, ty + k);
                        x.lineTo(tx + q, ty + k);
                    }
                    else {
                        x.moveTo(tx + k, ty);
                        x.lineTo(tx + k, ty + q);
                    }
                    x.stroke();
                }
                x.globalAlpha = 1;
            }
            x.strokeStyle = 'rgba(0,0,0,.1)';
            x.lineWidth = 2;
            x.strokeRect(0, 0, q, q);
            x.strokeRect(q, 0, q, q);
            x.strokeRect(0, q, q, q);
            x.strokeRect(q, q, q, q);
        }, 1);
    }
    function concreteTex(base, lines) {
        var k = 'conc' + base + lines;
        if (TEX[k])
            return TEX[k];
        return TEX[k] = ctex(1024, function (x, s) {
            x.fillStyle = base;
            x.fillRect(0, 0, s, s);
            var _loop_2 = function (i) {
                var px = rnd() * s, py = rnd() * s, r = 20 + rnd() * 90;
                var g = x.createRadialGradient(px, py, 0, px, py, r);
                var a = rnd() * 0.07;
                g.addColorStop(0, rnd() > 0.5 ? "rgba(0,0,0,".concat(a, ")") : "rgba(255,255,255,".concat(a, ")"));
                g.addColorStop(1, 'rgba(0,0,0,0)');
                x.fillStyle = g;
                wrapDraw(x, s, function () { return x.fillRect(px - r, py - r, r * 2, r * 2); });
            };
            for (var i = 0; i < 420; i++) {
                _loop_2(i);
            }
            for (var i = 0; i < 6000; i++) {
                x.fillStyle = "rgba(0,0,0,".concat(rnd() * 0.12, ")");
                x.fillRect(rnd() * s, rnd() * s, 1.5, 1.5);
            }
            if (lines) {
                x.strokeStyle = 'rgba(0,0,0,.22)';
                x.lineWidth = 3;
                x.strokeRect(0, 0, s, s);
            }
        }, 1);
    }
    function cleanFloorTex() {
        if (TEX.clean)
            return TEX.clean;
        return TEX.clean = ctex(512, function (x, s) {
            var q = s / 2;
            for (var i = 0; i < 4; i++) {
                var tx = (i % 2) * q, ty = (i >> 1) * q;
                x.fillStyle = '#e9eef0';
                x.fillRect(tx, ty, q, q);
                x.fillStyle = '#d3dadd';
                for (var a = 14; a < q; a += 18)
                    for (var b = 14; b < q; b += 18) {
                        x.beginPath();
                        x.arc(tx + a, ty + b, 3.2, 0, 7);
                        x.fill();
                    }
                x.strokeStyle = '#c4cdd1';
                x.lineWidth = 2;
                x.strokeRect(tx + 1.5, ty + 1.5, q - 3, q - 3);
            }
        }, 1);
    }
    function asphaltTex() {
        if (TEX.asph)
            return TEX.asph;
        return TEX.asph = ctex(512, function (x, s) {
            x.fillStyle = '#6f777c';
            x.fillRect(0, 0, s, s);
            for (var i = 0; i < 26000; i++) {
                var l = 30 + rnd() * 40;
                x.fillStyle = "hsl(205,4%,".concat(l, "%)");
                x.fillRect(rnd() * s, rnd() * s, 1.6, 1.6);
            }
            x.strokeStyle = 'rgba(20,20,20,.35)';
            x.lineWidth = 2;
            x.strokeRect(0, 0, s, s);
        }, 1);
    }
    function woodTex() {
        if (TEX.wood)
            return TEX.wood;
        return TEX.wood = ctex(512, function (x, s) {
            x.fillStyle = '#a06a43';
            x.fillRect(0, 0, s, s);
            for (var i = 0; i < 140; i++) {
                var y = rnd() * s;
                x.strokeStyle = "rgba(".concat(rnd() > .5 ? '60,30,10' : '220,170,120', ",").concat(0.08 + rnd() * 0.14, ")");
                x.lineWidth = 1 + rnd() * 3;
                x.beginPath();
                for (var px = 0; px <= s; px += 16)
                    x.lineTo(px, y + Math.sin(px * 0.02 + i) * 4);
                x.stroke();
            }
        }, 1);
    }
    function hazardTex() {
        if (TEX.haz)
            return TEX.haz;
        return TEX.haz = ctex(256, function (x, s) {
            x.fillStyle = '#f2b632';
            x.fillRect(0, 0, s, s);
            x.fillStyle = '#25292c';
            for (var i = -s; i < s * 2; i += 64) {
                x.beginPath();
                x.moveTo(i, 0);
                x.lineTo(i + 32, 0);
                x.lineTo(i + 32 - s, s);
                x.lineTo(i - s, s);
                x.fill();
            }
        }, 1);
    }
    function mliTex() {
        if (TEX.mli)
            return TEX.mli;
        return TEX.mli = ctex(512, function (x, s) {
            x.fillStyle = '#c99a2e';
            x.fillRect(0, 0, s, s);
            var _loop_3 = function (i) {
                var px = rnd() * s, py = rnd() * s, r = 5 + rnd() * 16;
                x.fillStyle = "hsl(".concat(42 + rnd() * 8, ",").concat(70 + rnd() * 20, "%,").concat(45 + rnd() * 35, "%)");
                wrapDraw(x, s, function () { x.beginPath(); for (var k = 0; k < 5; k++) {
                    var a = k / 5 * 6.28 + rnd();
                    x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r);
                } x.fill(); });
            };
            for (var i = 0; i < 2200; i++) {
                _loop_3(i);
            }
        }, 1);
    }
    function solarTex() {
        if (TEX.solar)
            return TEX.solar;
        return TEX.solar = ctex(512, function (x, s) {
            x.fillStyle = '#c9d0d6';
            x.fillRect(0, 0, s, s);
            var n = 8, c = s / n;
            for (var i = 0; i < n; i++)
                for (var j = 0; j < n; j++) {
                    var g = x.createLinearGradient(i * c, j * c, i * c + c, j * c + c);
                    g.addColorStop(0, '#1c2f6b');
                    g.addColorStop(1, '#2a4590');
                    x.fillStyle = g;
                    x.fillRect(i * c + 3, j * c + 3, c - 6, c - 6);
                    x.strokeStyle = 'rgba(200,210,230,.5)';
                    x.lineWidth = 1;
                    for (var k = 1; k < 4; k++) {
                        x.beginPath();
                        x.moveTo(i * c + 3, j * c + k * c / 4);
                        x.lineTo(i * c + c - 3, j * c + k * c / 4);
                        x.stroke();
                    }
                }
        }, 1);
    }
    function screenTex() {
        if (TEX.screen)
            return TEX.screen;
        return TEX.screen = ctex(256, function (x, s) {
            x.fillStyle = '#eef5f9';
            x.fillRect(0, 0, s, s);
            x.fillStyle = '#2f6fd8';
            x.fillRect(0, 0, s, 22);
            x.fillStyle = '#c8d6df';
            for (var r = 0; r < 12; r++)
                for (var c = 0; c < 6; c++)
                    x.fillRect(8 + c * 41, 32 + r * 18, 38, 14);
            x.fillStyle = '#49b190';
            for (var c = 0; c < 6; c++)
                x.fillRect(150 + c * 14, 200 - c * 12 - 20, 10, c * 12 + 20);
        });
    }
    function keyboardTex() {
        if (TEX.kb)
            return TEX.kb;
        return TEX.kb = ctex(256, function (x, s) {
            x.fillStyle = '#2b3236';
            x.fillRect(0, 0, s, s);
            x.fillStyle = '#e8ecee';
            for (var r = 0; r < 5; r++)
                for (var c = 0; c < 14; c++)
                    x.fillRect(6 + c * 17.6, 30 + r * 40, 14, 32);
        });
    }
    function windowsTex() {
        if (TEX.win)
            return TEX.win;
        return TEX.win = ctex(512, function (x, s) {
            var g = x.createLinearGradient(0, 0, 0, s);
            g.addColorStop(0, '#cfe9f6');
            g.addColorStop(1, '#8cc3df');
            x.fillStyle = g;
            x.fillRect(0, 0, s, s);
            x.fillStyle = 'rgba(255,255,255,.35)';
            x.beginPath();
            x.moveTo(60, 0);
            x.lineTo(180, 0);
            x.lineTo(40, s);
            x.lineTo(-80, s);
            x.fill();
        });
    }
    function dimpleNormal() {
        if (TEX.dimp)
            return TEX.dimp;
        var s = 512, c = document.createElement('canvas');
        c.width = c.height = s;
        var x = c.getContext('2d');
        x.fillStyle = '#fff';
        x.fillRect(0, 0, s, s);
        var step = 26;
        for (var j = 0, row = 0; j < s + step; j += step * 0.866, row++)
            for (var i = (row % 2) * step / 2; i < s + step; i += step) {
                var g = x.createRadialGradient(i, j, 0, i, j, step * 0.48);
                g.addColorStop(0, '#9a9a9a');
                g.addColorStop(1, '#ffffff');
                x.fillStyle = g;
                x.beginPath();
                x.arc(i, j, step * 0.48, 0, 7);
                x.fill();
            }
        var h = x.getImageData(0, 0, s, s).data, out = x.createImageData(s, s);
        var H = function (i, j) { return h[(((j + s) % s) * s + ((i + s) % s)) * 4] / 255; };
        for (var j = 0; j < s; j++)
            for (var i = 0; i < s; i++) {
                var dx = (H(i + 1, j) - H(i - 1, j)) * 3, dy = (H(i, j + 1) - H(i, j - 1)) * 3;
                var l = Math.hypot(dx, dy, 1), k = (j * s + i) * 4;
                out.data[k] = (-dx / l * 0.5 + 0.5) * 255;
                out.data[k + 1] = (dy / l * 0.5 + 0.5) * 255;
                out.data[k + 2] = (1 / l * 0.5 + 0.5) * 255;
                out.data[k + 3] = 255;
            }
        x.putImageData(out, 0, 0);
        var t = new T.CanvasTexture(c);
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.repeat.set(3, 2);
        return TEX.dimp = t;
    }
    /* ================= materials ================= */
    var grad = null;
    function gradient() {
        if (grad)
            return grad;
        var d = new Uint8Array([72, 128, 190, 236, 255]);
        grad = new T.DataTexture(d, d.length, 1, T.RedFormat);
        grad.minFilter = grad.magFilter = T.NearestFilter;
        grad.needsUpdate = true;
        return grad;
    }
    var MATS = {};
    function toon(color, opts) {
        opts = opts || {};
        var k = [color, opts.map && opts.map.uuid, opts.normalMap && opts.normalMap.uuid, opts.emissive, opts.side, opts.transparent, opts.opacity, opts.stripes].join('|');
        if (MATS[k])
            return MATS[k];
        var m = new T.MeshToonMaterial({ color: color, gradientMap: gradient(), map: opts.map || null, normalMap: opts.normalMap || null,
            emissive: opts.emissive || 0x000000, side: opts.side || T.FrontSide, transparent: !!opts.transparent, opacity: opts.opacity === undefined ? 1 : opts.opacity });
        if (opts.normalMap)
            m.normalScale.set(0.6, 0.6);
        if (opts.stripes) {
            m.onBeforeCompile = function (sh) {
                sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
                    .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed,1.0)).xyz;');
                sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
                    .replace('#include <map_fragment>', '#include <map_fragment>\nfloat st = smoothstep(0.46,0.54,abs(fract(vWP.z*0.5)-0.5)*2.0);\ndiffuseColor.rgb *= mix(0.94, 1.06, st);');
            };
            m.customProgramCacheKey = function () { return 'stripes'; };
        }
        return MATS[k] = m;
    }
    function basic(color, opts) {
        opts = opts || {};
        var k = 'b' + color + (opts.map ? opts.map.uuid : '') + (opts.side || '');
        return MATS[k] || (MATS[k] = new T.MeshBasicMaterial({ color: color, map: opts.map || null, side: opts.side || T.FrontSide }));
    }
    var outlineMat = null;
    function getOutlineMat() {
        if (outlineMat)
            return outlineMat;
        outlineMat = new T.MeshBasicMaterial({ color: 0x1b2421, side: T.BackSide });
        outlineMat.onBeforeCompile = function (sh) {
            sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 outlineNormal;')
                .replace('#include <begin_vertex>', "vec3 transformed = position + outlineNormal * ".concat(OUTLINE_W.toFixed(4), ";"));
        };
        return outlineMat;
    }
    /* ================= mesh building ================= */
    function M(geom, mat, opts) {
        opts = opts || {};
        var m = new T.Mesh(geom, typeof mat === 'number' ? toon(mat) : mat);
        m.userData.outline = opts.outline !== false;
        m.userData.dyn = !!opts.dyn;
        if (opts.cast === undefined) {
            if (!geom.boundingSphere)
                geom.computeBoundingSphere();
            m.castShadow = geom.boundingSphere.radius > 0.18;
        }
        else
            m.castShadow = !!opts.cast;
        m.receiveShadow = opts.receive !== false;
        return m;
    }
    function at(o, x, y, z, ry, rx, rz) { o.position.set(x || 0, y || 0, z || 0); if (ry)
        o.rotation.y = ry; if (rx)
        o.rotation.x = rx; if (rz)
        o.rotation.z = rz; return o; }
    function G() { var g = new T.Group(); for (var i = 0; i < arguments.length; i++)
        g.add(arguments[i]); return g; }
    /* bake every static mesh under root into one mesh per material + one outline mesh.
       Subtrees flagged dyn / dynRoot are skipped (they are animated separately). */
    function bake(root) {
        root.updateMatrixWorld(true);
        var inv = new T.Matrix4().copy(root.matrixWorld).invert();
        var groups = new Map(), outl = [], remove = [];
        var nm = new T.Matrix3(), rel = new T.Matrix4();
        var collect = function (o) {
            var e_3, _a;
            var g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
            if (!g.getAttribute('uv'))
                g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.getAttribute('position').count * 2), 2));
            if (!g.getAttribute('normal'))
                g.computeVertexNormals();
            try {
                for (var _b = __values(Object.keys(g.attributes)), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var k = _c.value;
                    if (!['position', 'normal', 'uv', 'outlineNormal'].includes(k))
                        g.deleteAttribute(k);
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_3) throw e_3.error; }
            }
            if (o.userData.outline)
                outlineNormals(g);
            rel.multiplyMatrices(inv, o.matrixWorld);
            g.applyMatrix4(rel);
            if (o.userData.outline) {
                nm.getNormalMatrix(rel);
                var on = g.getAttribute('outlineNormal'), v = new T.Vector3();
                for (var i = 0; i < on.count; i++) {
                    v.fromBufferAttribute(on, i).applyMatrix3(nm).normalize();
                    on.setXYZ(i, v.x, v.y, v.z);
                }
                outl.push(g);
            }
            var key = o.material.uuid + (o.castShadow ? 'c' : '') + (o.receiveShadow ? 'r' : '');
            if (!groups.has(key))
                groups.set(key, { mat: o.material, cast: o.castShadow, recv: o.receiveShadow, list: [] });
            groups.get(key).list.push(g);
            remove.push(o);
        };
        var visit = function (o) {
            var e_4, _a;
            try {
                for (var _b = __values(o.children), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var c = _c.value;
                    if (c.userData.dyn || c.userData.dynRoot || c.userData.baked)
                        continue;
                    if (c.isMesh)
                        collect(c);
                    visit(c);
                }
            }
            catch (e_4_1) { e_4 = { error: e_4_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_4) throw e_4.error; }
            }
        };
        visit(root);
        remove.forEach(function (o) { while (o.children.length) {
            var c = o.children[0];
            o.remove(c); /* orphaned meshes were collected already */
        } o.parent && o.parent.remove(o); });
        var merge = function (list, attrs) {
            var n = 0;
            list.forEach(function (g) { return n += g.getAttribute('position').count; });
            var out = new T.BufferGeometry();
            attrs.forEach(function (_a) {
                var _b = __read(_a, 2), name = _b[0], size = _b[1];
                var arr = new Float32Array(n * size);
                var off = 0;
                list.forEach(function (g) { var a = g.getAttribute(name); arr.set(a.array, off); off += a.count * size; });
                out.setAttribute(name, new T.BufferAttribute(arr, size));
            });
            out.computeBoundingSphere();
            return out;
        };
        var baked = new T.Group();
        baked.userData.baked = true;
        groups.forEach(function (grp) {
            var m = new T.Mesh(merge(grp.list, [['position', 3], ['normal', 3], ['uv', 2]]), grp.mat);
            m.castShadow = grp.cast;
            m.receiveShadow = grp.recv;
            m.userData.baked = true;
            baked.add(m);
        });
        if (outl.length) {
            var om = new T.Mesh(merge(outl, [['position', 3], ['outlineNormal', 3]]), getOutlineMat());
            om.userData.baked = true;
            baked.add(om);
        }
        root.add(baked);
        return baked;
    }
    /* dynamic objects get their own hull */
    function withOutline(mesh, w) {
        outlineNormals(mesh.geometry);
        var o = new T.Mesh(mesh.geometry, getOutlineMat());
        o.userData.dyn = true;
        o.castShadow = false;
        mesh.add(o);
        return mesh;
    }
    /* ================= themes ================= */
    var THEMES = {
        office: { name: 'Open-plan Office', sky: 0xe8e2d6, turfHue: 140, rail: 'wood', railColor: 0xa06a43, post: 0x7a4a2c, floor: 'carpet' },
        fal: { name: 'Airbus FAL', sky: 0xd6dde2, turfHue: 155, rail: 'hazard', railColor: 0xf2b632, post: 0x2a2f33, floor: 'epoxy' },
        cleanroom: { name: 'Satellite Clean Room', sky: 0xf1f5f6, turfHue: 168, rail: 'white', railColor: 0xf4f7f8, post: 0x9fb5bb, floor: 'clean' },
        airport: { name: 'Airport Apron', sky: 0xbfe0ef, turfHue: 112, rail: 'redwhite', railColor: 0xf0f0f0, post: 0xd8452f, floor: 'asphalt' }
    };
    LG.THEMES = THEMES;
    /* ================= holes (polygons in x,z metres) ================= */
    var HOLES = [
        { id: 'office', theme: 'office', par: 3, tee: [0, 7.5], cup: [6.2, -7],
            poly: [[-2, 9], [2, 9], [2, -5], [8, -5], [8, -9], [-2, -9]],
            obstacles: [{ t: 'binder', x: -0.7, z: 1.5, r: 0.2 }, { t: 'binder', x: 0.9, z: -2, r: -0.15 }, { t: 'mug', x: 2.4, z: -6.4 }, { t: 'stapler', x: 4.6, z: -7.8, r: 0.6 }] },
        { id: 'fal', theme: 'fal', par: 3, tee: [-6, 4.3], cup: [6.2, -2.9],
            poly: [[-8, 5.5], [-4, 5.5], [-4, 2.5], [8, 2.5], [8, -4], [4, -4], [4, -1.5], [-8, -1.5]],
            obstacles: [{ t: 'toolbox', x: -1.5, z: 1.2 }, { t: 'toolbox', x: 2.5, z: -0.2, r: 0.4 }, { t: 'cone', x: 0.5, z: 1.7 }, { t: 'cone', x: 5.2, z: 0.8 }] },
        { id: 'cleanroom', theme: 'cleanroom', par: 2, tee: [0, 6.2], cup: [0.6, -6],
            poly: [[-2.5, 7.5], [2.5, 7.5], [2.5, 1.5], [1.2, 1.5], [1.2, -1.5], [2.5, -1.5], [2.5, -7.5], [-2.5, -7.5], [-2.5, -1.5], [-1.2, -1.5], [-1.2, 1.5], [-2.5, 1.5]],
            obstacles: [{ t: 'panel', x: -1, z: 4 }, { t: 'panel', x: 1, z: -4 }, { t: 'rbf', x: -1.6, z: -6.2 }] },
        { id: 'airport', theme: 'airport', par: 3, tee: [-5, 5.6], cup: [5.4, -5],
            poly: [[-7, 7], [-3, 7], [-3, -3], [7, -3], [7, -7], [-7, -7]],
            obstacles: [{ t: 'chock', x: -5.1, z: 0.5 }, { t: 'suitcase', x: 0.5, z: -4.3, r: 0.3 }, { t: 'cone', x: 3.2, z: -5.9 }, { t: 'cone', x: -4, z: -5.5 }] }
    ];
    LG.HOLES = HOLES;
    /* ================= props ================= */
    var P = {};
    P.officeChair = function (color) {
        var g = G();
        for (var i = 0; i < 5; i++) {
            var a = i / 5 * Math.PI * 2;
            var leg = M(rbox(0.32, 0.05, 0.06, 0.02), 0x2b3236);
            at(leg, Math.cos(a) * 0.16, 0.1, Math.sin(a) * 0.16, -a);
            g.add(leg);
            g.add(at(M(sph(0.035, 12, 8), 0x1d2226), Math.cos(a) * 0.31, 0.035, Math.sin(a) * 0.31));
        }
        g.add(at(M(cylG(0.03, 0.03, 0.3, 16), 0x9aa3a8), 0, 0.27, 0));
        g.add(at(M(rbox(0.5, 0.08, 0.48, 0.035), color), 0, 0.46, 0));
        var back = M(rbox(0.46, 0.55, 0.07, 0.03), color);
        at(back, 0, 0.8, 0.24, 0, -0.12);
        g.add(back);
        g.add(at(M(rbox(0.04, 0.3, 0.04, 0.015), 0x2b3236), 0, 0.58, 0.22));
        [-1, 1].forEach(function (s) { g.add(at(M(rbox(0.05, 0.04, 0.26, 0.015), 0x2b3236), s * 0.27, 0.66, 0.02)); g.add(at(M(rbox(0.03, 0.18, 0.03, 0.01), 0x2b3236), s * 0.27, 0.56, 0.1)); });
        return g;
    };
    P.desk = function (chairColor) {
        var g = G();
        g.add(at(M(rbox(1.6, 0.04, 0.8, 0.015), 0xdccbb0), 0, 0.74, 0));
        [[-0.74, -0.34], [0.74, -0.34], [-0.74, 0.34], [0.74, 0.34]].forEach(function (p) { return g.add(at(M(cylG(0.022, 0.022, 0.72, 14), 0xa3aaae), p[0], 0.36, p[1])); });
        g.add(at(M(rbox(1.5, 0.35, 0.02, 0.008), 0xc9ced1), 0, 0.5, -0.34));
        // monitor
        var mon = G(at(M(rbox(0.62, 0.38, 0.03, 0.012), 0x1d2226), 0, 0, 0), at(M(new T.PlaneGeometry(0.58, 0.34), basic(0xffffff, { map: screenTex() }), { outline: false, cast: false }), 0, 0, 0.0161));
        at(mon, 0, 1.06, -0.22, 0, -0.05);
        g.add(mon);
        g.add(at(M(rbox(0.05, 0.22, 0.03, 0.01), 0x2b3236), 0, 0.86, -0.25));
        g.add(at(M(rbox(0.22, 0.015, 0.16, 0.007), 0x2b3236), 0, 0.765, -0.24));
        // keyboard + mouse + mug + paper
        g.add(at(M(rbox(0.44, 0.02, 0.14, 0.006), basic(0xffffff, { map: keyboardTex() }), { outline: true }), 0, 0.77, 0.08));
        var mouse = M(sph(0.035, 16, 10), 0x2b3236);
        mouse.scale.set(0.8, 0.45, 1.25);
        at(mouse, 0.33, 0.77, 0.08);
        g.add(mouse);
        g.add(at(P.mug(0xd8452f, 0.5), -0.55, 0.76, 0.05));
        g.add(at(M(rbox(0.21, 0.004, 0.297, 0.001), 0xfbfbfb, { outline: false }), -0.35, 0.762, 0.15, 0.2));
        g.add(at(P.officeChair(chairColor || 0x3d6f8f), 0, 0, 0.62, Math.PI + 0.25));
        return g;
    };
    P.mug = function (color, s) {
        s = s || 1;
        var g = G();
        g.add(M(lathe([[0, 0], [0.075 * s, 0], [0.08 * s, 0.01 * s], [0.08 * s, 0.17 * s], [0.07 * s, 0.17 * s], [0.07 * s, 0.02 * s], [0, 0.02 * s]], 40), color));
        var h = M(new T.TorusGeometry(0.045 * s, 0.012 * s, 10, 24), color);
        at(h, 0.085 * s, 0.09 * s, 0, 0, 0, 0);
        h.rotation.y = 0;
        g.add(h);
        g.add(at(M(cylG(0.07 * s, 0.07 * s, 0.002, 30), 0x4a2c17, { outline: false }), 0, 0.14 * s, 0));
        return g;
    };
    P.plant = function () {
        var g = G();
        g.add(M(lathe([[0, 0], [0.2, 0], [0.26, 0.45], [0.28, 0.47], [0.28, 0.5], [0.24, 0.5], [0.22, 0.44], [0, 0.44]], 40), 0xe7e2d7));
        g.add(at(M(cylG(0.23, 0.23, 0.02, 30), 0x4a3424, { outline: false }), 0, 0.46, 0));
        var leafShape = new T.Shape();
        leafShape.moveTo(0, 0);
        leafShape.quadraticCurveTo(0.09, 0.25, 0, 0.55);
        leafShape.quadraticCurveTo(-0.09, 0.25, 0, 0);
        var leafG = new T.ExtrudeGeometry(leafShape, { depth: 0.01, bevelEnabled: false, curveSegments: 8 });
        for (var i = 0; i < 26; i++) {
            var a = rnd() * Math.PI * 2, tilt = 0.25 + rnd() * 0.8;
            var l = M(leafG, i % 3 ? 0x3f8f5a : 0x2f7a4a);
            l.position.set(Math.cos(a) * 0.05, 0.47, Math.sin(a) * 0.05);
            l.rotation.set(0, -a + Math.PI / 2, 0);
            l.rotateX(-tilt);
            l.scale.setScalar(0.8 + rnd() * 0.6);
            g.add(l);
        }
        return g;
    };
    P.waterCooler = function () {
        var g = G();
        g.add(at(M(rbox(0.36, 1.0, 0.36, 0.04), 0xf1f1f1), 0, 0.5, 0));
        g.add(at(M(rbox(0.18, 0.1, 0.02, 0.01), 0x9aa3a8), 0, 0.82, 0.18));
        [-0.05, 0.05].forEach(function (x, i) { return g.add(at(M(cylG(0.012, 0.012, 0.03, 10), i ? 0x2f6fd8 : 0xd8452f), x, 0.79, 0.2)); });
        g.add(at(M(lathe([[0, 0], [0.15, 0], [0.16, 0.03], [0.16, 0.34], [0.12, 0.4], [0.05, 0.42], [0.05, 0.47], [0, 0.47]], 40), toon(0x8fd3f0, { transparent: true, opacity: 0.8 })), 0, 1.0, 0));
        return g;
    };
    P.whiteboard = function () { return G(at(M(rbox(2.2, 1.2, 0.04, 0.015), 0xfafafa), 0, 1.5, 0), at(M(rbox(2.26, 0.04, 0.12, 0.01), 0xa3aaae), 0, 0.88, 0.05), at(M(new T.PlaneGeometry(1.2, 0.02), basic(0x2f6fd8), { outline: false }), -0.3, 1.7, 0.021), at(M(new T.PlaneGeometry(0.9, 0.02), basic(0xd8452f), { outline: false }), -0.45, 1.6, 0.021), at(M(new T.PlaneGeometry(1.0, 0.02), basic(0x323232), { outline: false }), -0.4, 1.5, 0.021)); };
    P.binder = function (color) { return G(at(M(rbox(0.9, 0.32, 0.3, 0.03), color), 0, 0.16, 0), at(M(rbox(0.3, 0.12, 0.31, 0.01), 0xfafafa, { outline: false }), 0, 0.2, 0), at(M(new T.TorusGeometry(0.035, 0.012, 8, 16), 0xb0b6ba), 0.36, 0.16, 0.155)); };
    P.stapler = function () { return G(at(M(rbox(0.6, 0.08, 0.16, 0.03), 0x2b3236), 0, 0.04, 0), at(M(rbox(0.56, 0.1, 0.13, 0.04), 0xd8452f), 0.01, 0.13, 0, 0, 0, 0.04)); };
    P.fuselage = function (len) {
        var g = G(), R = 2;
        var skin = M(cylG(R, R, len, 72, true), toon(0xdfe5e8, { side: T.DoubleSide }));
        skin.rotation.z = Math.PI / 2;
        skin.position.y = 2.7;
        g.add(skin);
        var inner = M(cylG(R - 0.05, R - 0.05, len - 0.02, 72, true), toon(0x9bbf6a, { side: T.BackSide }), { outline: false });
        inner.rotation.z = Math.PI / 2;
        inner.position.y = 2.7;
        g.add(inner); // primer green interior
        for (var x = -len / 2 + 0.25; x <= len / 2; x += 0.55) {
            var f = M(new T.TorusGeometry(R - 0.08, 0.05, 8, 72), 0x8ba85d, { outline: false });
            f.rotation.y = Math.PI / 2;
            f.position.set(x, 2.7, 0);
            g.add(f);
        }
        var edge = M(new T.TorusGeometry(R, 0.06, 10, 72), 0xb7c0c5);
        edge.rotation.y = Math.PI / 2;
        edge.position.set(len / 2, 2.7, 0);
        g.add(edge);
        var edge2 = edge.clone();
        edge2.position.x = -len / 2;
        g.add(edge2);
        // windows
        var winG = rbox(0.24, 0.36, 0.06, 0.1, 3);
        for (var x = -len / 2 + 0.5; x < len / 2 - 0.3; x += 0.55) {
            var w = M(winG, 0x22313a, { outline: false });
            w.position.set(x, 3.25, R * Math.cos(0.29));
            w.rotation.x = -0.29;
            w.position.z = R * Math.cos(0.29) - 0.01;
            w.position.y = 2.7 + R * Math.sin(0.29);
            g.add(w);
        }
        // door
        var d = M(rbox(0.9, 1.75, 0.06, 0.12), 0xc9d0d4);
        d.position.set(len / 2 - 1.4, 2.7, R - 0.02);
        g.add(d);
        g.add(at(M(rbox(0.22, 0.06, 0.04, 0.02), 0x2b3236), len / 2 - 1.1, 2.7, R + 0.02));
        // jig: yellow steel cradles + trusses
        [-len / 3, 0, len / 3].forEach(function (px) {
            g.add(at(M(rbox(0.3, 0.9, 3.6, 0.05), 0xf2b632), px, 0.45, 0));
            [-1, 1].forEach(function (s) { var a = M(rbox(0.25, 1.6, 0.25, 0.04), 0xf2b632); at(a, px, 1.3, s * 1.45, 0, s * 0.45); g.add(a); });
            g.add(at(M(rbox(0.6, 0.06, 1.0, 0.02), 0x2b3236), px, 0.03, 1.4));
            g.add(at(M(rbox(0.6, 0.06, 1.0, 0.02), 0x2b3236), px, 0.03, -1.4));
        });
        return g;
    };
    P.platform = function (len) {
        var g = G();
        g.add(at(M(rbox(len, 0.08, 1.2, 0.02), toon(0x9aa3a8, { map: hazardTex() })), 0, 1.6, 0));
        var _loop_4 = function (x) {
            [-0.55, 0.55].forEach(function (z) { return g.add(at(M(rbox(0.08, 1.6, 0.08, 0.02), 0xf2b632), x, 0.8, z)); });
            g.add(at(M(cylG(0.025, 0.025, 1.0, 10), 0xf2b632), x, 2.1, 0.55));
        };
        for (var x = -len / 2 + 0.2; x <= len / 2; x += len / 4 - 0.1) {
            _loop_4(x);
        }
        var rail = M(cylG(0.03, 0.03, len, 12), 0xf2b632);
        rail.rotation.z = Math.PI / 2;
        at(rail, 0, 2.6, 0.55);
        g.add(rail);
        var rail2 = M(cylG(0.025, 0.025, len, 12), 0xf2b632);
        rail2.rotation.z = Math.PI / 2;
        at(rail2, 0, 2.1, 0.55);
        g.add(rail2);
        // stairs
        for (var i = 0; i < 6; i++)
            g.add(at(M(rbox(0.7, 0.05, 0.28, 0.01), 0x7d868b), len / 2 + 0.2 + i * 0.25, 1.6 - (i + 1) * 0.25, 0));
        return g;
    };
    P.agv = function () {
        var g = G();
        g.add(at(M(rbox(1.8, 0.32, 1.1, 0.08), 0xf2b632), 0, 0.22, 0));
        g.add(at(M(rbox(1.7, 0.04, 1.0, 0.015), 0x2a2f33), 0, 0.4, 0));
        [[-0.7, -0.5], [0.7, -0.5], [-0.7, 0.5], [0.7, 0.5]].forEach(function (p) { var w = M(cylG(0.1, 0.1, 0.08, 20), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.1, p[1] * 1.02); g.add(w); });
        g.add(at(M(cylG(0.03, 0.03, 0.6, 12), 0x2a2f33), 0.75, 0.7, 0.4));
        g.add(at(M(cylG(0.06, 0.06, 0.14, 16), basic(0xff8a3d)), 0.75, 1.05, 0.4));
        g.add(at(M(rbox(0.3, 0.1, 0.02, 0.01), basic(0x7fe0a0), { outline: false }), 0.6, 0.28, 0.56));
        return g;
    };
    P.toolbox = function (color) {
        var g = G();
        g.add(at(M(rbox(0.75, 0.42, 0.5, 0.03), color || 0xd8452f), 0, 0.21, 0));
        for (var i = 0; i < 3; i++) {
            g.add(at(M(rbox(0.68, 0.005, 0.01, 0.002), 0x7a1f14, { outline: false }), 0, 0.12 + i * 0.1, 0.252));
            g.add(at(M(rbox(0.26, 0.025, 0.03, 0.01), 0xc9d0d4), 0, 0.17 + i * 0.1 - 0.02, 0.26));
        }
        g.add(at(M(cylG(0.02, 0.02, 0.5, 12), 0xc9d0d4), 0, 0.5, 0, 0, 0, Math.PI / 2));
        return g;
    };
    P.cone = function () { return G(M(lathe([[0, 0.02], [0.2, 0.02], [0.2, 0.05], [0.14, 0.05], [0.03, 0.6], [0.025, 0.62], [0, 0.62]], 36), 0xff7a1a), at(M(rbox(0.44, 0.04, 0.44, 0.03), 0xff7a1a), 0, 0.02, 0), at(M(cylG(0.093, 0.118, 0.1, 36, true), 0xffffff, { outline: false }), 0, 0.3, 0), at(M(cylG(0.055, 0.07, 0.06, 36, true), 0xffffff, { outline: false }), 0, 0.47, 0)); };
    P.tool = function (accent) {
        var g = G();
        g.add(at(M(rbox(0.9, 0.85, 0.6, 0.05), 0xf4f6f7), 0, 0.5, 0));
        g.add(at(M(rbox(0.92, 0.05, 0.62, 0.02), accent || 0x3d8fb8), 0, 0.95, 0));
        g.add(at(M(rbox(0.5, 0.32, 0.02, 0.01), basic(0x1f3a48), { outline: false }), 0, 0.62, 0.301));
        [[-0.38, -0.24], [0.38, -0.24], [-0.38, 0.24], [0.38, 0.24]].forEach(function (p) { return g.add(at(M(sph(0.04, 12, 8), 0x2b3236), p[0], 0.04, p[1])); });
        return g;
    };
    P.satellite = function () {
        var g = G();
        var mli = toon(0xffffff, { map: mliTex() });
        g.add(at(M(rbox(1.6, 1.8, 1.6, 0.04), mli), 0, 1.55, 0));
        g.add(at(M(rbox(1.64, 0.1, 1.64, 0.02), 0xd9dde0), 0, 2.48, 0));
        g.add(at(M(rbox(1.64, 0.1, 1.64, 0.02), 0xd9dde0), 0, 0.64, 0));
        // reflector (paraboloid) on a boom
        var dish = M(lathe(Array.from({ length: 14 }, function (_, i) { var r = i / 13 * 0.8; return [r, r * r * 0.45]; }), 48), toon(0xf6f6f6, { side: T.DoubleSide }));
        var dishG = G(dish);
        dishG.rotation.x = -Math.PI / 2 - 0.4;
        dishG.position.set(0, 2.2, 1.35);
        g.add(dishG);
        g.add(at(M(cylG(0.03, 0.03, 0.9, 12), 0xb7c0c5), 0, 2.05, 1.0, 0, 0.9));
        [[0.3, 0], [-0.15, 0.26], [-0.15, -0.26]].forEach(function (p) { return g.add(at(M(cylG(0.012, 0.012, 0.6, 8), 0xb7c0c5), p[0], 2.5, 1.55 + p[1], 0, 0.6)); });
        // star trackers, thrusters
        [[-0.5, 0.5], [0.5, 0.5]].forEach(function (p) { return g.add(at(M(cylG(0.07, 0.09, 0.22, 20), 0x2b3236), p[0], 2.65, p[1])); });
        [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].forEach(function (p) { return g.add(at(M(lathe([[0, 0], [0.05, 0], [0.1, -0.16], [0.09, -0.16], [0.04, -0.02], [0, -0.02]], 20), 0x9aa3a8), p[0], 0.6, p[1])); });
        // solar wings
        var sol = toon(0xffffff, { map: solarTex() });
        [-1, 1].forEach(function (s) {
            g.add(at(M(cylG(0.035, 0.035, 0.7, 12), 0xb7c0c5), s * 1.15, 1.6, 0, 0, 0, Math.PI / 2));
            for (var k = 0; k < 3; k++) {
                g.add(at(M(rbox(1.25, 0.04, 1.4, 0.015), sol), s * (1.6 + k * 1.3), 1.6, 0));
                g.add(at(M(rbox(0.05, 0.06, 1.42, 0.015), 0xd9dde0), s * (1.6 + k * 1.3 + 0.65), 1.6, 0));
            }
        });
        // dolly
        g.add(at(M(rbox(2.4, 0.4, 2.4, 0.06), 0x5f6e75), 0, 0.3, 0));
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) { var w = M(cylG(0.12, 0.12, 0.1, 20), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.12, p[1]); g.add(w); });
        g.add(at(M(cylG(0.5, 0.6, 0.12, 40), 0x9aa3a8), 0, 0.56, 0));
        return g;
    };
    P.panelObstacle = function () { return G(at(M(rbox(1.6, 0.05, 0.6, 0.015), toon(0xffffff, { map: solarTex() })), 0, 0.28, 0, 0, 0.2), at(M(rbox(1.6, 0.3, 0.12, 0.03), 0xb7c0c5), 0, 0.15, 0.2)); };
    P.rbf = function () { return G(at(M(rbox(0.5, 0.35, 0.35, 0.04), 0xf4f6f7), 0, 0.18, 0), at(M(rbox(0.08, 0.5, 0.02, 0.01), 0xd8452f), 0.2, 0.25, 0.19, 0, 0, 0.3)); };
    P.airliner = function () {
        var g = G(), R = 1.95;
        var body = [[0, -14], [0.6, -13.6], [1.2, -12.9], [1.7, -11.8], [R, -10.3], [R, 8], [1.7, 10.5], [1.1, 12.6], [0.4, 14], [0, 14.2]];
        var fus = M(lathe(body.map(function (p) { return [p[0], p[1]]; }), 64), 0xf4f6f8);
        fus.rotation.z = -Math.PI / 2;
        fus.position.y = 3.4;
        g.add(fus); // lathe axis Y -> X, nose at +x
        // cockpit windows
        for (var i = -2; i <= 2; i++) {
            var w = M(rbox(0.4, 0.28, 0.08, 0.06), 0x1d2a33, { outline: false });
            var a = i * 0.22;
            w.position.set(12.35, 3.95, Math.sin(a) * 1.25);
            w.rotation.y = -a + Math.PI / 2;
            w.rotation.z = -0.5;
            g.add(w);
        }
        var _loop_5 = function (x) {
            [-1, 1].forEach(function (s) { var w = M(rbox(0.22, 0.3, 0.06, 0.09, 3), 0x1d2a33, { outline: false }); w.position.set(x, 3.75, s * (R - 0.02)); g.add(w); });
        };
        // cabin windows
        for (var x = -8; x < 9.5; x += 0.55) {
            _loop_5(x);
        }
        g.add(at(M(rbox(0.9, 1.8, 0.06, 0.12), 0xe6eaed), 10.2, 3.2, R - 0.02));
        // cheat line (generic, no brand)
        [-1, 1].forEach(function (s) { return g.add(at(M(rbox(19, 0.18, 0.04, 0.02), 0x1f4f9a, { outline: false }), 0.5, 3.15, s * (R - 0.005))); });
        // wing
        var ws = new T.Shape();
        ws.moveTo(0, 0);
        ws.lineTo(-3.2, 0);
        ws.lineTo(-6.4, 13);
        ws.lineTo(-5.2, 13.2);
        ws.lineTo(0, 0);
        var wg = new T.ExtrudeGeometry(ws, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 3, curveSegments: 4 });
        [-1, 1].forEach(function (s) { var w = M(wg, 0xe9edf0); w.rotation.x = Math.PI / 2 * s; w.position.set(2.5, 2.4, 0); if (s < 0)
            w.position.y = 2.7; g.add(w); });
        // engines
        [-1, 1].forEach(function (s) {
            var nac = M(lathe([[0.95, -1.6], [1.05, -1.2], [1.05, 0.9], [0.8, 1.5], [0.7, 1.5], [0.85, -1.4], [0.95, -1.6]], 48), 0xdfe4e8);
            nac.rotation.z = -Math.PI / 2;
            nac.position.set(1.6, 1.55, s * 5.2);
            g.add(nac);
            var fan = M(cylG(0.9, 0.9, 0.05, 40), 0x3a4146, { outline: false });
            fan.rotation.z = Math.PI / 2;
            fan.position.set(3.05, 1.55, s * 5.2);
            g.add(fan);
            var spin = M(lathe([[0, 0], [0.25, 0], [0, 0.45]], 24), 0xf4f6f8);
            spin.rotation.z = -Math.PI / 2;
            spin.position.set(3.08, 1.55, s * 5.2);
            g.add(spin);
            g.add(at(M(rbox(1.6, 0.6, 0.2, 0.05), 0xe9edf0), 1.4, 2.25, s * 5.2));
        });
        // tail
        var ts = new T.Shape();
        ts.moveTo(0, 0);
        ts.lineTo(-4, 0);
        ts.lineTo(-5.4, 5.2);
        ts.lineTo(-3.8, 5.2);
        ts.lineTo(0, 0);
        var tg = new T.ExtrudeGeometry(ts, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 });
        g.add(at(M(tg, 0x2f6fd8), -9.6, 4.9, -0.12));
        var hs = new T.Shape();
        hs.moveTo(0, 0);
        hs.lineTo(-2.2, 0);
        hs.lineTo(-3.2, 4.6);
        hs.lineTo(-2.4, 4.6);
        hs.lineTo(0, 0);
        var hg = new T.ExtrudeGeometry(hs, { depth: 0.15, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
        [-1, 1].forEach(function (s) { var h = M(hg, 0xe9edf0); h.rotation.x = Math.PI / 2 * s; h.position.set(-10.2, 4.1, 0); g.add(h); });
        // gear
        var gear = function (x, z, n) {
            g.add(at(M(cylG(0.09, 0.09, 1.9, 14), 0xa3aaae), x, 1.0, z));
            for (var i = 0; i < n; i++) {
                var w = M(cylG(0.45, 0.45, 0.32, 32), 0x1d2226);
                w.rotation.x = Math.PI / 2;
                at(w, x, 0.45, z + (i - (n - 1) / 2) * 0.4);
                g.add(w);
            }
        };
        gear(10.5, 0, 2);
        gear(0.5, 2.6, 2);
        gear(0.5, -2.6, 2);
        return g;
    };
    P.tug = function () {
        var g = G();
        g.add(at(M(rbox(2.4, 0.6, 1.4, 0.1), 0xf2d232), 0, 0.55, 0));
        g.add(at(M(rbox(0.9, 0.7, 1.2, 0.08), 0xf2d232), -0.6, 1.2, 0));
        g.add(at(M(rbox(0.7, 0.45, 1.22, 0.06), toon(0xa9d8ee, { map: windowsTex() }), { outline: false }), -0.6, 1.3, 0));
        [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.7], [0.8, 0.7]].forEach(function (p) { var w = M(cylG(0.3, 0.3, 0.25, 28), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.3, p[1]); g.add(w); });
        g.add(at(M(cylG(0.07, 0.07, 0.12, 16), basic(0xff8a3d)), -0.6, 1.62, 0));
        return g;
    };
    P.baggageCart = function () {
        var g = G();
        g.add(at(M(rbox(2.6, 0.1, 1.4, 0.03), 0x6c7a80), 0, 0.5, 0));
        [-1.25, 1.25].forEach(function (x) { return g.add(at(M(rbox(0.05, 0.9, 1.4, 0.02), 0x8a979d), x, 0.95, 0)); });
        g.add(at(M(rbox(2.6, 0.05, 1.4, 0.02), 0x8a979d), 0, 1.42, 0));
        [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]].forEach(function (p) { var w = M(cylG(0.2, 0.2, 0.12, 24), 0x1d2226); w.rotation.x = Math.PI / 2; at(w, p[0], 0.2, p[1]); g.add(w); });
        var cols = [0xd8452f, 0x2f6fd8, 0x3a3a3a, 0xf2b632, 0x5aa35a, 0x8a5cd6];
        var i = 0;
        for (var x = -0.9; x <= 0.95; x += 0.6)
            for (var z = -0.32; z <= 0.33; z += 0.64) {
                var h = 0.5 + rnd() * 0.25;
                g.add(at(M(rbox(0.5, h, 0.34, 0.06), cols[i++ % cols.length]), x, 0.55 + h / 2, z, rnd() * 0.2 - 0.1));
                g.add(at(M(rbox(0.16, 0.03, 0.03, 0.012), 0x1d2226), x, 0.57 + h, z));
            }
        var bar = M(cylG(0.03, 0.03, 0.9, 10), 0x2b3236);
        at(bar, 1.7, 0.35, 0, 0, 0, Math.PI / 2 - 0.15);
        g.add(bar);
        return g;
    };
    P.tower = function () {
        var g = G();
        g.add(M(lathe([[0, 0], [1.6, 0], [1.6, 0.4], [1.0, 0.6], [0.85, 11], [1.3, 11.4], [0, 11.4]], 40), 0xe8e2d6));
        g.add(at(M(lathe([[0, 0], [1.4, 0], [2.1, 1.6], [2.0, 1.7], [0, 1.7]], 40), toon(0xffffff, { map: windowsTex() })), 0, 11.4, 0));
        g.add(at(M(cylG(2.2, 2.2, 0.35, 40), 0xe8e2d6), 0, 13.25, 0));
        g.add(at(M(cylG(0.05, 0.05, 2, 8), 0x9aa3a8), 0.6, 14.4, 0));
        g.add(at(M(sph(0.5, 24, 16), 0xf4f6f8), -0.6, 13.9, 0));
        return g;
    };
    P.chock = function () { return G(at(M(rbox(1.2, 0.26, 0.36, 0.06), 0xf2b632), 0, 0.13, 0), at(M(rbox(1.22, 0.06, 0.37, 0.02), 0x25292c), 0, 0.16, 0)); };
    P.suitcase = function () { return G.apply(void 0, __spreadArray([at(M(rbox(0.8, 0.5, 0.32, 0.08, 3), 0xd8452f), 0, 0.25, 0), at(M(rbox(0.28, 0.04, 0.05, 0.02), 0x1d2226), 0, 0.52, 0)], __read([-0.25, 0.25].map(function (x) { return at(M(sph(0.035, 12, 8), 0x1d2226), x, 0.02, 0.12); })), false)); };
    /* obstacles placed on the green: mesh + collider */
    function obstacle(o) {
        var r = o.r || 0;
        switch (o.t) {
            case 'binder': return { mesh: at(P.binder(0x2f6fd8), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 0.9, d: 0.3, r: r } };
            case 'mug': return { mesh: at(P.mug(0xf4f4f4, 1.6), o.x, 0, o.z, 2.2), col: { k: 'circle', x: o.x, z: o.z, r: 0.13 } };
            case 'stapler': return { mesh: at(P.stapler(), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 0.6, d: 0.16, r: r } };
            case 'toolbox': return { mesh: at(P.toolbox(), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 0.75, d: 0.5, r: r } };
            case 'cone': return { mesh: at(P.cone(), o.x, 0, o.z), col: { k: 'circle', x: o.x, z: o.z, r: 0.2 } };
            case 'panel': return { mesh: at(P.panelObstacle(), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 1.6, d: 0.6, r: r } };
            case 'rbf': return { mesh: at(P.rbf(), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 0.5, d: 0.35, r: r } };
            case 'chock': return { mesh: at(P.chock(), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 1.2, d: 0.36, r: r } };
            case 'suitcase': return { mesh: at(P.suitcase(), o.x, 0, o.z, r), col: { k: 'box', x: o.x, z: o.z, w: 0.8, d: 0.32, r: r } };
        }
        return null;
    }
    function decor(theme, root, b) {
        var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
        var L = b.x0 - 2.6, R = b.x1 + 2.6, F = b.z0 - 3, B = b.z1 + 2.6;
        var add = function (o, x, z, ry) { return root.add(at(o, x, 0, z, ry)); };
        if (theme === 'office') {
            var cc = [0x3d6f8f, 0x49b190, 0x3d6f8f, 0xd9701a, 0x3d6f8f, 0x8a5cd6];
            add(P.desk(cc[0]), L - 0.4, cz - 3.2, Math.PI / 2);
            add(P.desk(cc[1]), L - 0.4, cz + 0.6, Math.PI / 2);
            add(P.desk(cc[2]), L - 0.4, cz + 4.4, Math.PI / 2);
            add(P.desk(cc[3]), R + 0.4, cz + 1.5, -Math.PI / 2);
            add(P.desk(cc[4]), R + 0.4, cz + 5.3, -Math.PI / 2);
            add(P.desk(cc[5]), cx - 4.5, F - 0.8, 0);
            add(P.desk(cc[0]), cx - 2.6, F - 0.8, 0);
            add(P.plant(), R + 0.2, F + 0.5);
            add(P.plant(), L, B);
            add(P.plant(), R + 1.2, B + 0.5);
            add(P.waterCooler(), R + 0.6, cz - 2.2);
            // back wall with windows + whiteboard
            root.add(at(M(rbox(44, 3.4, 0.25, 0.04), 0xefe9dd), cx, 1.7, F - 3.2));
            for (var i = -5; i <= 5; i++) {
                root.add(at(M(rbox(3.2, 1.9, 0.06, 0.02), toon(0xffffff, { map: windowsTex() }), { outline: false }), cx + i * 3.8, 1.85, F - 3.05));
                root.add(at(M(rbox(0.12, 2.1, 0.12, 0.02), 0x5b6064), cx + i * 3.8 + 1.9, 1.85, F - 3.0));
            }
            root.add(at(P.whiteboard(), cx + 4, 0, F - 3.0));
        }
        else if (theme === 'fal') {
            root.add(at(P.fuselage(18), cx, 0, F - 5.5));
            root.add(at(P.platform(6), cx + 5, 0, F - 2.7));
            add(P.agv(), R + 1.4, cz + 2, 0.3);
            add(P.agv(), L - 1.6, cz - 3, -0.2);
            add(P.tool(0xf2b632), R + 0.6, F + 0.4, 0);
            add(P.tool(0x3d8fb8), L - 0.4, B, 0.1);
            add(P.toolbox(0x2f6fd8), R + 1.2, B - 0.5, 0.5);
            // walkway lines
            [F - 1, B + 1].forEach(function (z) { return root.add(at(M(new T.PlaneGeometry(60, 0.15), basic(0xf2d232), { outline: false, cast: false }), cx, 0.012, z, 0, -Math.PI / 2)); });
            root.add(at(M(rbox(80, 12, 0.4, 0.04), 0xdbe2e6), cx, 6, F - 14));
        }
        else if (theme === 'cleanroom') {
            root.add(at(P.satellite(), R + 4.6, 0, cz - 1.5, -0.5));
            add(P.tool(0x49b190), L - 1.2, cz - 3.5, 0.2);
            add(P.tool(0x3d8fb8), L - 1.2, cz + 1.8, -0.1);
            add(P.tool(0x49b190), R + 1.0, B, 0);
            root.add(at(M(rbox(50, 8, 0.3, 0.04), 0xf6f9fa), cx, 4, F - 4));
            for (var i = -6; i <= 6; i++)
                root.add(at(M(rbox(0.08, 8, 0.12, 0.02), 0xd7dfe2), cx + i * 3.5, 4, F - 3.85));
            // yellow tape keep-out line around satellite
            root.add(at(M(new T.RingGeometry(3.9, 4.05, 64), basic(0xf2d232), { outline: false, cast: false }), R + 4.6, 0.012, cz - 1.5, 0, -Math.PI / 2));
        }
        else if (theme === 'airport') {
            root.add(at(P.airliner(), cx - 2, 0, F - 15.5, 0.08));
            add(P.tug(), R + 1.6, cz + 3.2, 0.6);
            add(P.baggageCart(), R + 2.2, cz - 0.4, 0.4);
            add(P.baggageCart(), R + 3.1, cz - 3.4, 0.4);
            add(P.cone(), R + 0.8, F + 1);
            add(P.cone(), L - 0.6, cz + 3);
            add(P.cone(), L - 0.9, F + 1.6);
            root.add(at(P.tower(), R + 12, 0, F - 18));
            // taxi + stand markings
            root.add(at(M(new T.PlaneGeometry(0.3, 60), basic(0xf2d232), { outline: false, cast: false }), R + 5, 0.012, cz, 0, -Math.PI / 2));
            root.add(at(M(new T.PlaneGeometry(60, 0.3), basic(0xf2d232), { outline: false, cast: false }), cx, 0.012, B + 2.2, 0, -Math.PI / 2));
            root.add(at(M(new T.PlaneGeometry(60, 0.2), basic(0xffffff), { outline: false, cast: false }), cx, 0.012, F - 2, 0, -Math.PI / 2));
        }
    }
    LG._ = { T: T, M: M, at: at, G: G, rbox: rbox, cylG: cylG, lathe: lathe, sph: sph, tube: tube, toon: toon, basic: basic, ctex: ctex, wrapDraw: wrapDraw, hsl: hsl, P: P, bake: bake, withOutline: withOutline, rnd: rnd, outlineNormals: outlineNormals, tex: { turfTex: turfTex, carpetTex: carpetTex, concreteTex: concreteTex, cleanFloorTex: cleanFloorTex, asphaltTex: asphaltTex, woodTex: woodTex, hazardTex: hazardTex, mliTex: mliTex, solarTex: solarTex, screenTex: screenTex, keyboardTex: keyboardTex, windowsTex: windowsTex } };
    LG.decorExtra = LG.decorExtra || {};
    LG.featureBuilders = LG.featureBuilders || {};
    /* number sprite for the letter-count markers */
    LG.numberSprite = function (n, scale) {
        var c = document.createElement('canvas');
        c.width = c.height = 128;
        var x = c.getContext('2d');
        x.font = '800 76px Montserrat, sans-serif';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.lineWidth = 14;
        x.strokeStyle = '#1b2421';
        x.lineJoin = 'round';
        x.strokeText(String(n), 64, 68);
        x.fillStyle = '#ffffff';
        x.fillText(String(n), 64, 68);
        var t = new T.CanvasTexture(c);
        t.colorSpace = T.SRGBColorSpace;
        var s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
        s.scale.set(scale || 0.5, scale || 0.5, 1);
        s.renderOrder = 10;
        return s;
    };
    /* ================= build a hole ================= */
    LG.buildHole = function (def, renderer) {
        if (renderer)
            MAX_ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        var th = THEMES[def.theme];
        var root = new T.Group();
        var H = 0.22;
        var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        def.poly.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); });
        var bounds = { x0: x0, x1: x1, z0: z0, z1: z1 };
        // floor
        var fmap = th.floorTex ? th.floorTex() : th.floor === 'carpet' ? carpetTex() : th.floor === 'epoxy' ? concreteTex('#9aa4a8', true) : th.floor === 'clean' ? cleanFloorTex() : asphaltTex();
        var frep = th.floorRepeat || (th.floor === 'carpet' ? 60 : th.floor === 'clean' ? 100 : 30);
        var ftex = fmap.clone();
        ftex.needsUpdate = true;
        ftex.repeat.set(frep, frep);
        var floor = new T.Mesh(new T.PlaneGeometry(120, 120), toon(0xffffff, { map: ftex }));
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        floor.userData.dyn = true;
        root.add(floor);
        // putting surface: polygon with the cup cut out, beveled
        var shape = new T.Shape(def.poly.map(function (p) { return new T.Vector2(p[0], -p[1]); }));
        var hole = new T.Path();
        hole.absarc(def.cup[0], -def.cup[1], 0.17, 0, Math.PI * 2, true);
        shape.holes.push(hole);
        var gg = new T.ExtrudeGeometry(shape, { depth: H - 0.03, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.0, bevelSegments: 1, curveSegments: 40 });
        gg.rotateX(-Math.PI / 2);
        gg.translate(0, 0.0, 0);
        var turf = toon(0xffffff, { map: turfTex(th.turfHue), stripes: true });
        var green = new T.Mesh(gg, turf);
        green.receiveShadow = true;
        green.castShadow = false;
        green.userData.outline = false;
        root.add(green);
        // cup: liner + dark well + bottom
        root.add(at(M(cylG(0.17, 0.17, H + 0.01, 40, true), toon(0x1a1f1d, { side: T.BackSide }), { outline: false, cast: false }), def.cup[0], H / 2, def.cup[1]));
        root.add(at(M(cylG(0.172, 0.172, 0.05, 40, true), toon(0xf4f4f4, { side: T.DoubleSide }), { outline: false, cast: false }), def.cup[0], H - 0.03, def.cup[1]));
        // walls along each polygon edge + corner posts
        var walls = [];
        var n = def.poly.length, WT = 0.2, WH = 0.3;
        var area = 0;
        for (var i = 0; i < n; i++) {
            var a = def.poly[i], c = def.poly[(i + 1) % n];
            area += a[0] * c[1] - c[0] * a[1];
        }
        var sgn = area > 0 ? 1 : -1;
        var railMat = th.railMap ? toon(0xffffff, { map: th.railMap() }) : th.rail === 'wood' ? toon(0xffffff, { map: woodTex() }) : th.rail === 'hazard' ? toon(0xffffff, { map: hazardTex() }) : toon(th.railColor);
        for (var i = 0; i < n; i++) {
            var a = def.poly[i], c = def.poly[(i + 1) % n];
            var dx = c[0] - a[0], dz = c[1] - a[1], len = Math.hypot(dx, dz);
            var nx = dz / len * sgn, nz = -dx / len * sgn; // outward normal
            walls.push({ a: a, b: c, n: [-nx, -nz] }); // inward normal for physics
            var w = M(rbox(len, H + WH, WT, 0.05), railMat);
            w.position.set((a[0] + c[0]) / 2 + nx * (WT / 2 - 0.04), (H + WH) / 2, (a[1] + c[1]) / 2 + nz * (WT / 2 - 0.04));
            w.rotation.y = -Math.atan2(dz, dx);
            root.add(w);
            if (th.rail === 'redwhite') {
                for (var s = 0.5; s < len; s += 1.0) {
                    var band = M(rbox(0.5, H + WH + 0.006, WT + 0.006, 0.05), 0xd8452f, { outline: false });
                    var t = s / len;
                    band.position.set(a[0] + dx * t + nx * (WT / 2 - 0.04), (H + WH) / 2, a[1] + dz * t + nz * (WT / 2 - 0.04));
                    band.rotation.y = w.rotation.y;
                    root.add(band);
                }
            }
            var post = M(cylG(0.16, 0.16, H + WH + 0.08, 28), th.post);
            post.position.set(a[0] + nx * (WT / 2 - 0.04), (H + WH + 0.08) / 2, a[1] + nz * (WT / 2 - 0.04));
            root.add(post);
            root.add(at(M(sph(0.16, 24, 12), th.post), post.position.x, H + WH + 0.08, post.position.z));
        }
        // tee mat
        root.add(at(M(rbox(0.7, 0.03, 0.7, 0.012), toon(0xffffff, { map: turfTex(th.turfHue + 6) }), { outline: false }), def.tee[0], H + 0.005, def.tee[1]));
        root.add(at(M(new T.RingGeometry(0.33, 0.35, 4, 1, Math.PI / 4), basic(0xffffff), { outline: false, cast: false }), def.tee[0], H + 0.024, def.tee[1], 0, -Math.PI / 2));
        root.add(at(M(cylG(0.03, 0.03, 0.02, 16), 0xffffff, { outline: false }), def.tee[0], H + 0.03, def.tee[1]));
        // obstacles
        var colliders = [];
        (def.obstacles || []).forEach(function (o) { var r = obstacle(o); if (r) {
            r.mesh.position.y += H;
            root.add(r.mesh);
            colliders.push(r.col);
        } });
        decor(def.theme, root, bounds);
        if (LG.decorExtra[def.theme])
            LG.decorExtra[def.theme](root, bounds, def);
        // on-course workplace features (static or animated)
        var features = [];
        (def.features || []).forEach(function (f) {
            var b = LG.featureBuilders[f.t];
            if (!b)
                return;
            var ft = b(f, H, def);
            // every feature is baked on its own so it can fade out when it hides a ball
            bake(ft.group);
            ft.group.userData.dynRoot = true;
            makeFadeable(ft);
            root.add(ft.group);
            features.push(ft);
            (ft.colliders || []).forEach(function (c) { return colliders.push(c); });
        });
        // flag (dynamic: waves)
        var flag = new T.Group();
        flag.userData.dyn = true;
        var pole = withOutline(M(cylG(0.022, 0.022, 1.7, 16), 0xf4f4f4, { dyn: true }));
        pole.position.y = 0.85;
        flag.add(pole);
        var tip = M(sph(0.035, 16, 10), 0xf2d232, { dyn: true });
        tip.position.y = 1.72;
        flag.add(tip);
        var clothG = new T.PlaneGeometry(0.62, 0.4, 16, 8);
        clothG.translate(0.31, 0, 0);
        var cloth = M(clothG, toon(0xd8452f, { side: T.DoubleSide }), { dyn: true, outline: false });
        cloth.position.set(0.02, 1.48, 0);
        flag.add(cloth);
        clothG.userData.base = clothG.attributes.position.array.slice();
        flag.position.set(def.cup[0], H, def.cup[1]);
        root.add(flag);
        var baked = bake(root);
        var update = function (t) {
            features.forEach(function (f) { return f.update && f.update(t); });
            var p = clothG.attributes.position, b0 = clothG.userData.base;
            for (var i = 0; i < p.count; i++) {
                var x = b0[i * 3];
                p.setZ(i, Math.sin(x * 9 - t * 6) * 0.06 * x / 0.62);
            }
            p.needsUpdate = true;
            clothG.computeVertexNormals();
        };
        update(0);
        return { root: root, theme: th, walls: walls, colliders: colliders, features: features, H: H, bounds: bounds, flag: flag, update: update, baked: baked };
    };
    /* ball with dimples */
    LG.makeBall = function (color) {
        var m = M(sph(0.11, 48, 32), toon(color || 0xffffff, { normalMap: dimpleNormal() }), { dyn: true });
        withOutline(m);
        // x-ray silhouette: drawn only where something solid is in front of the ball
        var xr = new T.Mesh(new T.SphereGeometry(0.12, 24, 16), new T.MeshBasicMaterial({ color: new T.Color(color || 0xffffff).lerp(new T.Color(0xffffff), 0.25), transparent: true, opacity: 0.75, depthFunc: T.GreaterDepth, depthWrite: false }));
        xr.renderOrder = 20;
        xr.userData.dyn = true;
        m.add(xr);
        var xo = new T.Mesh(new T.RingGeometry(0.13, 0.16, 32), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthFunc: T.GreaterDepth, depthWrite: false, side: T.DoubleSide }));
        xo.renderOrder = 21;
        xo.userData.dyn = true;
        xo.userData.billboard = true;
        m.add(xo);
        return m;
    };
    /* give a feature its own copies of its materials so it can be faded */
    function cloneMat(m) {
        var c = m.clone();
        c.onBeforeCompile = m.onBeforeCompile;
        c.customProgramCacheKey = m.customProgramCacheKey;
        c.userData.baseOpacity = m.opacity;
        c.userData.baseTransparent = m.transparent;
        return c;
    }
    function makeFadeable(ft) {
        var mats = [], meshes = [];
        ft.group.traverse(function (o) {
            if (!o.isMesh)
                return;
            o.material = cloneMat(o.material);
            mats.push(o.material);
            if (o.material !== getOutlineMat())
                meshes.push(o);
        });
        ft.fade = { mats: mats, meshes: meshes, cur: 1, target: 1 };
    }
    /* fade features that sit between the camera and a point (the ball) */
    var _ray = new T.Raycaster(), _dir = new T.Vector3();
    LG.updateOcclusion = function (hole, camera, points, dt) {
        if (!hole || !hole.features)
            return;
        hole.features.forEach(function (ft) { if (ft.fade)
            ft.fade.target = 1; });
        points.forEach(function (p) {
            _dir.subVectors(p, camera.position);
            var d = _dir.length();
            _dir.normalize();
            _ray.set(camera.position, _dir);
            _ray.far = d - 0.14;
            hole.features.forEach(function (ft) {
                if (!ft.fade || ft.fade.target < 1)
                    return;
                if (_ray.intersectObjects(ft.fade.meshes, false).length)
                    ft.fade.target = 0.18;
            });
        });
        hole.features.forEach(function (ft) {
            var f = ft.fade;
            if (!f)
                return;
            var prev = f.cur;
            f.cur += (f.target - f.cur) * Math.min(1, dt * 9);
            if (Math.abs(f.cur - f.target) < 0.01)
                f.cur = f.target;
            if (f.cur === prev)
                return;
            f.mats.forEach(function (m) {
                var tr = m.userData.baseTransparent || f.cur < 0.99;
                m.opacity = m.userData.baseOpacity * f.cur;
                if (m.transparent !== tr) {
                    m.transparent = tr;
                    m.needsUpdate = true;
                }
                m.depthWrite = !tr;
            });
        });
    };
    /* renderer + lights */
    LG.makeStage = function (canvas, opts) {
        opts = opts || {};
        var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, preserveDrawingBuffer: !!opts.preserve, powerPreference: 'high-performance' });
        renderer.outputColorSpace = T.SRGBColorSpace;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = T.PCFSoftShadowMap;
        MAX_ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        var scene = new T.Scene();
        var camera = new T.PerspectiveCamera(38, 1, 0.1, 300);
        var hemi = new T.HemisphereLight(0xffffff, 0x9aa09c, 1.25);
        var sun = new T.DirectionalLight(0xfff6e8, 2.1);
        sun.castShadow = true;
        sun.shadow.mapSize.set(opts.shadowSize || 2048, opts.shadowSize || 2048);
        sun.shadow.bias = -0.0004;
        sun.shadow.normalBias = 0.03;
        sun.shadow.radius = 3;
        scene.add(hemi, sun, sun.target);
        var fitShadow = function (b, pad) {
            var cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, r = Math.max(b.x1 - b.x0, b.z1 - b.z0) / 2 + (pad || 10);
            sun.position.set(cx - 9, 22, cz + 11);
            sun.target.position.set(cx, 0, cz);
            var c = sun.shadow.camera;
            c.left = -r;
            c.right = r;
            c.top = r;
            c.bottom = -r;
            c.near = 1;
            c.far = 80;
            c.updateProjectionMatrix();
        };
        return { renderer: renderer, scene: scene, camera: camera, sun: sun, hemi: hemi, fitShadow: fitShadow };
    };
})(window);
