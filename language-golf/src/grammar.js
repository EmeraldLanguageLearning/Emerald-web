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
/* Language Golf – answer checking by grammatical FORM, not by a fixed list.
   Every gap has a form code (past, pp, comp…). An answer is:
     'list'   – in the sentence's answer list (or accepted before by the trainer): good shot
     'form'   – the right form of a real word, but not in the list: the trainer decides if it makes sense
     'unsure' – the checker cannot tell (unknown word, no form code): the trainer decides
     'wrong'  – clearly the wrong form, with an explanation (e.g. sended → sent)
   The word list is SCOWL (data/words.js); irregular verbs are listed below. */
(function (global) {
    'use strict';
    var DICT = null;
    var dict = function () { return DICT || (DICT = new Set((global.LG_WORDS || '').split('\n'))); };
    var known = function (w) { return dict().has(w); };
    /* irregular verbs: base past participle (alternatives with /) */
    var IRR = "arise arose arisen|awake awoke awoken|be was/were been|bear bore borne|beat beat beaten|become became become|begin began begun|bend bent bent|bet bet bet|bid bid bid|bind bound bound|bite bit bitten|bleed bled bled|blow blew blown|break broke broken|breed bred bred|bring brought brought|broadcast broadcast broadcast|build built built|burn burnt/burned burnt/burned|burst burst burst|buy bought bought|cast cast cast|catch caught caught|choose chose chosen|cling clung clung|come came come|cost cost cost|creep crept crept|cut cut cut|deal dealt dealt|dig dug dug|do did done|draw drew drawn|dream dreamt/dreamed dreamt/dreamed|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fit fit/fitted fit/fitted|flee fled fled|fling flung flung|fly flew flown|forbid forbade forbidden|forecast forecast forecast|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got got/gotten|give gave given|go went gone|grind ground ground|grow grew grown|hang hung/hanged hung/hanged|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|input input/inputted input/inputted|keep kept kept|kneel knelt knelt|know knew known|lay laid laid|lead led led|lean leant/leaned leant/leaned|leap leapt/leaped leapt/leaped|learn learnt/learned learnt/learned|leave left left|lend lent lent|let let let|lie lay lain|light lit/lighted lit/lighted|lose lost lost|make made made|mean meant meant|meet met met|mislead misled misled|mistake mistook mistaken|misunderstand misunderstood misunderstood|overcome overcame overcome|overtake overtook overtaken|pay paid paid|prove proved proven/proved|put put put|quit quit quit|read read read|rebuild rebuilt rebuilt|redo redid redone|rerun reran rerun|reset reset reset|rethink rethought rethought|rewrite rewrote rewritten|ride rode ridden|ring rang rung|rise rose risen|run ran run|saw sawed sawn/sawed|say said said|see saw seen|seek sought sought|sell sold sold|send sent sent|set set set|sew sewed sewn/sewed|shake shook shaken|shed shed shed|shine shone shone|shoot shot shot|show showed shown/showed|shrink shrank shrunk|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|slide slid slid|smell smelt/smelled smelt/smelled|speak spoke spoken|speed sped/speeded sped/speeded|spell spelt/spelled spelt/spelled|spend spent spent|spill spilt/spilled spilt/spilled|spin spun spun|split split split|spoil spoilt/spoiled spoilt/spoiled|spread spread spread|spring sprang sprung|stand stood stood|steal stole stolen|stick stuck stuck|sting stung stung|stink stank stunk|strike struck struck|string strung strung|strive strove striven|swear swore sworn|sweep swept swept|swim swam swum|swing swung swung|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|undergo underwent undergone|understand understood understood|undertake undertook undertaken|undo undid undone|unwind unwound unwound|upset upset upset|wake woke woken|wear wore worn|weave wove woven|weep wept wept|win won won|wind wound wound|withdraw withdrew withdrawn|withhold withheld withheld|write wrote written|proofread proofread proofread|offset offset offset|outdo outdid outdone|oversee oversaw overseen|override overrode overridden|overrun overran overrun|underpay underpaid underpaid|upload uploaded uploaded|download downloaded downloaded";
    var IRREG = {}, IRR_PAST = {}, IRR_PP = {};
    IRR.split('|').forEach(function (r) {
        var _a = __read(r.trim().split(' '), 3), b = _a[0], p = _a[1], pp = _a[2];
        IRREG[b] = { past: p.split('/'), pp: pp.split('/') };
        p.split('/').forEach(function (x) { return (IRR_PAST[x] = IRR_PAST[x] || []).push(b); });
        pp.split('/').forEach(function (x) { return (IRR_PP[x] = IRR_PP[x] || []).push(b); });
    });
    var V = 'aeiou';
    var isCons = function (c) { return c && !V.includes(c); };
    /* forms of a regular verb (with British doubling of a final l) */
    function regForms(b) {
        var out = { s: [], ed: [], ing: [] };
        if (/(s|x|z|ch|sh|o)$/.test(b))
            out.s.push(b + 'es');
        else if (/[^aeiou]y$/.test(b))
            out.s.push(b.slice(0, -1) + 'ies');
        else
            out.s.push(b + 's');
        var last = b.slice(-1), prev = b.slice(-2, -1), prev2 = b.slice(-3, -2);
        var cvc = b.length >= 3 && isCons(last) && !'wxy'.includes(last) && V.includes(prev) && isCons(prev2);
        if (b.endsWith('e')) {
            out.ed.push(b + 'd');
            out.ing.push(b.endsWith('ee') || b.endsWith('ye') || b.endsWith('oe') ? b + 'ing' : b.endsWith('ie') ? b.slice(0, -2) + 'ying' : b.slice(0, -1) + 'ing');
        }
        else if (/[^aeiou]y$/.test(b)) {
            out.ed.push(b.slice(0, -1) + 'ied');
            out.ing.push(b + 'ing');
        }
        else {
            out.ed.push(b + 'ed');
            out.ing.push(b + 'ing');
            if (cvc) {
                out.ed.push(b + last + 'ed');
                out.ing.push(b + last + 'ing');
            }
            if (last === 'c') {
                out.ed.push(b + 'ked');
                out.ing.push(b + 'king');
            }
        }
        return out;
    }
    function formsOf(b) {
        var r = regForms(b), ir = IRREG[b];
        return { base: [b], s: b === 'be' ? ['is'] : b === 'have' ? ['has'] : r.s, past: ir ? ir.past : r.ed, pp: ir ? ir.pp : r.ed, ing: b === 'be' ? ['being'] : r.ing };
    }
    /* candidate base forms for an inflected word */
    function lemmas(w) {
        var c = new Set();
        if (IRR_PAST[w])
            IRR_PAST[w].forEach(function (b) { return c.add(b); });
        if (IRR_PP[w])
            IRR_PP[w].forEach(function (b) { return c.add(b); });
        var add = function (b) { if (b && b.length > 1)
            c.add(b); };
        if (w.endsWith('ies'))
            add(w.slice(0, -3) + 'y');
        if (w.endsWith('es'))
            add(w.slice(0, -2));
        if (w.endsWith('s'))
            add(w.slice(0, -1));
        if (w.endsWith('ied'))
            add(w.slice(0, -3) + 'y');
        if (w.endsWith('ed')) {
            add(w.slice(0, -2));
            add(w.slice(0, -1));
            if (w.slice(-3, -2) === w.slice(-4, -3))
                add(w.slice(0, -3));
            if (w.endsWith('ked'))
                add(w.slice(0, -3));
        }
        if (w.endsWith('ing')) {
            add(w.slice(0, -3));
            add(w.slice(0, -3) + 'e');
            if (w.slice(-4, -3) === w.slice(-5, -4))
                add(w.slice(0, -4));
            if (w.endsWith('ying'))
                add(w.slice(0, -4) + 'ie');
            if (w.endsWith('king'))
                add(w.slice(0, -4));
        }
        return __spreadArray([], __read(c), false);
    }
    /* every (lemma, form) reading of a single word, using real words only */
    function analyse(w) {
        var res = [];
        lemmas(w).forEach(function (b) {
            if (!known(b) && !IRREG[b])
                return;
            var f = formsOf(b);
            ['s', 'past', 'pp', 'ing'].forEach(function (k) { if (f[k].includes(w))
                res.push({ lemma: b, form: k }); });
        });
        var f0 = formsOf(w);
        var looksBase = IRREG[w] || (known(w) && (!res.length || f0.s.some(known) || f0.ing.some(known) || f0.past.some(known)));
        if (looksBase)
            res.push({ lemma: w, form: 'base' });
        return res;
    }
    /* over-regularised irregulars (sended, goed, writed, runned, buyed) */
    function overReg(w) {
        var e_1, _a;
        try {
            for (var _b = __values(lemmas(w)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var b = _c.value;
                if (IRREG[b] && (regForms(b).ed.includes(w)))
                    return b;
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
    }
    var FORM_NEED = { base: 'base', pres: 'base', '3sg': 's', past: 'past', pp: 'pp', ing: 'ing' };
    var AUX = {
        'to+base': { aux: [['to']], core: 'base' }, 'will+base': { aux: [['will'], ["'ll"]], core: 'base' }, 'would+base': { aux: [['would'], ["'d"]], core: 'base' },
        'is+pp': { aux: [['is'], ['are']], core: 'pp' }, 'was+pp': { aux: [['was'], ['were']], core: 'pp' }, 'are+ing': { aux: [['are'], ["'re"]], core: 'ing' },
        'been+ing': { aux: [['been']], core: 'ing' }
    };
    var PARTICLES = ['away', 'up', 'down', 'out', 'off', 'back', 'on', 'in', 'over', 'through', 'around'];
    var FREQ = ['always', 'usually', 'normally', 'generally', 'often', 'frequently', 'regularly', 'sometimes', 'occasionally', 'rarely', 'seldom', 'hardly ever', 'never', 'constantly', 'typically'];
    var OBLIG = ['must', 'have to', 'has to', 'need to', 'needs to', 'should', 'ought to', 'are required to', 'are obliged to', 'had better', 'are supposed to', 'are expected to'];
    var NEGMOD = ["mustn't", 'must not', "shouldn't", 'should not', 'are not allowed to', "aren't allowed to", 'are not permitted to', "won't", 'will not', "can't", 'cannot', 'can not', 'may not', 'might not', "couldn't", 'could not', "wouldn't", 'would not', "isn't going to", 'is not going to', 'will never', 'does not', "doesn't"];
    var IRR_COMP = { good: 'better', well: 'better', bad: 'worse', badly: 'worse', far: 'further', little: 'less', many: 'more', much: 'more' };
    function comparative(adj) {
        if (IRR_COMP[adj])
            return IRR_COMP[adj];
        if (/[^aeiou]y$/.test(adj) && adj.length <= 6)
            return adj.slice(0, -1) + 'ier';
        if (adj.length <= 5 || /e$/.test(adj) && adj.length <= 6) {
            var r = regForms(adj);
            return adj.endsWith('e') ? adj + 'r' : (r.ed.length > 1 ? adj + adj.slice(-1) + 'er' : adj + 'er');
        }
        return 'more ' + adj;
    }
    function checkVerb(core, need) {
        if (!known(core)) {
            var b = overReg(core);
            if (b)
                return { status: 'wrong', why: 'irregular', vars: { w: core, b: b, f: formsOf(b)[need === 'pp' ? 'pp' : 'past'].join(' / ') } };
            var guess = analyse(core).find(function (r) { return r.form === need; });
            return { status: 'unsure', why: 'spelling', vars: { w: core, f: guess ? '' : '' } };
        }
        var reads = analyse(core);
        var ok = reads.filter(function (r) { return r.form === need; });
        if (ok.length)
            return { status: 'form', lemma: ok[0].lemma };
        if (!known(core)) {
            var b = overReg(core);
            if (b)
                return { status: 'wrong', why: 'irregular', vars: { w: core, b: b, f: formsOf(b)[need === 'pp' ? 'pp' : 'past'].join(' / ') } };
            return { status: 'unsure', why: 'unknown' };
        }
        var r = reads.find(function (x) { return x.form !== need && (IRREG[x.lemma] || formsOf(x.lemma)[need].some(known)); });
        if (r) {
            var want = formsOf(r.lemma)[need];
            return { status: 'wrong', why: 'form', vars: { w: core, b: r.lemma, have: r.form, need: need, f: want.join(' / ') } };
        }
        return { status: 'unsure', why: 'unknown' };
    }
    /* main entry */
    function judge(item, raw, memory) {
        var LG = global.LGContent, ans = LG.norm(raw);
        if (!ans)
            return { status: 'wrong', why: 'empty' };
        if (item.a.some(function (a) { return LG.norm(a) === ans; }))
            return { status: 'list' };
        var mem = memory && memory[item.id];
        if (mem && mem[ans] === true)
            return { status: 'list', remembered: true };
        if (mem && mem[ans] === false)
            return { status: 'wrong', why: 'rejected' };
        var form = item.form;
        if (!form)
            return { status: 'unsure', why: 'noform' };
        var tok = ans.split(' ');
        if (form === 'freq')
            return FREQ.includes(ans) ? { status: 'list' } : known(ans) ? { status: 'unsure', why: 'closed' } : { status: 'unsure', why: 'unknown' };
        if (form === 'oblig')
            return OBLIG.includes(ans) ? { status: 'list' } : { status: 'unsure', why: 'closed' };
        if (form === 'negmod')
            return NEGMOD.includes(ans) ? { status: 'list' } : { status: 'unsure', why: 'closed' };
        if (form === 'adv')
            return tok.length === 1 && known(ans) && /ly$/.test(ans) ? { status: 'form' } : known(ans) ? { status: 'unsure', why: 'closed' } : { status: 'unsure', why: 'unknown' };
        if (form === 'adj')
            return tok.length === 1 && known(ans) ? { status: 'form' } : { status: 'unsure', why: known(tok[tok.length - 1]) ? 'closed' : 'unknown' };
        if (form === 'comp') {
            if (tok.length === 2 && (tok[0] === 'more' || tok[0] === 'less')) {
                var a = tok[1];
                if (/er$/.test(a) && known(a) && a !== 'clever' && a !== 'tender')
                    return { status: 'wrong', why: 'double', vars: { w: ans, f: a } };
                var syl = (a.match(/[aeiouy]+/g) || []).length - (/[^aeiouy]e$/.test(a) ? 1 : 0);
                if (tok[0] === 'more' && known(a) && syl <= 1 && !/ed$/.test(a))
                    return { status: 'wrong', why: 'useEr', vars: { w: ans, f: comparative(a) } };
                return known(a) ? { status: 'form' } : { status: 'unsure', why: 'spelling', vars: { w: a } };
            }
            if (tok.length === 1) {
                var a_1 = tok[0];
                if (Object.values(IRR_COMP).includes(a_1) || a_1 === 'further' || a_1 === 'farther')
                    return { status: 'form' };
                if (/er$/.test(a_1)) {
                    if (known(a_1))
                        return { status: 'form' };
                    var base = Object.keys(IRR_COMP).find(function (k) { return k + 'er' === a_1 || k + 'ier' === a_1; });
                    if (base)
                        return { status: 'wrong', why: 'compIrr', vars: { w: a_1, b: base, f: IRR_COMP[base] } };
                    return { status: 'unsure', why: 'unknown' };
                }
                if (known(a_1))
                    return { status: 'wrong', why: 'needComp', vars: { w: a_1, f: comparative(a_1) } };
            }
            return { status: 'unsure', why: 'unknown' };
        }
        if (form === 'pp|been+ing') {
            if (tok[0] === 'been' && tok.length === 2)
                return checkVerb(tok[1], 'ing');
            if (tok.length === 1)
                return checkVerb(tok[0], 'pp');
            return { status: 'unsure', why: 'unknown' };
        }
        if (AUX[form]) {
            var A = AUX[form];
            var aux = A.aux.find(function (a) { return a.every(function (x, i) { return tok[i] === x; }); });
            if (!aux)
                return { status: 'wrong', why: 'aux', vars: { aux: A.aux.map(function (a) { return a.join(' '); }).filter(function (x) { return !x.startsWith("'"); }).join(' / ') } };
            var rest = tok.slice(aux.length);
            if (rest.length !== 1 && !(rest.length === 2 && PARTICLES.includes(rest[1])))
                return { status: 'unsure', why: 'unknown' };
            return checkVerb(rest[0], A.core);
        }
        if (FORM_NEED[form]) {
            if (tok.length === 1 || (tok.length === 2 && PARTICLES.includes(tok[1])))
                return checkVerb(tok[0], FORM_NEED[form]);
            return { status: 'unsure', why: 'unknown' };
        }
        return { status: 'unsure', why: 'noform' };
    }
    global.LGGrammar = { judge: judge, analyse: analyse, formsOf: formsOf, comparative: comparative, known: known };
})(window);
