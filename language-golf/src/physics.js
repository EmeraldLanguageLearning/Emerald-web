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
/* Language Golf – 2D ball physics on the flat green (x,z plane).
   Flat roll: constant deceleration, so a putt of speed v0 stops after
   d = v0^2 / (2 * DECEL). Power is chosen so that 1 letter = 1.2 m.      */
(function (global) {
    'use strict';
    var R = 0.11; // ball radius
    var DECEL = 1.6; // m/s^2 rolling friction
    var PER_LETTER = 1.2; // metres per letter on a flat green
    var REST = 0.72; // wall restitution
    var CUP_R = 0.17;
    var CAPTURE = 3.4; // m/s: faster balls lip out
    var speedFor = function (letters) { return Math.sqrt(2 * DECEL * Math.max(0, letters) * PER_LETTER); };
    function closestOnSeg(px, pz, ax, az, bx, bz) {
        var dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
        var t = l2 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0;
        t = Math.max(0, Math.min(1, t));
        return [ax + dx * t, az + dz * t];
    }
    function pointInPoly(x, z, poly) {
        var c = false;
        for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            var xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
            if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi))
                c = !c;
        }
        return c;
    }
    /* resolve a contact: push ball out along n (unit), reflect, add surface velocity */
    function bounce(b, nx, nz, depth, sv, events) {
        b.x += nx * depth;
        b.z += nz * depth;
        var rvx = b.vx - (sv ? sv[0] : 0), rvz = b.vz - (sv ? sv[1] : 0);
        var vn = rvx * nx + rvz * nz;
        if (vn < 0) {
            b.vx -= (1 + REST) * vn * nx;
            b.vz -= (1 + REST) * vn * nz;
            if (events && -vn > 0.25)
                events.push({ t: 'hit', v: -vn });
        }
    }
    function circleVsPoint(b, cx, cz, rad, sv, events) {
        var dx = b.x - cx, dz = b.z - cz, d = Math.hypot(dx, dz), min = R + rad;
        if (d < min && d > 1e-6) {
            bounce(b, dx / d, dz / d, min - d, sv, events);
            return true;
        }
        return false;
    }
    function vsBox(b, c, sv, events) {
        var r = c.r || 0, cs = Math.cos(r), sn = Math.sin(r);
        // world -> local (rotation.y = r maps local (x,z) to world (x cos + z sin, -x sin + z cos))
        var dx = b.x - c.x, dz = b.z - c.z;
        var lx = dx * cs - dz * sn, lz = dx * sn + dz * cs;
        var hx = c.w / 2, hz = c.d / 2;
        var qx = Math.max(-hx, Math.min(hx, lx)), qz = Math.max(-hz, Math.min(hz, lz));
        var nx = lx - qx, nz = lz - qz, d = Math.hypot(nx, nz);
        if (d >= R)
            return false;
        if (d < 1e-6) { // centre inside the box: push out along the shallowest axis
            var px = hx - Math.abs(lx), pz = hz - Math.abs(lz);
            if (px < pz) {
                nx = Math.sign(lx) || 1;
                nz = 0;
                d = -px;
            }
            else {
                nx = 0;
                nz = Math.sign(lz) || 1;
                d = -pz;
            }
        }
        else {
            nx /= d;
            nz /= d;
        }
        var wx = nx * cs + nz * sn, wz = -nx * sn + nz * cs; // local -> world
        bounce(b, wx, wz, R - d, sv, events);
        return true;
    }
    var World = /** @class */ (function () {
        function World(hole) {
            var _this = this;
            this.hole = hole;
            this.def = hole.def;
            this.walls = hole.walls;
            this.cols = hole.colliders;
            this.zones = [];
            hole.features.forEach(function (f) { return (f.zones || []).forEach(function (z) { return _this.zones.push(z); }); });
            this.gates = hole.features.filter(function (f) { return f.gate; });
            this.cup = hole.def.cup;
            this.prev = new Map();
        }
        World.prototype.zoneAt = function (x, z) {
            var e_1, _a;
            try {
                for (var _b = __values(this.zones), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var zn = _c.value;
                    if (Math.abs(x - zn.x) <= zn.w / 2 && Math.abs(z - zn.z) <= zn.d / 2)
                        return zn;
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
            }
            return null;
        };
        /* collider velocities from finite differences (movers, spinner) */
        World.prototype.snapshot = function (dt) {
            var _this = this;
            this.cols.forEach(function (c) {
                var p = _this.prev.get(c);
                c._v = p && dt > 0 ? [(c.x - p[0]) / dt, (c.z - p[1]) / dt] : [0, 0];
                _this.prev.set(c, [c.x, c.z]);
            });
        };
        /* advance one ball by dt; returns events */
        World.prototype.step = function (b, dt, others) {
            var e_2, _a, e_3, _b;
            var ev = [];
            if (b.sunk || b.still)
                return ev;
            var zn = this.zoneAt(b.x, b.z);
            var fr = DECEL;
            if (zn && zn.k === 'slow')
                fr *= zn.friction;
            if (zn && zn.k === 'conveyor') {
                var along = b.vx * zn.dir[0] + b.vz * zn.dir[1];
                if (along < zn.speed) {
                    b.vx += zn.dir[0] * 3 * dt;
                    b.vz += zn.dir[1] * 3 * dt;
                }
                fr = 0.5;
            }
            var sp = Math.hypot(b.vx, b.vz);
            if (sp > 0) {
                var ns = Math.max(0, sp - fr * dt);
                b.vx *= ns / sp;
                b.vz *= ns / sp;
            }
            b.x += b.vx * dt;
            b.z += b.vz * dt;
            // walls first, then obstacles (movers push), then walls again so a push never crosses a wall
            this.walls_(b, ev);
            try {
                // obstacles
                for (var _c = __values(this.cols), _d = _c.next(); !_d.done; _d = _c.next()) {
                    var c = _d.value;
                    if (c.active === false)
                        continue;
                    if (c.k === 'box')
                        vsBox(b, c, c._v, ev);
                    else if (c.k === 'circle')
                        circleVsPoint(b, c.x, c.z, c.r, c._v, ev);
                    else if (c.k === 'segment') {
                        var hx = Math.cos(c.ang) * c.len / 2, hz = -Math.sin(c.ang) * c.len / 2;
                        var q = closestOnSeg(b.x, b.z, c.x - hx, c.z - hz, c.x + hx, c.z + hz);
                        var w = c.omega || 0, sv = [w * (q[1] - c.z), -w * (q[0] - c.x)];
                        circleVsPoint(b, q[0], q[1], c.r, sv, ev);
                    }
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                }
                finally { if (e_2) throw e_2.error; }
            }
            this.walls_(b, null);
            try {
                // windmill gates (blocked while a blade is down)
                for (var _e = __values(this.gates), _f = _e.next(); !_f.done; _f = _e.next()) {
                    var g = _f.value;
                    if (g.blocked())
                        vsBox(b, { x: g.gate.x, z: g.gate.z, w: g.gate.w, d: 0.14 }, null, ev);
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                }
                finally { if (e_3) throw e_3.error; }
            }
            // other balls
            (others || []).forEach(function (o) {
                if (o === b || o.sunk)
                    return;
                var dx = b.x - o.x, dz = b.z - o.z, d = Math.hypot(dx, dz);
                if (d < 2 * R && d > 1e-6) {
                    var nx = dx / d, nz = dz / d, push = (2 * R - d) / 2;
                    b.x += nx * push;
                    b.z += nz * push;
                    o.x -= nx * push;
                    o.z -= nz * push;
                    var rv = (b.vx - o.vx) * nx + (b.vz - o.vz) * nz;
                    if (rv < 0) {
                        b.vx -= rv * nx;
                        b.vz -= rv * nz;
                        o.vx += rv * nx;
                        o.vz += rv * nz;
                        o.still = false;
                        ev.push({ t: 'click', v: -rv });
                    }
                }
            });
            // cup: drops in below CAPTURE speed, lips out a little faster, slow balls nearby roll in
            var cdx = b.x - this.cup[0], cdz = b.z - this.cup[1], cd = Math.hypot(cdx, cdz);
            var s2 = Math.hypot(b.vx, b.vz);
            if (cd < CUP_R && s2 < CAPTURE) {
                b.sunk = true;
                b.vx = b.vz = 0;
                ev.push({ t: 'sink' });
                return ev;
            }
            if (cd < CUP_R + 0.03 && s2 >= CAPTURE && !b._lip) {
                b._lip = true;
                b.vx = b.vx * 0.65 - cdz * 0.8;
                b.vz = b.vz * 0.65 + cdx * 0.8;
                ev.push({ t: 'lip' });
            }
            if (cd > CUP_R + 0.1)
                b._lip = false;
            if (cd < 0.34 && s2 < 0.9) {
                b.vx -= cdx / cd * 2.2 * dt;
                b.vz -= cdz / cd * 2.2 * dt;
            }
            // last line of defence: off the green -> flag for a reset to the last resting spot
            if (!pointInPoly(b.x, b.z, this.def.poly) || this.wallGap(b) < -0.06 || this.squeezed(b)) {
                ev.push({ t: 'out' });
                return ev;
            }
            if (Math.hypot(b.vx, b.vz) < 0.04 && !(zn && zn.k === 'conveyor') && !(cd < 0.34)) {
                b.vx = b.vz = 0;
                b.still = true;
                ev.push({ t: 'stop' });
            }
            return ev;
        };
        World.prototype.walls_ = function (b, ev) {
            var e_4, _a;
            try {
                for (var _b = __values(this.walls), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var w = _c.value;
                    var q = closestOnSeg(b.x, b.z, w.a[0], w.a[1], w.b[0], w.b[1]);
                    var dx = b.x - q[0], dz = b.z - q[1], d = Math.hypot(dx, dz);
                    var side = dx * w.n[0] + dz * w.n[1]; // > 0: on the green side
                    if (d < R || side < 0) {
                        var nx = void 0, nz = void 0;
                        if (d > 1e-6 && side > 0) {
                            nx = dx / d;
                            nz = dz / d;
                        }
                        else {
                            nx = w.n[0];
                            nz = w.n[1];
                        }
                        // only push back if the ball is really at this wall segment (not beyond its ends on another leg)
                        var t = ((b.x - w.a[0]) * (w.b[0] - w.a[0]) + (b.z - w.a[1]) * (w.b[1] - w.a[1])) / (Math.pow((w.b[0] - w.a[0]), 2) + Math.pow((w.b[1] - w.a[1]), 2));
                        if (side < 0 && (t < 0 || t > 1 || -side > 0.6))
                            continue;
                        bounce(b, nx, nz, side > 0 ? R - d : R - side, null, ev);
                    }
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
        /* pinned between a moving obstacle and a wall */
        World.prototype.squeezed = function (b) {
            var e_5, _a;
            try {
                for (var _b = __values(this.cols), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var c = _c.value;
                    if (c.active === false || c.k !== 'box' || !c._v || Math.hypot(c._v[0], c._v[1]) < 0.01)
                        continue;
                    var t = { x: b.x, z: b.z, vx: 0, vz: 0 };
                    if (vsBox(t, c, null, null) && Math.hypot(t.x - b.x, t.z - b.z) > 0.06)
                        return true;
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_5) throw e_5.error; }
            }
            return false;
        };
        /* smallest distance from the ball edge to any wall (negative = overlapping) */
        World.prototype.wallGap = function (b) {
            var e_6, _a;
            var g = 1e9;
            try {
                for (var _b = __values(this.walls), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var w = _c.value;
                    var q = closestOnSeg(b.x, b.z, w.a[0], w.a[1], w.b[0], w.b[1]);
                    g = Math.min(g, Math.hypot(b.x - q[0], b.z - q[1]) - R);
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_6) throw e_6.error; }
            }
            return g;
        };
        World.prototype.overlapsSomething = function (x, z, others) {
            var e_7, _a;
            if (!pointInPoly(x, z, this.def.poly))
                return true;
            var b = { x: x, z: z, vx: 0, vz: 0 };
            if (this.wallGap(b) < 0.02)
                return true;
            try {
                for (var _b = __values(this.cols), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var c = _c.value;
                    if (c.active === false)
                        continue;
                    var t = { x: x, z: z, vx: 0, vz: 0 };
                    if (c.k === 'box' ? vsBox(t, c, null, null) : c.k === 'circle' ? circleVsPoint(t, c.x, c.z, c.r + 0.15, null, null) : false)
                        return true;
                    if (c.k === 'segment' && Math.hypot(x - c.x, z - c.z) < c.len / 2 + R + 0.15)
                        return true;
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_7) throw e_7.error; }
            }
            return (others || []).some(function (o) { return o.onCourse && !o.sunk && Math.hypot(o.x - x, o.z - z) < 2 * R + 0.05; });
        };
        /* put a ball back where it last rested (or the nearest free spot around it) */
        World.prototype.resetBall = function (b, others) {
            var home = b.rest || { x: this.def.tee[0], z: this.def.tee[1] };
            var spot = null;
            for (var r = 0; r <= 2.4 && !spot; r += 0.15) {
                var n = r === 0 ? 1 : Math.ceil(2 * Math.PI * r / 0.15);
                for (var i = 0; i < n; i++) {
                    var a = i / n * Math.PI * 2, x = home.x + Math.cos(a) * r, z = home.z + Math.sin(a) * r;
                    if (!this.overlapsSomething(x, z, (others || []).filter(function (o) { return o !== b; }))) {
                        spot = { x: x, z: z };
                        break;
                    }
                }
            }
            spot = spot || { x: this.def.tee[0], z: this.def.tee[1] };
            b.x = spot.x;
            b.z = spot.z;
            b.vx = b.vz = 0;
            b.still = true;
            b._lip = false;
            b.rest = { x: spot.x, z: spot.z };
        };
        /* straight-line preview: distance along (ux,uz) before the first wall or obstacle */
        World.prototype.rayFree = function (x, z, ux, uz, max) {
            var best = max;
            var test = function (ax, az, bx, bz) {
                var ex = bx - ax, ez = bz - az, den = ux * ez - uz * ex;
                if (Math.abs(den) < 1e-9)
                    return;
                var t = ((ax - x) * ez - (az - z) * ex) / den, s = ((ax - x) * uz - (az - z) * ux) / den;
                if (t > 0 && s >= 0 && s <= 1)
                    best = Math.min(best, t);
            };
            this.walls.forEach(function (w) { return test(w.a[0], w.a[1], w.b[0], w.b[1]); });
            this.cols.forEach(function (c) {
                if (c.active === false)
                    return;
                if (c.k === 'box') {
                    var r = c.r || 0, cs_1 = Math.cos(r), sn_1 = Math.sin(r), hx = c.w / 2 + R, hz = c.d / 2 + R;
                    var P = [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].map(function (p) { return [c.x + p[0] * cs_1 + p[1] * sn_1, c.z - p[0] * sn_1 + p[1] * cs_1]; });
                    for (var i = 0; i < 4; i++)
                        test(P[i][0], P[i][1], P[(i + 1) % 4][0], P[(i + 1) % 4][1]);
                }
                else if (c.k === 'circle') {
                    var fx = x - c.x, fz = z - c.z, rr = c.r + R, bb = fx * ux + fz * uz, cc = fx * fx + fz * fz - rr * rr, disc = bb * bb - cc;
                    if (disc >= 0) {
                        var t = -bb - Math.sqrt(disc);
                        if (t > 0)
                            best = Math.min(best, t);
                    }
                }
            });
            return Math.max(0, best - R);
        };
        return World;
    }());
    global.LGPhysics = { World: World, R: R, DECEL: DECEL, PER_LETTER: PER_LETTER, speedFor: speedFor, pointInPoly: pointInPoly };
})(window);
