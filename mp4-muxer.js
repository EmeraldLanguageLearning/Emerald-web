/*! mp4-muxer 5.2.2 (c) Vanilagy, MIT licence: https://github.com/Vanilagy/mp4-muxer */
"use strict";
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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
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
var Mp4Muxer = (function () {
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = function (target, all) {
        for (var name in all)
            __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = function (to, from, except, desc) {
        var e_1, _a;
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop_1 = function (key) {
                if (!__hasOwnProp.call(to, key) && key !== except)
                    __defProp(to, key, { get: function () { return from[key]; }, enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
            };
            try {
                for (var _b = __values(__getOwnPropNames(from)), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var key = _c.value;
                    _loop_1(key);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
            }
        }
        return to;
    };
    var __toCommonJS = function (mod) { return __copyProps(__defProp({}, "__esModule", { value: true }), mod); };
    var __accessCheck = function (obj, member, msg) {
        if (!member.has(obj))
            throw TypeError("Cannot " + msg);
    };
    var __privateGet = function (obj, member, getter) {
        __accessCheck(obj, member, "read from private field");
        return getter ? getter.call(obj) : member.get(obj);
    };
    var __privateAdd = function (obj, member, value) {
        if (member.has(obj))
            throw TypeError("Cannot add the same private member more than once");
        member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
    };
    var __privateSet = function (obj, member, value, setter) {
        __accessCheck(obj, member, "write to private field");
        setter ? setter.call(obj, value) : member.set(obj, value);
        return value;
    };
    var __privateWrapper = function (obj, member, setter, getter) { return ({
        set _(value) {
            __privateSet(obj, member, value, setter);
        },
        get _() {
            return __privateGet(obj, member, getter);
        }
    }); };
    var __privateMethod = function (obj, member, method) {
        __accessCheck(obj, member, "access private method");
        return method;
    };
    // src/index.ts
    var src_exports = {};
    __export(src_exports, {
        ArrayBufferTarget: function () { return ArrayBufferTarget; },
        FileSystemWritableFileStreamTarget: function () { return FileSystemWritableFileStreamTarget; },
        Muxer: function () { return Muxer; },
        StreamTarget: function () { return StreamTarget; }
    });
    // src/misc.ts
    var bytes = new Uint8Array(8);
    var view = new DataView(bytes.buffer);
    var u8 = function (value) {
        return [(value % 256 + 256) % 256];
    };
    var u16 = function (value) {
        view.setUint16(0, value, false);
        return [bytes[0], bytes[1]];
    };
    var i16 = function (value) {
        view.setInt16(0, value, false);
        return [bytes[0], bytes[1]];
    };
    var u24 = function (value) {
        view.setUint32(0, value, false);
        return [bytes[1], bytes[2], bytes[3]];
    };
    var u32 = function (value) {
        view.setUint32(0, value, false);
        return [bytes[0], bytes[1], bytes[2], bytes[3]];
    };
    var i32 = function (value) {
        view.setInt32(0, value, false);
        return [bytes[0], bytes[1], bytes[2], bytes[3]];
    };
    var u64 = function (value) {
        view.setUint32(0, Math.floor(value / Math.pow(2, 32)), false);
        view.setUint32(4, value, false);
        return [bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7]];
    };
    var fixed_8_8 = function (value) {
        view.setInt16(0, Math.pow(2, 8) * value, false);
        return [bytes[0], bytes[1]];
    };
    var fixed_16_16 = function (value) {
        view.setInt32(0, Math.pow(2, 16) * value, false);
        return [bytes[0], bytes[1], bytes[2], bytes[3]];
    };
    var fixed_2_30 = function (value) {
        view.setInt32(0, Math.pow(2, 30) * value, false);
        return [bytes[0], bytes[1], bytes[2], bytes[3]];
    };
    var ascii = function (text, nullTerminated) {
        if (nullTerminated === void 0) { nullTerminated = false; }
        var bytes2 = Array(text.length).fill(null).map(function (_, i) { return text.charCodeAt(i); });
        if (nullTerminated)
            bytes2.push(0);
        return bytes2;
    };
    var last = function (arr) {
        return arr && arr[arr.length - 1];
    };
    var lastPresentedSample = function (samples) {
        var e_2, _a;
        var result = void 0;
        try {
            for (var samples_1 = __values(samples), samples_1_1 = samples_1.next(); !samples_1_1.done; samples_1_1 = samples_1.next()) {
                var sample = samples_1_1.value;
                if (!result || sample.presentationTimestamp > result.presentationTimestamp) {
                    result = sample;
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (samples_1_1 && !samples_1_1.done && (_a = samples_1.return)) _a.call(samples_1);
            }
            finally { if (e_2) throw e_2.error; }
        }
        return result;
    };
    var intoTimescale = function (timeInSeconds, timescale, round) {
        if (round === void 0) { round = true; }
        var value = timeInSeconds * timescale;
        return round ? Math.round(value) : value;
    };
    var rotationMatrix = function (rotationInDegrees) {
        var theta = rotationInDegrees * (Math.PI / 180);
        var cosTheta = Math.cos(theta);
        var sinTheta = Math.sin(theta);
        return [
            cosTheta,
            sinTheta,
            0,
            -sinTheta,
            cosTheta,
            0,
            0,
            0,
            1
        ];
    };
    var IDENTITY_MATRIX = rotationMatrix(0);
    var matrixToBytes = function (matrix) {
        return [
            fixed_16_16(matrix[0]),
            fixed_16_16(matrix[1]),
            fixed_2_30(matrix[2]),
            fixed_16_16(matrix[3]),
            fixed_16_16(matrix[4]),
            fixed_2_30(matrix[5]),
            fixed_16_16(matrix[6]),
            fixed_16_16(matrix[7]),
            fixed_2_30(matrix[8])
        ];
    };
    var deepClone = function (x) {
        if (!x)
            return x;
        if (typeof x !== "object")
            return x;
        if (Array.isArray(x))
            return x.map(deepClone);
        return Object.fromEntries(Object.entries(x).map(function (_a) {
            var _b = __read(_a, 2), key = _b[0], value = _b[1];
            return [key, deepClone(value)];
        }));
    };
    var isU32 = function (value) {
        return value >= 0 && value < Math.pow(2, 32);
    };
    // src/box.ts
    var box = function (type, contents, children) { return ({
        type: type,
        contents: contents && new Uint8Array(contents.flat(10)),
        children: children
    }); };
    var fullBox = function (type, version, flags, contents, children) { return box(type, [u8(version), u24(flags), contents !== null && contents !== void 0 ? contents : []], children); };
    var ftyp = function (details) {
        var minorVersion = 512;
        if (details.fragmented)
            return box("ftyp", [
                ascii("iso5"),
                // Major brand
                u32(minorVersion),
                // Minor version
                // Compatible brands
                ascii("iso5"),
                ascii("iso6"),
                ascii("mp41")
            ]);
        return box("ftyp", [
            ascii("isom"),
            // Major brand
            u32(minorVersion),
            // Minor version
            // Compatible brands
            ascii("isom"),
            details.holdsAvc ? ascii("avc1") : [],
            ascii("mp41")
        ]);
    };
    var mdat = function (reserveLargeSize) { return ({ type: "mdat", largeSize: reserveLargeSize }); };
    var free = function (size) { return ({ type: "free", size: size }); };
    var moov = function (tracks, creationTime, fragmented) {
        if (fragmented === void 0) { fragmented = false; }
        return box("moov", null, __spreadArray(__spreadArray([
            mvhd(creationTime, tracks)
        ], __read(tracks.map(function (x) { return trak(x, creationTime); })), false), [
            fragmented ? mvex(tracks) : null
        ], false));
    };
    var mvhd = function (creationTime, tracks) {
        var duration = intoTimescale(Math.max.apply(Math, __spreadArray([0], __read(tracks.filter(function (x) { return x.samples.length > 0; }).map(function (x) {
            var lastSample = lastPresentedSample(x.samples);
            return lastSample.presentationTimestamp + lastSample.duration;
        })), false)), GLOBAL_TIMESCALE);
        var nextTrackId = Math.max.apply(Math, __spreadArray([], __read(tracks.map(function (x) { return x.id; })), false)) + 1;
        var needsU64 = !isU32(creationTime) || !isU32(duration);
        var u32OrU64 = needsU64 ? u64 : u32;
        return fullBox("mvhd", +needsU64, 0, [
            u32OrU64(creationTime),
            // Creation time
            u32OrU64(creationTime),
            // Modification time
            u32(GLOBAL_TIMESCALE),
            // Timescale
            u32OrU64(duration),
            // Duration
            fixed_16_16(1),
            // Preferred rate
            fixed_8_8(1),
            // Preferred volume
            Array(10).fill(0),
            // Reserved
            matrixToBytes(IDENTITY_MATRIX),
            // Matrix
            Array(24).fill(0),
            // Pre-defined
            u32(nextTrackId)
            // Next track ID
        ]);
    };
    var trak = function (track, creationTime) { return box("trak", null, [
        tkhd(track, creationTime),
        mdia(track, creationTime)
    ]); };
    var tkhd = function (track, creationTime) {
        var lastSample = lastPresentedSample(track.samples);
        var durationInGlobalTimescale = intoTimescale(lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0, GLOBAL_TIMESCALE);
        var needsU64 = !isU32(creationTime) || !isU32(durationInGlobalTimescale);
        var u32OrU64 = needsU64 ? u64 : u32;
        var matrix;
        if (track.info.type === "video") {
            matrix = typeof track.info.rotation === "number" ? rotationMatrix(track.info.rotation) : track.info.rotation;
        }
        else {
            matrix = IDENTITY_MATRIX;
        }
        return fullBox("tkhd", +needsU64, 3, [
            u32OrU64(creationTime),
            // Creation time
            u32OrU64(creationTime),
            // Modification time
            u32(track.id),
            // Track ID
            u32(0),
            // Reserved
            u32OrU64(durationInGlobalTimescale),
            // Duration
            Array(8).fill(0),
            // Reserved
            u16(0),
            // Layer
            u16(0),
            // Alternate group
            fixed_8_8(track.info.type === "audio" ? 1 : 0),
            // Volume
            u16(0),
            // Reserved
            matrixToBytes(matrix),
            // Matrix
            fixed_16_16(track.info.type === "video" ? track.info.width : 0),
            // Track width
            fixed_16_16(track.info.type === "video" ? track.info.height : 0)
            // Track height
        ]);
    };
    var mdia = function (track, creationTime) { return box("mdia", null, [
        mdhd(track, creationTime),
        hdlr(track.info.type === "video" ? "vide" : "soun"),
        minf(track)
    ]); };
    var mdhd = function (track, creationTime) {
        var lastSample = lastPresentedSample(track.samples);
        var localDuration = intoTimescale(lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0, track.timescale);
        var needsU64 = !isU32(creationTime) || !isU32(localDuration);
        var u32OrU64 = needsU64 ? u64 : u32;
        return fullBox("mdhd", +needsU64, 0, [
            u32OrU64(creationTime),
            // Creation time
            u32OrU64(creationTime),
            // Modification time
            u32(track.timescale),
            // Timescale
            u32OrU64(localDuration),
            // Duration
            u16(21956),
            // Language ("und", undetermined)
            u16(0)
            // Quality
        ]);
    };
    var hdlr = function (componentSubtype) { return fullBox("hdlr", 0, 0, [
        ascii("mhlr"),
        // Component type
        ascii(componentSubtype),
        // Component subtype
        u32(0),
        // Component manufacturer
        u32(0),
        // Component flags
        u32(0),
        // Component flags mask
        ascii("mp4-muxer-hdlr", true)
        // Component name
    ]); };
    var minf = function (track) { return box("minf", null, [
        track.info.type === "video" ? vmhd() : smhd(),
        dinf(),
        stbl(track)
    ]); };
    var vmhd = function () { return fullBox("vmhd", 0, 1, [
        u16(0),
        // Graphics mode
        u16(0),
        // Opcolor R
        u16(0),
        // Opcolor G
        u16(0)
        // Opcolor B
    ]); };
    var smhd = function () { return fullBox("smhd", 0, 0, [
        u16(0),
        // Balance
        u16(0)
        // Reserved
    ]); };
    var dinf = function () { return box("dinf", null, [
        dref()
    ]); };
    var dref = function () { return fullBox("dref", 0, 0, [
        u32(1)
        // Entry count
    ], [
        url()
    ]); };
    var url = function () { return fullBox("url ", 0, 1); };
    var stbl = function (track) {
        var needsCtts = track.compositionTimeOffsetTable.length > 1 || track.compositionTimeOffsetTable.some(function (x) { return x.sampleCompositionTimeOffset !== 0; });
        return box("stbl", null, [
            stsd(track),
            stts(track),
            stss(track),
            stsc(track),
            stsz(track),
            stco(track),
            needsCtts ? ctts(track) : null
        ]);
    };
    var stsd = function (track) { return fullBox("stsd", 0, 0, [
        u32(1)
        // Entry count
    ], [
        track.info.type === "video" ? videoSampleDescription(VIDEO_CODEC_TO_BOX_NAME[track.info.codec], track) : soundSampleDescription(AUDIO_CODEC_TO_BOX_NAME[track.info.codec], track)
    ]); };
    var videoSampleDescription = function (compressionType, track) { return box(compressionType, [
        Array(6).fill(0),
        // Reserved
        u16(1),
        // Data reference index
        u16(0),
        // Pre-defined
        u16(0),
        // Reserved
        Array(12).fill(0),
        // Pre-defined
        u16(track.info.width),
        // Width
        u16(track.info.height),
        // Height
        u32(4718592),
        // Horizontal resolution
        u32(4718592),
        // Vertical resolution
        u32(0),
        // Reserved
        u16(1),
        // Frame count
        Array(32).fill(0),
        // Compressor name
        u16(24),
        // Depth
        i16(65535)
        // Pre-defined
    ], [
        VIDEO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track),
        track.info.decoderConfig.colorSpace ? colr(track) : null
    ]); };
    var COLOR_PRIMARIES_MAP = {
        "bt709": 1,
        // ITU-R BT.709
        "bt470bg": 5,
        // ITU-R BT.470BG
        "smpte170m": 6
        // ITU-R BT.601 525 - SMPTE 170M
    };
    var TRANSFER_CHARACTERISTICS_MAP = {
        "bt709": 1,
        // ITU-R BT.709
        "smpte170m": 6,
        // SMPTE 170M
        "iec61966-2-1": 13
        // IEC 61966-2-1
    };
    var MATRIX_COEFFICIENTS_MAP = {
        "rgb": 0,
        // Identity
        "bt709": 1,
        // ITU-R BT.709
        "bt470bg": 5,
        // ITU-R BT.470BG
        "smpte170m": 6
        // SMPTE 170M
    };
    var colr = function (track) { return box("colr", [
        ascii("nclx"),
        // Colour type
        u16(COLOR_PRIMARIES_MAP[track.info.decoderConfig.colorSpace.primaries]),
        // Colour primaries
        u16(TRANSFER_CHARACTERISTICS_MAP[track.info.decoderConfig.colorSpace.transfer]),
        // Transfer characteristics
        u16(MATRIX_COEFFICIENTS_MAP[track.info.decoderConfig.colorSpace.matrix]),
        // Matrix coefficients
        u8((track.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7)
        // Full range flag
    ]); };
    var avcC = function (track) { return track.info.decoderConfig && box("avcC", __spreadArray([], __read(new Uint8Array(track.info.decoderConfig.description)), false)); };
    var hvcC = function (track) { return track.info.decoderConfig && box("hvcC", __spreadArray([], __read(new Uint8Array(track.info.decoderConfig.description)), false)); };
    var vpcC = function (track) {
        if (!track.info.decoderConfig) {
            return null;
        }
        var decoderConfig = track.info.decoderConfig;
        if (!decoderConfig.colorSpace) {
            throw new Error("'colorSpace' is required in the decoder config for VP9.");
        }
        var parts = decoderConfig.codec.split(".");
        var profile = Number(parts[1]);
        var level = Number(parts[2]);
        var bitDepth = Number(parts[3]);
        var chromaSubsampling = 0;
        var thirdByte = (bitDepth << 4) + (chromaSubsampling << 1) + Number(decoderConfig.colorSpace.fullRange);
        var colourPrimaries = 2;
        var transferCharacteristics = 2;
        var matrixCoefficients = 2;
        return fullBox("vpcC", 1, 0, [
            u8(profile),
            // Profile
            u8(level),
            // Level
            u8(thirdByte),
            // Bit depth, chroma subsampling, full range
            u8(colourPrimaries),
            // Colour primaries
            u8(transferCharacteristics),
            // Transfer characteristics
            u8(matrixCoefficients),
            // Matrix coefficients
            u16(0)
            // Codec initialization data size
        ]);
    };
    var av1C = function () {
        var marker = 1;
        var version = 1;
        var firstByte = (marker << 7) + version;
        return box("av1C", [
            firstByte,
            0,
            0,
            0
        ]);
    };
    var soundSampleDescription = function (compressionType, track) { return box(compressionType, [
        Array(6).fill(0),
        // Reserved
        u16(1),
        // Data reference index
        u16(0),
        // Version
        u16(0),
        // Revision level
        u32(0),
        // Vendor
        u16(track.info.numberOfChannels),
        // Number of channels
        u16(16),
        // Sample size (bits)
        u16(0),
        // Compression ID
        u16(0),
        // Packet size
        fixed_16_16(track.info.sampleRate)
        // Sample rate
    ], [
        AUDIO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track)
    ]); };
    var esds = function (track) {
        var description = new Uint8Array(track.info.decoderConfig.description);
        return fullBox("esds", 0, 0, __spreadArray(__spreadArray([
            // https://stackoverflow.com/a/54803118
            u32(58753152),
            // TAG(3) = Object Descriptor ([2])
            u8(32 + description.byteLength),
            // length of this OD (which includes the next 2 tags)
            u16(1),
            // ES_ID = 1
            u8(0),
            // flags etc = 0
            u32(75530368),
            // TAG(4) = ES Descriptor ([2]) embedded in above OD
            u8(18 + description.byteLength),
            // length of this ESD
            u8(64),
            // MPEG-4 Audio
            u8(21),
            // stream type(6bits)=5 audio, flags(2bits)=1
            u24(0),
            // 24bit buffer size
            u32(130071),
            // max bitrate
            u32(130071),
            // avg bitrate
            u32(92307584),
            // TAG(5) = ASC ([2],[3]) embedded in above OD
            u8(description.byteLength)
        ], __read(description), false), [
            u32(109084800),
            // TAG(6)
            u8(1),
            // length
            u8(2)
            // data
        ], false));
    };
    var dOps = function (track) {
        var _a;
        var preskip = 3840;
        var gain = 0;
        var description = (_a = track.info.decoderConfig) === null || _a === void 0 ? void 0 : _a.description;
        if (description) {
            if (description.byteLength < 18) {
                throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");
            }
            var view2 = ArrayBuffer.isView(description) ? new DataView(description.buffer, description.byteOffset, description.byteLength) : new DataView(description);
            preskip = view2.getUint16(10, true);
            gain = view2.getInt16(14, true);
        }
        return box("dOps", [
            u8(0),
            // Version
            u8(track.info.numberOfChannels),
            // OutputChannelCount
            u16(preskip),
            u32(track.info.sampleRate),
            // InputSampleRate
            fixed_8_8(gain),
            // OutputGain
            u8(0)
            // ChannelMappingFamily
        ]);
    };
    var stts = function (track) {
        return fullBox("stts", 0, 0, [
            u32(track.timeToSampleTable.length),
            // Number of entries
            track.timeToSampleTable.map(function (x) { return [
                // Time-to-sample table
                u32(x.sampleCount),
                // Sample count
                u32(x.sampleDelta)
                // Sample duration
            ]; })
        ]);
    };
    var stss = function (track) {
        if (track.samples.every(function (x) { return x.type === "key"; }))
            return null;
        var keySamples = __spreadArray([], __read(track.samples.entries()), false).filter(function (_a) {
            var _b = __read(_a, 2), sample = _b[1];
            return sample.type === "key";
        });
        return fullBox("stss", 0, 0, [
            u32(keySamples.length),
            // Number of entries
            keySamples.map(function (_a) {
                var _b = __read(_a, 1), index = _b[0];
                return u32(index + 1);
            })
            // Sync sample table
        ]);
    };
    var stsc = function (track) {
        return fullBox("stsc", 0, 0, [
            u32(track.compactlyCodedChunkTable.length),
            // Number of entries
            track.compactlyCodedChunkTable.map(function (x) { return [
                // Sample-to-chunk table
                u32(x.firstChunk),
                // First chunk
                u32(x.samplesPerChunk),
                // Samples per chunk
                u32(1)
                // Sample description index
            ]; })
        ]);
    };
    var stsz = function (track) { return fullBox("stsz", 0, 0, [
        u32(0),
        // Sample size (0 means non-constant size)
        u32(track.samples.length),
        // Number of entries
        track.samples.map(function (x) { return u32(x.size); })
        // Sample size table
    ]); };
    var stco = function (track) {
        if (track.finalizedChunks.length > 0 && last(track.finalizedChunks).offset >= Math.pow(2, 32)) {
            return fullBox("co64", 0, 0, [
                u32(track.finalizedChunks.length),
                // Number of entries
                track.finalizedChunks.map(function (x) { return u64(x.offset); })
                // Chunk offset table
            ]);
        }
        return fullBox("stco", 0, 0, [
            u32(track.finalizedChunks.length),
            // Number of entries
            track.finalizedChunks.map(function (x) { return u32(x.offset); })
            // Chunk offset table
        ]);
    };
    var ctts = function (track) {
        return fullBox("ctts", 0, 0, [
            u32(track.compositionTimeOffsetTable.length),
            // Number of entries
            track.compositionTimeOffsetTable.map(function (x) { return [
                // Time-to-sample table
                u32(x.sampleCount),
                // Sample count
                u32(x.sampleCompositionTimeOffset)
                // Sample offset
            ]; })
        ]);
    };
    var mvex = function (tracks) {
        return box("mvex", null, tracks.map(trex));
    };
    var trex = function (track) {
        return fullBox("trex", 0, 0, [
            u32(track.id),
            // Track ID
            u32(1),
            // Default sample description index
            u32(0),
            // Default sample duration
            u32(0),
            // Default sample size
            u32(0)
            // Default sample flags
        ]);
    };
    var moof = function (sequenceNumber, tracks) {
        return box("moof", null, __spreadArray([
            mfhd(sequenceNumber)
        ], __read(tracks.map(traf)), false));
    };
    var mfhd = function (sequenceNumber) {
        return fullBox("mfhd", 0, 0, [
            u32(sequenceNumber)
            // Sequence number
        ]);
    };
    var fragmentSampleFlags = function (sample) {
        var byte1 = 0;
        var byte2 = 0;
        var byte3 = 0;
        var byte4 = 0;
        var sampleIsDifferenceSample = sample.type === "delta";
        byte2 |= +sampleIsDifferenceSample;
        if (sampleIsDifferenceSample) {
            byte1 |= 1;
        }
        else {
            byte1 |= 2;
        }
        return byte1 << 24 | byte2 << 16 | byte3 << 8 | byte4;
    };
    var traf = function (track) {
        return box("traf", null, [
            tfhd(track),
            tfdt(track),
            trun(track)
        ]);
    };
    var tfhd = function (track) {
        var _a;
        var tfFlags = 0;
        tfFlags |= 8;
        tfFlags |= 16;
        tfFlags |= 32;
        tfFlags |= 131072;
        var referenceSample = (_a = track.currentChunk.samples[1]) !== null && _a !== void 0 ? _a : track.currentChunk.samples[0];
        var referenceSampleInfo = {
            duration: referenceSample.timescaleUnitsToNextSample,
            size: referenceSample.size,
            flags: fragmentSampleFlags(referenceSample)
        };
        return fullBox("tfhd", 0, tfFlags, [
            u32(track.id),
            // Track ID
            u32(referenceSampleInfo.duration),
            // Default sample duration
            u32(referenceSampleInfo.size),
            // Default sample size
            u32(referenceSampleInfo.flags)
            // Default sample flags
        ]);
    };
    var tfdt = function (track) {
        return fullBox("tfdt", 1, 0, [
            u64(intoTimescale(track.currentChunk.startTimestamp, track.timescale))
            // Base Media Decode Time
        ]);
    };
    var trun = function (track) {
        var allSampleDurations = track.currentChunk.samples.map(function (x) { return x.timescaleUnitsToNextSample; });
        var allSampleSizes = track.currentChunk.samples.map(function (x) { return x.size; });
        var allSampleFlags = track.currentChunk.samples.map(fragmentSampleFlags);
        var allSampleCompositionTimeOffsets = track.currentChunk.samples.map(function (x) { return intoTimescale(x.presentationTimestamp - x.decodeTimestamp, track.timescale); });
        var uniqueSampleDurations = new Set(allSampleDurations);
        var uniqueSampleSizes = new Set(allSampleSizes);
        var uniqueSampleFlags = new Set(allSampleFlags);
        var uniqueSampleCompositionTimeOffsets = new Set(allSampleCompositionTimeOffsets);
        var firstSampleFlagsPresent = uniqueSampleFlags.size === 2 && allSampleFlags[0] !== allSampleFlags[1];
        var sampleDurationPresent = uniqueSampleDurations.size > 1;
        var sampleSizePresent = uniqueSampleSizes.size > 1;
        var sampleFlagsPresent = !firstSampleFlagsPresent && uniqueSampleFlags.size > 1;
        var sampleCompositionTimeOffsetsPresent = uniqueSampleCompositionTimeOffsets.size > 1 || __spreadArray([], __read(uniqueSampleCompositionTimeOffsets), false).some(function (x) { return x !== 0; });
        var flags = 0;
        flags |= 1;
        flags |= 4 * +firstSampleFlagsPresent;
        flags |= 256 * +sampleDurationPresent;
        flags |= 512 * +sampleSizePresent;
        flags |= 1024 * +sampleFlagsPresent;
        flags |= 2048 * +sampleCompositionTimeOffsetsPresent;
        return fullBox("trun", 1, flags, [
            u32(track.currentChunk.samples.length),
            // Sample count
            u32(track.currentChunk.offset - track.currentChunk.moofOffset || 0),
            // Data offset
            firstSampleFlagsPresent ? u32(allSampleFlags[0]) : [],
            track.currentChunk.samples.map(function (_, i) { return [
                sampleDurationPresent ? u32(allSampleDurations[i]) : [],
                // Sample duration
                sampleSizePresent ? u32(allSampleSizes[i]) : [],
                // Sample size
                sampleFlagsPresent ? u32(allSampleFlags[i]) : [],
                // Sample flags
                // Sample composition time offsets
                sampleCompositionTimeOffsetsPresent ? i32(allSampleCompositionTimeOffsets[i]) : []
            ]; })
        ]);
    };
    var mfra = function (tracks) {
        return box("mfra", null, __spreadArray(__spreadArray([], __read(tracks.map(tfra)), false), [
            mfro()
        ], false));
    };
    var tfra = function (track, trackIndex) {
        var version = 1;
        return fullBox("tfra", version, 0, [
            u32(track.id),
            // Track ID
            u32(63),
            // This specifies that traf number, trun number and sample number are 32-bit ints
            u32(track.finalizedChunks.length),
            // Number of entries
            track.finalizedChunks.map(function (chunk) { return [
                u64(intoTimescale(chunk.startTimestamp, track.timescale)),
                // Time
                u64(chunk.moofOffset),
                // moof offset
                u32(trackIndex + 1),
                // traf number
                u32(1),
                // trun number
                u32(1)
                // Sample number
            ]; })
        ]);
    };
    var mfro = function () {
        return fullBox("mfro", 0, 0, [
            // This value needs to be overwritten manually from the outside, where the actual size of the enclosing mfra box
            // is known
            u32(0)
            // Size
        ]);
    };
    var VIDEO_CODEC_TO_BOX_NAME = {
        "avc": "avc1",
        "hevc": "hvc1",
        "vp9": "vp09",
        "av1": "av01"
    };
    var VIDEO_CODEC_TO_CONFIGURATION_BOX = {
        "avc": avcC,
        "hevc": hvcC,
        "vp9": vpcC,
        "av1": av1C
    };
    var AUDIO_CODEC_TO_BOX_NAME = {
        "aac": "mp4a",
        "opus": "Opus"
    };
    var AUDIO_CODEC_TO_CONFIGURATION_BOX = {
        "aac": esds,
        "opus": dOps
    };
    // src/target.ts
    var isTarget = Symbol("isTarget");
    var Target = /** @class */ (function () {
        function Target() {
        }
        return Target;
    }());
    isTarget;
    var ArrayBufferTarget = /** @class */ (function (_super) {
        __extends(ArrayBufferTarget, _super);
        function ArrayBufferTarget() {
            var _this = _super.apply(this, __spreadArray([], __read(arguments), false)) || this;
            _this.buffer = null;
            return _this;
        }
        return ArrayBufferTarget;
    }(Target));
    var StreamTarget = /** @class */ (function (_super) {
        __extends(StreamTarget, _super);
        function StreamTarget(options) {
            var _this = _super.call(this) || this;
            _this.options = options;
            if (typeof options !== "object") {
                throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");
            }
            if (options.onData) {
                if (typeof options.onData !== "function") {
                    throw new TypeError("options.onData, when provided, must be a function.");
                }
                if (options.onData.length < 2) {
                    throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.");
                }
            }
            if (options.chunked !== void 0 && typeof options.chunked !== "boolean") {
                throw new TypeError("options.chunked, when provided, must be a boolean.");
            }
            if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize < 1024)) {
                throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
            }
            return _this;
        }
        return StreamTarget;
    }(Target));
    var FileSystemWritableFileStreamTarget = /** @class */ (function (_super) {
        __extends(FileSystemWritableFileStreamTarget, _super);
        function FileSystemWritableFileStreamTarget(stream, options) {
            var _this = _super.call(this) || this;
            _this.stream = stream;
            _this.options = options;
            if (!(stream instanceof FileSystemWritableFileStream)) {
                throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");
            }
            if (options !== void 0 && typeof options !== "object") {
                throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");
            }
            if (options) {
                if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize <= 0)) {
                    throw new TypeError("options.chunkSize, when provided, must be a positive integer");
                }
            }
            return _this;
        }
        return FileSystemWritableFileStreamTarget;
    }(Target));
    // src/writer.ts
    var _helper, _helperView;
    var Writer = /** @class */ (function () {
        function class_1() {
            this.pos = 0;
            __privateAdd(this, _helper, new Uint8Array(8));
            __privateAdd(this, _helperView, new DataView(__privateGet(this, _helper).buffer));
            /**
             * Stores the position from the start of the file to where boxes elements have been written. This is used to
             * rewrite/edit elements that were already added before, and to measure sizes of things.
             */
            this.offsets = /* @__PURE__ */ new WeakMap();
        }
        /** Sets the current position for future writes to a new one. */
        class_1.prototype.seek = function (newPos) {
            this.pos = newPos;
        };
        class_1.prototype.writeU32 = function (value) {
            __privateGet(this, _helperView).setUint32(0, value, false);
            this.write(__privateGet(this, _helper).subarray(0, 4));
        };
        class_1.prototype.writeU64 = function (value) {
            __privateGet(this, _helperView).setUint32(0, Math.floor(value / Math.pow(2, 32)), false);
            __privateGet(this, _helperView).setUint32(4, value, false);
            this.write(__privateGet(this, _helper).subarray(0, 8));
        };
        class_1.prototype.writeAscii = function (text) {
            for (var i = 0; i < text.length; i++) {
                __privateGet(this, _helperView).setUint8(i % 8, text.charCodeAt(i));
                if (i % 8 === 7)
                    this.write(__privateGet(this, _helper));
            }
            if (text.length % 8 !== 0) {
                this.write(__privateGet(this, _helper).subarray(0, text.length % 8));
            }
        };
        class_1.prototype.writeBox = function (box2) {
            var e_3, _a;
            var _b, _c;
            this.offsets.set(box2, this.pos);
            if (box2.contents && !box2.children) {
                this.writeBoxHeader(box2, (_b = box2.size) !== null && _b !== void 0 ? _b : box2.contents.byteLength + 8);
                this.write(box2.contents);
            }
            else {
                var startPos = this.pos;
                this.writeBoxHeader(box2, 0);
                if (box2.contents)
                    this.write(box2.contents);
                if (box2.children) {
                    try {
                        for (var _d = __values(box2.children), _e = _d.next(); !_e.done; _e = _d.next()) {
                            var child = _e.value;
                            if (child)
                                this.writeBox(child);
                        }
                    }
                    catch (e_3_1) { e_3 = { error: e_3_1 }; }
                    finally {
                        try {
                            if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                        }
                        finally { if (e_3) throw e_3.error; }
                    }
                }
                var endPos = this.pos;
                var size = (_c = box2.size) !== null && _c !== void 0 ? _c : endPos - startPos;
                this.seek(startPos);
                this.writeBoxHeader(box2, size);
                this.seek(endPos);
            }
        };
        class_1.prototype.writeBoxHeader = function (box2, size) {
            this.writeU32(box2.largeSize ? 1 : size);
            this.writeAscii(box2.type);
            if (box2.largeSize)
                this.writeU64(size);
        };
        class_1.prototype.measureBoxHeader = function (box2) {
            return 8 + (box2.largeSize ? 8 : 0);
        };
        class_1.prototype.patchBox = function (box2) {
            var endPos = this.pos;
            this.seek(this.offsets.get(box2));
            this.writeBox(box2);
            this.seek(endPos);
        };
        class_1.prototype.measureBox = function (box2) {
            var e_4, _a;
            if (box2.contents && !box2.children) {
                var headerSize = this.measureBoxHeader(box2);
                return headerSize + box2.contents.byteLength;
            }
            else {
                var result = this.measureBoxHeader(box2);
                if (box2.contents)
                    result += box2.contents.byteLength;
                if (box2.children) {
                    try {
                        for (var _b = __values(box2.children), _c = _b.next(); !_c.done; _c = _b.next()) {
                            var child = _c.value;
                            if (child)
                                result += this.measureBox(child);
                        }
                    }
                    catch (e_4_1) { e_4 = { error: e_4_1 }; }
                    finally {
                        try {
                            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                        }
                        finally { if (e_4) throw e_4.error; }
                    }
                }
                return result;
            }
        };
        return class_1;
    }());
    _helper = new WeakMap();
    _helperView = new WeakMap();
    var _target, _buffer, _bytes, _maxPos, _ensureSize, ensureSize_fn;
    var ArrayBufferTargetWriter = /** @class */ (function (_super) {
        __extends(class_2, _super);
        function class_2(target) {
            var _this = _super.call(this) || this;
            __privateAdd(_this, _ensureSize);
            __privateAdd(_this, _target, void 0);
            __privateAdd(_this, _buffer, new ArrayBuffer(Math.pow(2, 16)));
            __privateAdd(_this, _bytes, new Uint8Array(__privateGet(_this, _buffer)));
            __privateAdd(_this, _maxPos, 0);
            __privateSet(_this, _target, target);
            return _this;
        }
        class_2.prototype.write = function (data) {
            __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos + data.byteLength);
            __privateGet(this, _bytes).set(data, this.pos);
            this.pos += data.byteLength;
            __privateSet(this, _maxPos, Math.max(__privateGet(this, _maxPos), this.pos));
        };
        class_2.prototype.finalize = function () {
            __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos);
            __privateGet(this, _target).buffer = __privateGet(this, _buffer).slice(0, Math.max(__privateGet(this, _maxPos), this.pos));
        };
        return class_2;
    }(Writer));
    _target = new WeakMap();
    _buffer = new WeakMap();
    _bytes = new WeakMap();
    _maxPos = new WeakMap();
    _ensureSize = new WeakSet();
    ensureSize_fn = function (size) {
        var newLength = __privateGet(this, _buffer).byteLength;
        while (newLength < size)
            newLength *= 2;
        if (newLength === __privateGet(this, _buffer).byteLength)
            return;
        var newBuffer = new ArrayBuffer(newLength);
        var newBytes = new Uint8Array(newBuffer);
        newBytes.set(__privateGet(this, _bytes), 0);
        __privateSet(this, _buffer, newBuffer);
        __privateSet(this, _bytes, newBytes);
    };
    var DEFAULT_CHUNK_SIZE = Math.pow(2, 24);
    var MAX_CHUNKS_AT_ONCE = 2;
    var _target2, _sections, _chunked, _chunkSize, _chunks, _writeDataIntoChunks, writeDataIntoChunks_fn, _insertSectionIntoChunk, insertSectionIntoChunk_fn, _createChunk, createChunk_fn, _flushChunks, flushChunks_fn;
    var StreamTargetWriter = /** @class */ (function (_super) {
        __extends(class_3, _super);
        function class_3(target) {
            var _a, _b, _c, _d;
            var _this = _super.call(this) || this;
            __privateAdd(_this, _writeDataIntoChunks);
            __privateAdd(_this, _insertSectionIntoChunk);
            __privateAdd(_this, _createChunk);
            __privateAdd(_this, _flushChunks);
            __privateAdd(_this, _target2, void 0);
            __privateAdd(_this, _sections, []);
            __privateAdd(_this, _chunked, void 0);
            __privateAdd(_this, _chunkSize, void 0);
            /**
             * The data is divided up into fixed-size chunks, whose contents are first filled in RAM and then flushed out.
             * A chunk is flushed if all of its contents have been written.
             */
            __privateAdd(_this, _chunks, []);
            __privateSet(_this, _target2, target);
            __privateSet(_this, _chunked, (_b = (_a = target.options) === null || _a === void 0 ? void 0 : _a.chunked) !== null && _b !== void 0 ? _b : false);
            __privateSet(_this, _chunkSize, (_d = (_c = target.options) === null || _c === void 0 ? void 0 : _c.chunkSize) !== null && _d !== void 0 ? _d : DEFAULT_CHUNK_SIZE);
            return _this;
        }
        class_3.prototype.write = function (data) {
            __privateGet(this, _sections).push({
                data: data.slice(),
                start: this.pos
            });
            this.pos += data.byteLength;
        };
        class_3.prototype.flush = function () {
            var e_5, _a, e_6, _b;
            var _c, _d;
            if (__privateGet(this, _sections).length === 0)
                return;
            var chunks = [];
            var sorted = __spreadArray([], __read(__privateGet(this, _sections)), false).sort(function (a, b) { return a.start - b.start; });
            chunks.push({
                start: sorted[0].start,
                size: sorted[0].data.byteLength
            });
            for (var i = 1; i < sorted.length; i++) {
                var lastChunk = chunks[chunks.length - 1];
                var section = sorted[i];
                if (section.start <= lastChunk.start + lastChunk.size) {
                    lastChunk.size = Math.max(lastChunk.size, section.start + section.data.byteLength - lastChunk.start);
                }
                else {
                    chunks.push({
                        start: section.start,
                        size: section.data.byteLength
                    });
                }
            }
            try {
                for (var chunks_1 = __values(chunks), chunks_1_1 = chunks_1.next(); !chunks_1_1.done; chunks_1_1 = chunks_1.next()) {
                    var chunk = chunks_1_1.value;
                    chunk.data = new Uint8Array(chunk.size);
                    try {
                        for (var _e = (e_6 = void 0, __values(__privateGet(this, _sections))), _f = _e.next(); !_f.done; _f = _e.next()) {
                            var section = _f.value;
                            if (chunk.start <= section.start && section.start < chunk.start + chunk.size) {
                                chunk.data.set(section.data, section.start - chunk.start);
                            }
                        }
                    }
                    catch (e_6_1) { e_6 = { error: e_6_1 }; }
                    finally {
                        try {
                            if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                        }
                        finally { if (e_6) throw e_6.error; }
                    }
                    if (__privateGet(this, _chunked)) {
                        __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, chunk.data, chunk.start);
                        __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
                    }
                    else {
                        (_d = (_c = __privateGet(this, _target2).options).onData) === null || _d === void 0 ? void 0 : _d.call(_c, chunk.data, chunk.start);
                    }
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (chunks_1_1 && !chunks_1_1.done && (_a = chunks_1.return)) _a.call(chunks_1);
                }
                finally { if (e_5) throw e_5.error; }
            }
            __privateGet(this, _sections).length = 0;
        };
        class_3.prototype.finalize = function () {
            if (__privateGet(this, _chunked)) {
                __privateMethod(this, _flushChunks, flushChunks_fn).call(this, true);
            }
        };
        return class_3;
    }(Writer));
    _target2 = new WeakMap();
    _sections = new WeakMap();
    _chunked = new WeakMap();
    _chunkSize = new WeakMap();
    _chunks = new WeakMap();
    _writeDataIntoChunks = new WeakSet();
    writeDataIntoChunks_fn = function (data, position) {
        var _this = this;
        var chunkIndex = __privateGet(this, _chunks).findIndex(function (x) { return x.start <= position && position < x.start + __privateGet(_this, _chunkSize); });
        if (chunkIndex === -1)
            chunkIndex = __privateMethod(this, _createChunk, createChunk_fn).call(this, position);
        var chunk = __privateGet(this, _chunks)[chunkIndex];
        var relativePosition = position - chunk.start;
        var toWrite = data.subarray(0, Math.min(__privateGet(this, _chunkSize) - relativePosition, data.byteLength));
        chunk.data.set(toWrite, relativePosition);
        var section = {
            start: relativePosition,
            end: relativePosition + toWrite.byteLength
        };
        __privateMethod(this, _insertSectionIntoChunk, insertSectionIntoChunk_fn).call(this, chunk, section);
        if (chunk.written[0].start === 0 && chunk.written[0].end === __privateGet(this, _chunkSize)) {
            chunk.shouldFlush = true;
        }
        if (__privateGet(this, _chunks).length > MAX_CHUNKS_AT_ONCE) {
            for (var i = 0; i < __privateGet(this, _chunks).length - 1; i++) {
                __privateGet(this, _chunks)[i].shouldFlush = true;
            }
            __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
        }
        if (toWrite.byteLength < data.byteLength) {
            __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, data.subarray(toWrite.byteLength), position + toWrite.byteLength);
        }
    };
    _insertSectionIntoChunk = new WeakSet();
    insertSectionIntoChunk_fn = function (chunk, section) {
        var low = 0;
        var high = chunk.written.length - 1;
        var index = -1;
        while (low <= high) {
            var mid = Math.floor(low + (high - low + 1) / 2);
            if (chunk.written[mid].start <= section.start) {
                low = mid + 1;
                index = mid;
            }
            else {
                high = mid - 1;
            }
        }
        chunk.written.splice(index + 1, 0, section);
        if (index === -1 || chunk.written[index].end < section.start)
            index++;
        while (index < chunk.written.length - 1 && chunk.written[index].end >= chunk.written[index + 1].start) {
            chunk.written[index].end = Math.max(chunk.written[index].end, chunk.written[index + 1].end);
            chunk.written.splice(index + 1, 1);
        }
    };
    _createChunk = new WeakSet();
    createChunk_fn = function (includesPosition) {
        var start = Math.floor(includesPosition / __privateGet(this, _chunkSize)) * __privateGet(this, _chunkSize);
        var chunk = {
            start: start,
            data: new Uint8Array(__privateGet(this, _chunkSize)),
            written: [],
            shouldFlush: false
        };
        __privateGet(this, _chunks).push(chunk);
        __privateGet(this, _chunks).sort(function (a, b) { return a.start - b.start; });
        return __privateGet(this, _chunks).indexOf(chunk);
    };
    _flushChunks = new WeakSet();
    flushChunks_fn = function (force) {
        var e_7, _a;
        var _b, _c;
        if (force === void 0) { force = false; }
        for (var i = 0; i < __privateGet(this, _chunks).length; i++) {
            var chunk = __privateGet(this, _chunks)[i];
            if (!chunk.shouldFlush && !force)
                continue;
            try {
                for (var _d = (e_7 = void 0, __values(chunk.written)), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var section = _e.value;
                    (_c = (_b = __privateGet(this, _target2).options).onData) === null || _c === void 0 ? void 0 : _c.call(_b, chunk.data.subarray(section.start, section.end), chunk.start + section.start);
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                }
                finally { if (e_7) throw e_7.error; }
            }
            __privateGet(this, _chunks).splice(i--, 1);
        }
    };
    var FileSystemWritableFileStreamTargetWriter = /** @class */ (function (_super) {
        __extends(class_4, _super);
        function class_4(target) {
            var _a;
            return _super.call(this, new StreamTarget({
                onData: function (data, position) { return target.stream.write({
                    type: "write",
                    data: data,
                    position: position
                }); },
                chunked: true,
                chunkSize: (_a = target.options) === null || _a === void 0 ? void 0 : _a.chunkSize
            })) || this;
        }
        return class_4;
    }(StreamTargetWriter));
    // src/muxer.ts
    var GLOBAL_TIMESCALE = 1e3;
    var SUPPORTED_VIDEO_CODECS = ["avc", "hevc", "vp9", "av1"];
    var SUPPORTED_AUDIO_CODECS = ["aac", "opus"];
    var TIMESTAMP_OFFSET = 2082844800;
    var FIRST_TIMESTAMP_BEHAVIORS = ["strict", "offset", "cross-track-offset"];
    var _options, _writer, _ftypSize, _mdat, _videoTrack, _audioTrack, _creationTime, _finalizedChunks, _nextFragmentNumber, _videoSampleQueue, _audioSampleQueue, _finalized, _validateOptions, validateOptions_fn, _writeHeader, writeHeader_fn, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn, _prepareTracks, prepareTracks_fn, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn, _createSampleForTrack, createSampleForTrack_fn, _addSampleToTrack, addSampleToTrack_fn, _validateTimestamp, validateTimestamp_fn, _finalizeCurrentChunk, finalizeCurrentChunk_fn, _finalizeFragment, finalizeFragment_fn, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn, _ensureNotFinalized, ensureNotFinalized_fn;
    var Muxer = /** @class */ (function () {
        function class_5(options) {
            __privateAdd(this, _validateOptions);
            __privateAdd(this, _writeHeader);
            __privateAdd(this, _computeMoovSizeUpperBound);
            __privateAdd(this, _prepareTracks);
            // https://wiki.multimedia.cx/index.php/MPEG-4_Audio
            __privateAdd(this, _generateMpeg4AudioSpecificConfig);
            __privateAdd(this, _createSampleForTrack);
            __privateAdd(this, _addSampleToTrack);
            __privateAdd(this, _validateTimestamp);
            __privateAdd(this, _finalizeCurrentChunk);
            __privateAdd(this, _finalizeFragment);
            __privateAdd(this, _maybeFlushStreamingTargetWriter);
            __privateAdd(this, _ensureNotFinalized);
            __privateAdd(this, _options, void 0);
            __privateAdd(this, _writer, void 0);
            __privateAdd(this, _ftypSize, void 0);
            __privateAdd(this, _mdat, void 0);
            __privateAdd(this, _videoTrack, null);
            __privateAdd(this, _audioTrack, null);
            __privateAdd(this, _creationTime, Math.floor(Date.now() / 1e3) + TIMESTAMP_OFFSET);
            __privateAdd(this, _finalizedChunks, []);
            // Fields for fragmented MP4:
            __privateAdd(this, _nextFragmentNumber, 1);
            __privateAdd(this, _videoSampleQueue, []);
            __privateAdd(this, _audioSampleQueue, []);
            __privateAdd(this, _finalized, false);
            __privateMethod(this, _validateOptions, validateOptions_fn).call(this, options);
            options.video = deepClone(options.video);
            options.audio = deepClone(options.audio);
            options.fastStart = deepClone(options.fastStart);
            this.target = options.target;
            __privateSet(this, _options, __assign({ firstTimestampBehavior: "strict" }, options));
            if (options.target instanceof ArrayBufferTarget) {
                __privateSet(this, _writer, new ArrayBufferTargetWriter(options.target));
            }
            else if (options.target instanceof StreamTarget) {
                __privateSet(this, _writer, new StreamTargetWriter(options.target));
            }
            else if (options.target instanceof FileSystemWritableFileStreamTarget) {
                __privateSet(this, _writer, new FileSystemWritableFileStreamTargetWriter(options.target));
            }
            else {
                throw new Error("Invalid target: ".concat(options.target));
            }
            __privateMethod(this, _prepareTracks, prepareTracks_fn).call(this);
            __privateMethod(this, _writeHeader, writeHeader_fn).call(this);
        }
        class_5.prototype.addVideoChunk = function (sample, meta, timestamp, compositionTimeOffset) {
            if (!(sample instanceof EncodedVideoChunk)) {
                throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");
            }
            if (meta && typeof meta !== "object") {
                throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");
            }
            if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
                throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");
            }
            if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
                throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");
            }
            var data = new Uint8Array(sample.byteLength);
            sample.copyTo(data);
            this.addVideoChunkRaw(data, sample.type, timestamp !== null && timestamp !== void 0 ? timestamp : sample.timestamp, sample.duration, meta, compositionTimeOffset);
        };
        class_5.prototype.addVideoChunkRaw = function (data, type, timestamp, duration, meta, compositionTimeOffset) {
            if (!(data instanceof Uint8Array)) {
                throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");
            }
            if (type !== "key" && type !== "delta") {
                throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");
            }
            if (!Number.isFinite(timestamp) || timestamp < 0) {
                throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");
            }
            if (!Number.isFinite(duration) || duration < 0) {
                throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");
            }
            if (meta && typeof meta !== "object") {
                throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");
            }
            if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
                throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");
            }
            __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
            if (!__privateGet(this, _options).video)
                throw new Error("No video track declared.");
            if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _videoTrack).samples.length === __privateGet(this, _options).fastStart.expectedVideoChunks) {
                throw new Error("Cannot add more video chunks than specified in 'fastStart' (".concat(__privateGet(this, _options).fastStart.expectedVideoChunks, ")."));
            }
            var videoSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _videoTrack), data, type, timestamp, duration, meta, compositionTimeOffset);
            if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _audioTrack)) {
                while (__privateGet(this, _audioSampleQueue).length > 0 && __privateGet(this, _audioSampleQueue)[0].decodeTimestamp <= videoSample.decodeTimestamp) {
                    var audioSample = __privateGet(this, _audioSampleQueue).shift();
                    __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
                }
                if (videoSample.decodeTimestamp <= __privateGet(this, _audioTrack).lastDecodeTimestamp) {
                    __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
                }
                else {
                    __privateGet(this, _videoSampleQueue).push(videoSample);
                }
            }
            else {
                __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
            }
        };
        class_5.prototype.addAudioChunk = function (sample, meta, timestamp) {
            if (!(sample instanceof EncodedAudioChunk)) {
                throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");
            }
            if (meta && typeof meta !== "object") {
                throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");
            }
            if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
                throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");
            }
            var data = new Uint8Array(sample.byteLength);
            sample.copyTo(data);
            this.addAudioChunkRaw(data, sample.type, timestamp !== null && timestamp !== void 0 ? timestamp : sample.timestamp, sample.duration, meta);
        };
        class_5.prototype.addAudioChunkRaw = function (data, type, timestamp, duration, meta) {
            if (!(data instanceof Uint8Array)) {
                throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");
            }
            if (type !== "key" && type !== "delta") {
                throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");
            }
            if (!Number.isFinite(timestamp) || timestamp < 0) {
                throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");
            }
            if (!Number.isFinite(duration) || duration < 0) {
                throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");
            }
            if (meta && typeof meta !== "object") {
                throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");
            }
            __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
            if (!__privateGet(this, _options).audio)
                throw new Error("No audio track declared.");
            if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _audioTrack).samples.length === __privateGet(this, _options).fastStart.expectedAudioChunks) {
                throw new Error("Cannot add more audio chunks than specified in 'fastStart' (".concat(__privateGet(this, _options).fastStart.expectedAudioChunks, ")."));
            }
            var audioSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _audioTrack), data, type, timestamp, duration, meta);
            if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _videoTrack)) {
                while (__privateGet(this, _videoSampleQueue).length > 0 && __privateGet(this, _videoSampleQueue)[0].decodeTimestamp <= audioSample.decodeTimestamp) {
                    var videoSample = __privateGet(this, _videoSampleQueue).shift();
                    __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
                }
                if (audioSample.decodeTimestamp <= __privateGet(this, _videoTrack).lastDecodeTimestamp) {
                    __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
                }
                else {
                    __privateGet(this, _audioSampleQueue).push(audioSample);
                }
            }
            else {
                __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
            }
        };
        /** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
        class_5.prototype.finalize = function () {
            var e_8, _a, e_9, _b, e_10, _c, e_11, _d, e_12, _e, e_13, _f;
            if (__privateGet(this, _finalized)) {
                throw new Error("Cannot finalize a muxer more than once.");
            }
            if (__privateGet(this, _options).fastStart === "fragmented") {
                try {
                    for (var _g = __values(__privateGet(this, _videoSampleQueue)), _h = _g.next(); !_h.done; _h = _g.next()) {
                        var videoSample = _h.value;
                        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
                    }
                }
                catch (e_8_1) { e_8 = { error: e_8_1 }; }
                finally {
                    try {
                        if (_h && !_h.done && (_a = _g.return)) _a.call(_g);
                    }
                    finally { if (e_8) throw e_8.error; }
                }
                try {
                    for (var _j = __values(__privateGet(this, _audioSampleQueue)), _k = _j.next(); !_k.done; _k = _j.next()) {
                        var audioSample = _k.value;
                        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
                    }
                }
                catch (e_9_1) { e_9 = { error: e_9_1 }; }
                finally {
                    try {
                        if (_k && !_k.done && (_b = _j.return)) _b.call(_j);
                    }
                    finally { if (e_9) throw e_9.error; }
                }
                __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this, false);
            }
            else {
                if (__privateGet(this, _videoTrack))
                    __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _videoTrack));
                if (__privateGet(this, _audioTrack))
                    __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _audioTrack));
            }
            var tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(Boolean);
            if (__privateGet(this, _options).fastStart === "in-memory") {
                var mdatSize = void 0;
                for (var i = 0; i < 2; i++) {
                    var movieBox2 = moov(tracks, __privateGet(this, _creationTime));
                    var movieBoxSize = __privateGet(this, _writer).measureBox(movieBox2);
                    mdatSize = __privateGet(this, _writer).measureBox(__privateGet(this, _mdat));
                    var currentChunkPos = __privateGet(this, _writer).pos + movieBoxSize + mdatSize;
                    try {
                        for (var _l = (e_10 = void 0, __values(__privateGet(this, _finalizedChunks))), _m = _l.next(); !_m.done; _m = _l.next()) {
                            var chunk = _m.value;
                            chunk.offset = currentChunkPos;
                            try {
                                for (var _o = (e_11 = void 0, __values(chunk.samples)), _p = _o.next(); !_p.done; _p = _o.next()) {
                                    var data = _p.value.data;
                                    currentChunkPos += data.byteLength;
                                    mdatSize += data.byteLength;
                                }
                            }
                            catch (e_11_1) { e_11 = { error: e_11_1 }; }
                            finally {
                                try {
                                    if (_p && !_p.done && (_d = _o.return)) _d.call(_o);
                                }
                                finally { if (e_11) throw e_11.error; }
                            }
                        }
                    }
                    catch (e_10_1) { e_10 = { error: e_10_1 }; }
                    finally {
                        try {
                            if (_m && !_m.done && (_c = _l.return)) _c.call(_l);
                        }
                        finally { if (e_10) throw e_10.error; }
                    }
                    if (currentChunkPos < Math.pow(2, 32))
                        break;
                    if (mdatSize >= Math.pow(2, 32))
                        __privateGet(this, _mdat).largeSize = true;
                }
                var movieBox = moov(tracks, __privateGet(this, _creationTime));
                __privateGet(this, _writer).writeBox(movieBox);
                __privateGet(this, _mdat).size = mdatSize;
                __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
                try {
                    for (var _q = __values(__privateGet(this, _finalizedChunks)), _r = _q.next(); !_r.done; _r = _q.next()) {
                        var chunk = _r.value;
                        try {
                            for (var _s = (e_13 = void 0, __values(chunk.samples)), _t = _s.next(); !_t.done; _t = _s.next()) {
                                var sample = _t.value;
                                __privateGet(this, _writer).write(sample.data);
                                sample.data = null;
                            }
                        }
                        catch (e_13_1) { e_13 = { error: e_13_1 }; }
                        finally {
                            try {
                                if (_t && !_t.done && (_f = _s.return)) _f.call(_s);
                            }
                            finally { if (e_13) throw e_13.error; }
                        }
                    }
                }
                catch (e_12_1) { e_12 = { error: e_12_1 }; }
                finally {
                    try {
                        if (_r && !_r.done && (_e = _q.return)) _e.call(_q);
                    }
                    finally { if (e_12) throw e_12.error; }
                }
            }
            else if (__privateGet(this, _options).fastStart === "fragmented") {
                var startPos = __privateGet(this, _writer).pos;
                var mfraBox = mfra(tracks);
                __privateGet(this, _writer).writeBox(mfraBox);
                var mfraBoxSize = __privateGet(this, _writer).pos - startPos;
                __privateGet(this, _writer).seek(__privateGet(this, _writer).pos - 4);
                __privateGet(this, _writer).writeU32(mfraBoxSize);
            }
            else {
                var mdatPos = __privateGet(this, _writer).offsets.get(__privateGet(this, _mdat));
                var mdatSize = __privateGet(this, _writer).pos - mdatPos;
                __privateGet(this, _mdat).size = mdatSize;
                __privateGet(this, _mdat).largeSize = mdatSize >= Math.pow(2, 32);
                __privateGet(this, _writer).patchBox(__privateGet(this, _mdat));
                var movieBox = moov(tracks, __privateGet(this, _creationTime));
                if (typeof __privateGet(this, _options).fastStart === "object") {
                    __privateGet(this, _writer).seek(__privateGet(this, _ftypSize));
                    __privateGet(this, _writer).writeBox(movieBox);
                    var remainingBytes = mdatPos - __privateGet(this, _writer).pos;
                    __privateGet(this, _writer).writeBox(free(remainingBytes));
                }
                else {
                    __privateGet(this, _writer).writeBox(movieBox);
                }
            }
            __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
            __privateGet(this, _writer).finalize();
            __privateSet(this, _finalized, true);
        };
        return class_5;
    }());
    _options = new WeakMap();
    _writer = new WeakMap();
    _ftypSize = new WeakMap();
    _mdat = new WeakMap();
    _videoTrack = new WeakMap();
    _audioTrack = new WeakMap();
    _creationTime = new WeakMap();
    _finalizedChunks = new WeakMap();
    _nextFragmentNumber = new WeakMap();
    _videoSampleQueue = new WeakMap();
    _audioSampleQueue = new WeakMap();
    _finalized = new WeakMap();
    _validateOptions = new WeakSet();
    validateOptions_fn = function (options) {
        if (typeof options !== "object") {
            throw new TypeError("The muxer requires an options object to be passed to its constructor.");
        }
        if (!(options.target instanceof Target)) {
            throw new TypeError("The target must be provided and an instance of Target.");
        }
        if (options.video) {
            if (!SUPPORTED_VIDEO_CODECS.includes(options.video.codec)) {
                throw new TypeError("Unsupported video codec: ".concat(options.video.codec));
            }
            if (!Number.isInteger(options.video.width) || options.video.width <= 0) {
                throw new TypeError("Invalid video width: ".concat(options.video.width, ". Must be a positive integer."));
            }
            if (!Number.isInteger(options.video.height) || options.video.height <= 0) {
                throw new TypeError("Invalid video height: ".concat(options.video.height, ". Must be a positive integer."));
            }
            var videoRotation = options.video.rotation;
            if (typeof videoRotation === "number" && ![0, 90, 180, 270].includes(videoRotation)) {
                throw new TypeError("Invalid video rotation: ".concat(videoRotation, ". Has to be 0, 90, 180 or 270."));
            }
            else if (Array.isArray(videoRotation) && (videoRotation.length !== 9 || videoRotation.some(function (value) { return typeof value !== "number"; }))) {
                throw new TypeError("Invalid video transformation matrix: ".concat(videoRotation.join()));
            }
            if (options.video.frameRate !== void 0 && (!Number.isInteger(options.video.frameRate) || options.video.frameRate <= 0)) {
                throw new TypeError("Invalid video frame rate: ".concat(options.video.frameRate, ". Must be a positive integer."));
            }
        }
        if (options.audio) {
            if (!SUPPORTED_AUDIO_CODECS.includes(options.audio.codec)) {
                throw new TypeError("Unsupported audio codec: ".concat(options.audio.codec));
            }
            if (!Number.isInteger(options.audio.numberOfChannels) || options.audio.numberOfChannels <= 0) {
                throw new TypeError("Invalid number of audio channels: ".concat(options.audio.numberOfChannels, ". Must be a positive integer."));
            }
            if (!Number.isInteger(options.audio.sampleRate) || options.audio.sampleRate <= 0) {
                throw new TypeError("Invalid audio sample rate: ".concat(options.audio.sampleRate, ". Must be a positive integer."));
            }
        }
        if (options.firstTimestampBehavior && !FIRST_TIMESTAMP_BEHAVIORS.includes(options.firstTimestampBehavior)) {
            throw new TypeError("Invalid first timestamp behavior: ".concat(options.firstTimestampBehavior));
        }
        if (typeof options.fastStart === "object") {
            if (options.video) {
                if (options.fastStart.expectedVideoChunks === void 0) {
                    throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");
                }
                else if (!Number.isInteger(options.fastStart.expectedVideoChunks) || options.fastStart.expectedVideoChunks < 0) {
                    throw new TypeError("'expectedVideoChunks' must be a non-negative integer.");
                }
            }
            if (options.audio) {
                if (options.fastStart.expectedAudioChunks === void 0) {
                    throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");
                }
                else if (!Number.isInteger(options.fastStart.expectedAudioChunks) || options.fastStart.expectedAudioChunks < 0) {
                    throw new TypeError("'expectedAudioChunks' must be a non-negative integer.");
                }
            }
        }
        else if (![false, "in-memory", "fragmented"].includes(options.fastStart)) {
            throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");
        }
        if (options.minFragmentDuration !== void 0 && (!Number.isFinite(options.minFragmentDuration) || options.minFragmentDuration < 0)) {
            throw new TypeError("'minFragmentDuration' must be a non-negative number.");
        }
    };
    _writeHeader = new WeakSet();
    writeHeader_fn = function () {
        var _a;
        __privateGet(this, _writer).writeBox(ftyp({
            holdsAvc: ((_a = __privateGet(this, _options).video) === null || _a === void 0 ? void 0 : _a.codec) === "avc",
            fragmented: __privateGet(this, _options).fastStart === "fragmented"
        }));
        __privateSet(this, _ftypSize, __privateGet(this, _writer).pos);
        if (__privateGet(this, _options).fastStart === "in-memory") {
            __privateSet(this, _mdat, mdat(false));
        }
        else if (__privateGet(this, _options).fastStart === "fragmented") {
        }
        else {
            if (typeof __privateGet(this, _options).fastStart === "object") {
                var moovSizeUpperBound = __privateMethod(this, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn).call(this);
                __privateGet(this, _writer).seek(__privateGet(this, _writer).pos + moovSizeUpperBound);
            }
            __privateSet(this, _mdat, mdat(true));
            __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
        }
        __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
    };
    _computeMoovSizeUpperBound = new WeakSet();
    computeMoovSizeUpperBound_fn = function () {
        var e_14, _a;
        if (typeof __privateGet(this, _options).fastStart !== "object")
            return;
        var upperBound = 0;
        var sampleCounts = [
            __privateGet(this, _options).fastStart.expectedVideoChunks,
            __privateGet(this, _options).fastStart.expectedAudioChunks
        ];
        try {
            for (var sampleCounts_1 = __values(sampleCounts), sampleCounts_1_1 = sampleCounts_1.next(); !sampleCounts_1_1.done; sampleCounts_1_1 = sampleCounts_1.next()) {
                var n = sampleCounts_1_1.value;
                if (!n)
                    continue;
                upperBound += (4 + 4) * Math.ceil(2 / 3 * n);
                upperBound += 4 * n;
                upperBound += (4 + 4 + 4) * Math.ceil(2 / 3 * n);
                upperBound += 4 * n;
                upperBound += 8 * n;
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (sampleCounts_1_1 && !sampleCounts_1_1.done && (_a = sampleCounts_1.return)) _a.call(sampleCounts_1);
            }
            finally { if (e_14) throw e_14.error; }
        }
        upperBound += 4096;
        return upperBound;
    };
    _prepareTracks = new WeakSet();
    prepareTracks_fn = function () {
        var _a, _b;
        if (__privateGet(this, _options).video) {
            __privateSet(this, _videoTrack, {
                id: 1,
                info: {
                    type: "video",
                    codec: __privateGet(this, _options).video.codec,
                    width: __privateGet(this, _options).video.width,
                    height: __privateGet(this, _options).video.height,
                    rotation: (_a = __privateGet(this, _options).video.rotation) !== null && _a !== void 0 ? _a : 0,
                    decoderConfig: null
                },
                // The fallback contains many common frame rates as factors
                timescale: (_b = __privateGet(this, _options).video.frameRate) !== null && _b !== void 0 ? _b : 57600,
                samples: [],
                finalizedChunks: [],
                currentChunk: null,
                firstDecodeTimestamp: void 0,
                lastDecodeTimestamp: -1,
                timeToSampleTable: [],
                compositionTimeOffsetTable: [],
                lastTimescaleUnits: null,
                lastSample: null,
                compactlyCodedChunkTable: []
            });
        }
        if (__privateGet(this, _options).audio) {
            __privateSet(this, _audioTrack, {
                id: __privateGet(this, _options).video ? 2 : 1,
                info: {
                    type: "audio",
                    codec: __privateGet(this, _options).audio.codec,
                    numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
                    sampleRate: __privateGet(this, _options).audio.sampleRate,
                    decoderConfig: null
                },
                timescale: __privateGet(this, _options).audio.sampleRate,
                samples: [],
                finalizedChunks: [],
                currentChunk: null,
                firstDecodeTimestamp: void 0,
                lastDecodeTimestamp: -1,
                timeToSampleTable: [],
                compositionTimeOffsetTable: [],
                lastTimescaleUnits: null,
                lastSample: null,
                compactlyCodedChunkTable: []
            });
            if (__privateGet(this, _options).audio.codec === "aac") {
                var guessedCodecPrivate = __privateMethod(this, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn).call(this, 2, 
                // Object type for AAC-LC, since it's the most common
                __privateGet(this, _options).audio.sampleRate, __privateGet(this, _options).audio.numberOfChannels);
                __privateGet(this, _audioTrack).info.decoderConfig = {
                    codec: __privateGet(this, _options).audio.codec,
                    description: guessedCodecPrivate,
                    numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
                    sampleRate: __privateGet(this, _options).audio.sampleRate
                };
            }
        }
    };
    _generateMpeg4AudioSpecificConfig = new WeakSet();
    generateMpeg4AudioSpecificConfig_fn = function (objectType, sampleRate, numberOfChannels) {
        var frequencyIndices = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
        var frequencyIndex = frequencyIndices.indexOf(sampleRate);
        var channelConfig = numberOfChannels;
        var configBits = "";
        configBits += objectType.toString(2).padStart(5, "0");
        configBits += frequencyIndex.toString(2).padStart(4, "0");
        if (frequencyIndex === 15)
            configBits += sampleRate.toString(2).padStart(24, "0");
        configBits += channelConfig.toString(2).padStart(4, "0");
        var paddingLength = Math.ceil(configBits.length / 8) * 8;
        configBits = configBits.padEnd(paddingLength, "0");
        var configBytes = new Uint8Array(configBits.length / 8);
        for (var i = 0; i < configBits.length; i += 8) {
            configBytes[i / 8] = parseInt(configBits.slice(i, i + 8), 2);
        }
        return configBytes;
    };
    _createSampleForTrack = new WeakSet();
    createSampleForTrack_fn = function (track, data, type, timestamp, duration, meta, compositionTimeOffset) {
        var presentationTimestampInSeconds = timestamp / 1e6;
        var decodeTimestampInSeconds = (timestamp - (compositionTimeOffset !== null && compositionTimeOffset !== void 0 ? compositionTimeOffset : 0)) / 1e6;
        var durationInSeconds = duration / 1e6;
        var adjusted = __privateMethod(this, _validateTimestamp, validateTimestamp_fn).call(this, presentationTimestampInSeconds, decodeTimestampInSeconds, track);
        presentationTimestampInSeconds = adjusted.presentationTimestamp;
        decodeTimestampInSeconds = adjusted.decodeTimestamp;
        if (meta === null || meta === void 0 ? void 0 : meta.decoderConfig) {
            if (track.info.decoderConfig === null) {
                track.info.decoderConfig = meta.decoderConfig;
            }
            else {
                Object.assign(track.info.decoderConfig, meta.decoderConfig);
            }
        }
        var sample = {
            presentationTimestamp: presentationTimestampInSeconds,
            decodeTimestamp: decodeTimestampInSeconds,
            duration: durationInSeconds,
            data: data,
            size: data.byteLength,
            type: type,
            // Will be refined once the next sample comes in
            timescaleUnitsToNextSample: intoTimescale(durationInSeconds, track.timescale)
        };
        return sample;
    };
    _addSampleToTrack = new WeakSet();
    addSampleToTrack_fn = function (track, sample) {
        var _a, _b;
        if (__privateGet(this, _options).fastStart !== "fragmented") {
            track.samples.push(sample);
        }
        var sampleCompositionTimeOffset = intoTimescale(sample.presentationTimestamp - sample.decodeTimestamp, track.timescale);
        if (track.lastTimescaleUnits !== null) {
            var timescaleUnits = intoTimescale(sample.decodeTimestamp, track.timescale, false);
            var delta = Math.round(timescaleUnits - track.lastTimescaleUnits);
            track.lastTimescaleUnits += delta;
            track.lastSample.timescaleUnitsToNextSample = delta;
            if (__privateGet(this, _options).fastStart !== "fragmented") {
                var lastTableEntry = last(track.timeToSampleTable);
                if (lastTableEntry.sampleCount === 1) {
                    lastTableEntry.sampleDelta = delta;
                    lastTableEntry.sampleCount++;
                }
                else if (lastTableEntry.sampleDelta === delta) {
                    lastTableEntry.sampleCount++;
                }
                else {
                    lastTableEntry.sampleCount--;
                    track.timeToSampleTable.push({
                        sampleCount: 2,
                        sampleDelta: delta
                    });
                }
                var lastCompositionTimeOffsetTableEntry = last(track.compositionTimeOffsetTable);
                if (lastCompositionTimeOffsetTableEntry.sampleCompositionTimeOffset === sampleCompositionTimeOffset) {
                    lastCompositionTimeOffsetTableEntry.sampleCount++;
                }
                else {
                    track.compositionTimeOffsetTable.push({
                        sampleCount: 1,
                        sampleCompositionTimeOffset: sampleCompositionTimeOffset
                    });
                }
            }
        }
        else {
            track.lastTimescaleUnits = 0;
            if (__privateGet(this, _options).fastStart !== "fragmented") {
                track.timeToSampleTable.push({
                    sampleCount: 1,
                    sampleDelta: intoTimescale(sample.duration, track.timescale)
                });
                track.compositionTimeOffsetTable.push({
                    sampleCount: 1,
                    sampleCompositionTimeOffset: sampleCompositionTimeOffset
                });
            }
        }
        track.lastSample = sample;
        var beginNewChunk = false;
        if (!track.currentChunk) {
            beginNewChunk = true;
        }
        else {
            var currentChunkDuration = sample.presentationTimestamp - track.currentChunk.startTimestamp;
            if (__privateGet(this, _options).fastStart === "fragmented") {
                var mostImportantTrack = (_a = __privateGet(this, _videoTrack)) !== null && _a !== void 0 ? _a : __privateGet(this, _audioTrack);
                var chunkDuration = (_b = __privateGet(this, _options).minFragmentDuration) !== null && _b !== void 0 ? _b : 1;
                if (track === mostImportantTrack && sample.type === "key" && currentChunkDuration >= chunkDuration) {
                    beginNewChunk = true;
                    __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this);
                }
            }
            else {
                beginNewChunk = currentChunkDuration >= 0.5;
            }
        }
        if (beginNewChunk) {
            if (track.currentChunk) {
                __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, track);
            }
            track.currentChunk = {
                startTimestamp: sample.presentationTimestamp,
                samples: []
            };
        }
        track.currentChunk.samples.push(sample);
    };
    _validateTimestamp = new WeakSet();
    validateTimestamp_fn = function (presentationTimestamp, decodeTimestamp, track) {
        var _a, _b, _c, _d;
        var strictTimestampBehavior = __privateGet(this, _options).firstTimestampBehavior === "strict";
        var noLastDecodeTimestamp = track.lastDecodeTimestamp === -1;
        var timestampNonZero = decodeTimestamp !== 0;
        if (strictTimestampBehavior && noLastDecodeTimestamp && timestampNonZero) {
            throw new Error("The first chunk for your media track must have a timestamp of 0 (received DTS=".concat(decodeTimestamp, ").Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.\n\nIf you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.\n"));
        }
        else if (__privateGet(this, _options).firstTimestampBehavior === "offset" || __privateGet(this, _options).firstTimestampBehavior === "cross-track-offset") {
            if (track.firstDecodeTimestamp === void 0) {
                track.firstDecodeTimestamp = decodeTimestamp;
            }
            var baseDecodeTimestamp = void 0;
            if (__privateGet(this, _options).firstTimestampBehavior === "offset") {
                baseDecodeTimestamp = track.firstDecodeTimestamp;
            }
            else {
                baseDecodeTimestamp = Math.min((_b = (_a = __privateGet(this, _videoTrack)) === null || _a === void 0 ? void 0 : _a.firstDecodeTimestamp) !== null && _b !== void 0 ? _b : Infinity, (_d = (_c = __privateGet(this, _audioTrack)) === null || _c === void 0 ? void 0 : _c.firstDecodeTimestamp) !== null && _d !== void 0 ? _d : Infinity);
            }
            decodeTimestamp -= baseDecodeTimestamp;
            presentationTimestamp -= baseDecodeTimestamp;
        }
        if (decodeTimestamp < track.lastDecodeTimestamp) {
            throw new Error("Timestamps must be monotonically increasing (DTS went from ".concat(track.lastDecodeTimestamp * 1e6, " to ").concat(decodeTimestamp * 1e6, ")."));
        }
        track.lastDecodeTimestamp = decodeTimestamp;
        return { presentationTimestamp: presentationTimestamp, decodeTimestamp: decodeTimestamp };
    };
    _finalizeCurrentChunk = new WeakSet();
    finalizeCurrentChunk_fn = function (track) {
        var e_15, _a;
        if (__privateGet(this, _options).fastStart === "fragmented") {
            throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");
        }
        if (!track.currentChunk)
            return;
        track.finalizedChunks.push(track.currentChunk);
        __privateGet(this, _finalizedChunks).push(track.currentChunk);
        if (track.compactlyCodedChunkTable.length === 0 || last(track.compactlyCodedChunkTable).samplesPerChunk !== track.currentChunk.samples.length) {
            track.compactlyCodedChunkTable.push({
                firstChunk: track.finalizedChunks.length,
                // 1-indexed
                samplesPerChunk: track.currentChunk.samples.length
            });
        }
        if (__privateGet(this, _options).fastStart === "in-memory") {
            track.currentChunk.offset = 0;
            return;
        }
        track.currentChunk.offset = __privateGet(this, _writer).pos;
        try {
            for (var _b = __values(track.currentChunk.samples), _c = _b.next(); !_c.done; _c = _b.next()) {
                var sample = _c.value;
                __privateGet(this, _writer).write(sample.data);
                sample.data = null;
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_15) throw e_15.error; }
        }
        __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
    };
    _finalizeFragment = new WeakSet();
    finalizeFragment_fn = function (flushStreamingWriter) {
        var e_16, _a, e_17, _b, e_18, _c, e_19, _d, e_20, _e;
        if (flushStreamingWriter === void 0) { flushStreamingWriter = true; }
        if (__privateGet(this, _options).fastStart !== "fragmented") {
            throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");
        }
        var tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(function (track) { return track && track.currentChunk; });
        if (tracks.length === 0)
            return;
        var fragmentNumber = __privateWrapper(this, _nextFragmentNumber)._++;
        if (fragmentNumber === 1) {
            var movieBox = moov(tracks, __privateGet(this, _creationTime), true);
            __privateGet(this, _writer).writeBox(movieBox);
        }
        var moofOffset = __privateGet(this, _writer).pos;
        var moofBox = moof(fragmentNumber, tracks);
        __privateGet(this, _writer).writeBox(moofBox);
        {
            var mdatBox = mdat(false);
            var totalTrackSampleSize = 0;
            try {
                for (var tracks_1 = __values(tracks), tracks_1_1 = tracks_1.next(); !tracks_1_1.done; tracks_1_1 = tracks_1.next()) {
                    var track = tracks_1_1.value;
                    try {
                        for (var _f = (e_17 = void 0, __values(track.currentChunk.samples)), _g = _f.next(); !_g.done; _g = _f.next()) {
                            var sample = _g.value;
                            totalTrackSampleSize += sample.size;
                        }
                    }
                    catch (e_17_1) { e_17 = { error: e_17_1 }; }
                    finally {
                        try {
                            if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
                        }
                        finally { if (e_17) throw e_17.error; }
                    }
                }
            }
            catch (e_16_1) { e_16 = { error: e_16_1 }; }
            finally {
                try {
                    if (tracks_1_1 && !tracks_1_1.done && (_a = tracks_1.return)) _a.call(tracks_1);
                }
                finally { if (e_16) throw e_16.error; }
            }
            var mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
            if (mdatSize >= Math.pow(2, 32)) {
                mdatBox.largeSize = true;
                mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
            }
            mdatBox.size = mdatSize;
            __privateGet(this, _writer).writeBox(mdatBox);
        }
        try {
            for (var tracks_2 = __values(tracks), tracks_2_1 = tracks_2.next(); !tracks_2_1.done; tracks_2_1 = tracks_2.next()) {
                var track = tracks_2_1.value;
                track.currentChunk.offset = __privateGet(this, _writer).pos;
                track.currentChunk.moofOffset = moofOffset;
                try {
                    for (var _h = (e_19 = void 0, __values(track.currentChunk.samples)), _j = _h.next(); !_j.done; _j = _h.next()) {
                        var sample = _j.value;
                        __privateGet(this, _writer).write(sample.data);
                        sample.data = null;
                    }
                }
                catch (e_19_1) { e_19 = { error: e_19_1 }; }
                finally {
                    try {
                        if (_j && !_j.done && (_d = _h.return)) _d.call(_h);
                    }
                    finally { if (e_19) throw e_19.error; }
                }
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (tracks_2_1 && !tracks_2_1.done && (_c = tracks_2.return)) _c.call(tracks_2);
            }
            finally { if (e_18) throw e_18.error; }
        }
        var endPos = __privateGet(this, _writer).pos;
        __privateGet(this, _writer).seek(__privateGet(this, _writer).offsets.get(moofBox));
        var newMoofBox = moof(fragmentNumber, tracks);
        __privateGet(this, _writer).writeBox(newMoofBox);
        __privateGet(this, _writer).seek(endPos);
        try {
            for (var tracks_3 = __values(tracks), tracks_3_1 = tracks_3.next(); !tracks_3_1.done; tracks_3_1 = tracks_3.next()) {
                var track = tracks_3_1.value;
                track.finalizedChunks.push(track.currentChunk);
                __privateGet(this, _finalizedChunks).push(track.currentChunk);
                track.currentChunk = null;
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (tracks_3_1 && !tracks_3_1.done && (_e = tracks_3.return)) _e.call(tracks_3);
            }
            finally { if (e_20) throw e_20.error; }
        }
        if (flushStreamingWriter) {
            __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
        }
    };
    _maybeFlushStreamingTargetWriter = new WeakSet();
    maybeFlushStreamingTargetWriter_fn = function () {
        if (__privateGet(this, _writer) instanceof StreamTargetWriter) {
            __privateGet(this, _writer).flush();
        }
    };
    _ensureNotFinalized = new WeakSet();
    ensureNotFinalized_fn = function () {
        if (__privateGet(this, _finalized)) {
            throw new Error("Cannot add new video or audio chunks after the file has been finalized.");
        }
    };
    return __toCommonJS(src_exports);
})();
if (typeof module === "object" && typeof module.exports === "object")
    Object.assign(module.exports, Mp4Muxer);
