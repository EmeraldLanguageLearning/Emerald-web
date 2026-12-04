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
(function () {
    'use strict';
    var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return __spreadArray([], __read(document.querySelectorAll(s)), false); };
    var NA = window.Android || null;
    /* ---------- icons ---------- */
    var ICO = {
        chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
        trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
        quote: '<path d="M3 21c3 0 7-1 7-8V5H3v7h4c0 4-2 6-4 6zM14 21c3 0 7-1 7-8V5h-7v7h4c0 4-2 6-4 6z"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>',
        cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
        phone: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-4v12l-6-4"/>',
        masks: '<path d="M2 5c3 1.5 7 1.5 10 0v6a5 5 0 0 1-10 0z"/><path d="M12 9c3 1.5 7 1.5 10 0v6a5 5 0 0 1-10 0"/><path d="M5 9h1M9 9h1M15 13h1M19 13h1"/>',
        bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
        book: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
        rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
        all: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
        mine: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
        star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
        plus: '<path d="M12 5v14M5 12h14"/>', left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>',
        screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
        shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>', pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
        reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
        play: '<path d="M6 4l14 8-14 8z"/>', pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>', vol: '<path d="M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
        mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10a7 7 0 0 1-14 0M12 17v5"/>'
    };
    var ic = function (n) { return '<svg class="i" viewBox="0 0 24 24">' + (ICO[n] || '') + '</svg>'; };
    function paintIcons(root) { (root || document).querySelectorAll('[data-ico]').forEach(function (e) { e.innerHTML = ic(e.dataset.ico); }); }
    /* ---------- i18n ---------- */
    var STR = {
        en: { tabCards: 'Cards', tabGame: 'Just a Minute', tabPhrases: 'Phrases', tabClass: 'Class',
            all: 'All', favs: 'Favourites', myCards: 'My cards', prev: 'Back', next: 'Next card', present: 'Present on screen',
            presentHint: 'Full-screen view for projecting. Swipe or use the arrow keys to change card.', exit: 'Exit',
            countOf: '{i} / {n}', usefulLang: 'Useful language', roleA: 'Student A', roleB: 'Student B', follow: 'Follow-up',
            noCards: 'No cards match these filters.', start: 'Start', pause: 'Pause', resume: 'Resume', reset: 'Reset', timeUp: "Time's up!",
            gameTitle: 'Just a Minute', gameSub: 'Speak for 60 seconds on the topic without hesitation, repetition or deviation.',
            topicLbl: 'Topic', newTopic: 'New topic', ownTopic: 'Your own topic', teamsLbl: 'Teams', resetScores: 'Reset scores', team: 'Team {n}',
            speaking: 'Speaking', setSpeaker: 'Tap to set speaker', hes: 'Hesitation', rep: 'Repetition', dev: 'Deviation',
            challenge: 'Challenge: {c}! Timer paused — award the point, then resume.', survived: '{t} reached the end: +1 point',
            rulesTitle: 'Rules', rules: ['A speaker from one team talks for 60 seconds on the topic.', 'Other teams can challenge for hesitation (long pauses, “erm”), repetition (repeating a key word) or deviation (going off topic).', 'A correct challenge earns 1 point and the challenger continues the topic for the remaining time.', 'Whoever is speaking when the time runs out earns 1 point.'],
            phrasesTitle: 'Phrase bank', phrasesSub: 'Functional language for discussions and meetings. Tap a phrase to hear it.', searchPh: 'Search phrases…',
            classTitle: 'Your class', classSub: 'Add your learners once, then pick the next speaker or make random groups.',
            namePh: 'Learner name', add: 'Add', clearAll: 'Clear list', nextSpeaker: 'Next speaker', pick: 'Pick', restart: 'Start again',
            groupsOf: 'Groups of', makeGroups: 'Make groups', group: 'Group {n}', allPicked: 'Everyone has spoken — starting a new round.',
            needNames: 'Add learner names first.', confirmClear: 'Remove all names?',
            myCardsSub: 'Add your own speaking cards. They are saved on this device.', category: 'Category', level: 'Level',
            promptLbl: 'Task / question', followLbl: 'Follow-up questions (separate with ;)', close: 'Close', addCard: 'Add card', use: 'Use',
            added: 'Card added', del: 'Delete', noTts: 'Audio isn’t available on this device.',
            cat: { warm: 'Warmers', opinion: 'Opinions & debate', explain: 'Explain & describe', meet: 'Meetings', call: 'Calls & video', role: 'Role-plays', problem: 'Problem-solving', story: 'Storytelling', aero: 'Aerospace & tech', mine: 'My cards' },
            ph: { opinion: 'Giving opinions', agree: 'Agreeing', disagree: 'Disagreeing politely', clarify: 'Clarifying', interrupt: 'Interrupting', time: 'Buying time', suggest: 'Making suggestions', sequence: 'Sequencing a process', problems: 'Describing problems', summary: 'Summarising' } },
        fr: { tabCards: 'Cartes', tabGame: 'Just a Minute', tabPhrases: 'Expressions', tabClass: 'Classe',
            all: 'Tous', favs: 'Favoris', myCards: 'Mes cartes', prev: 'Retour', next: 'Carte suivante', present: 'Projeter à l’écran',
            presentHint: 'Vue plein écran pour la projection. Balayez ou utilisez les flèches pour changer de carte.', exit: 'Quitter',
            countOf: '{i} / {n}', usefulLang: 'Langage utile', roleA: 'Apprenant A', roleB: 'Apprenant B', follow: 'Relance',
            noCards: 'Aucune carte ne correspond à ces filtres.', start: 'Démarrer', pause: 'Pause', resume: 'Reprendre', reset: 'Réinitialiser', timeUp: 'Temps écoulé !',
            gameTitle: 'Just a Minute', gameSub: 'Parler 60 secondes sur le sujet sans hésitation, répétition ni digression.',
            topicLbl: 'Sujet', newTopic: 'Nouveau sujet', ownTopic: 'Votre propre sujet', teamsLbl: 'Équipes', resetScores: 'Remettre à zéro', team: 'Équipe {n}',
            speaking: 'Au micro', setSpeaker: 'Touchez pour donner la parole', hes: 'Hésitation', rep: 'Répétition', dev: 'Digression',
            challenge: 'Contestation : {c} ! Minuteur en pause — attribuez le point puis reprenez.', survived: '{t} a tenu jusqu’au bout : +1 point',
            rulesTitle: 'Règles', rules: ['Un orateur d’une équipe parle 60 secondes sur le sujet.', 'Les autres équipes peuvent contester pour hésitation (longues pauses, « euh »), répétition (répéter un mot clé) ou digression (sortir du sujet).', 'Une contestation justifiée rapporte 1 point et l’équipe qui conteste reprend le sujet pour le temps restant.', 'Celui qui parle quand le temps est écoulé gagne 1 point.'],
            phrasesTitle: 'Banque d’expressions', phrasesSub: 'Langage fonctionnel pour les discussions et les réunions. Touchez une expression pour l’écouter.', searchPh: 'Rechercher une expression…',
            classTitle: 'Votre groupe', classSub: 'Ajoutez vos apprenants une fois, puis tirez le prochain orateur ou formez des groupes au hasard.',
            namePh: 'Nom de l’apprenant', add: 'Ajouter', clearAll: 'Vider la liste', nextSpeaker: 'Prochain orateur', pick: 'Tirer au sort', restart: 'Recommencer',
            groupsOf: 'Groupes de', makeGroups: 'Former les groupes', group: 'Groupe {n}', allPicked: 'Tout le monde est passé — nouveau tour.',
            needNames: 'Ajoutez d’abord les noms des apprenants.', confirmClear: 'Supprimer tous les noms ?',
            myCardsSub: 'Ajoutez vos propres cartes. Elles sont enregistrées sur cet appareil.', category: 'Catégorie', level: 'Niveau',
            promptLbl: 'Consigne / question', followLbl: 'Questions de relance (séparées par ;)', close: 'Fermer', addCard: 'Ajouter la carte', use: 'Utiliser',
            added: 'Carte ajoutée', del: 'Supprimer', noTts: 'L’audio n’est pas disponible sur cet appareil.',
            cat: { warm: 'Mise en route', opinion: 'Opinions et débat', explain: 'Expliquer et décrire', meet: 'Réunions', call: 'Appels et visio', role: 'Jeux de rôle', problem: 'Résolution de problèmes', story: 'Raconter', aero: 'Aérospatial et tech', mine: 'Mes cartes' },
            ph: { opinion: 'Donner son avis', agree: 'Être d’accord', disagree: 'Exprimer poliment son désaccord', clarify: 'Faire préciser', interrupt: 'Interrompre', time: 'Gagner du temps', suggest: 'Faire des suggestions', sequence: 'Décrire les étapes', problems: 'Décrire un problème', summary: 'Résumer' } }
    };
    var store = { get: function (k, d) { try {
            var v = localStorage.getItem('td-' + k);
            return v == null ? d : JSON.parse(v);
        }
        catch (e) {
            return d;
        } }, set: function (k, v) { try {
            localStorage.setItem('td-' + k, JSON.stringify(v));
        }
        catch (e) { } } };
    var lang = 'en';
    try {
        lang = localStorage.getItem('ell-lang') === 'fr' ? 'fr' : 'en';
    }
    catch (e) { }
    function T(k, v) { var s = (STR[lang][k] !== undefined ? STR[lang][k] : STR.en[k]); if (typeof s === 'string' && v)
        s = s.replace(/\{(\w+)\}/g, function (m, x) { return v[x] !== undefined ? v[x] : m; }); return s; }
    var catName = function (id) { return STR[lang].cat[id] || id; };
    function applyStatic() {
        document.documentElement.lang = lang;
        $$('[data-i18n]').forEach(function (e) { return e.textContent = T(e.dataset.i18n); });
        $$('[data-i18n-ph]').forEach(function (e) { return e.placeholder = T(e.dataset.i18nPh); });
        $$('[data-i18n-aria]').forEach(function (e) { return e.setAttribute('aria-label', T(e.dataset.i18nAria)); });
        $$('.lang button').forEach(function (b) { return b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    }
    function setLang(l) { lang = l; try {
        localStorage.setItem('ell-lang', l);
    }
    catch (e) { } applyStatic(); renderAll(); }
    $$('.lang button').forEach(function (b) { return b.onclick = function () { return setLang(b.dataset.lang); }; });
    var toastT;
    function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { return t.classList.remove('on'); }, 2600); }
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); };
    function shuffle(a) {
        var _a;
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.random() * (i + 1) | 0;
            _a = __read([a[j], a[i]], 2), a[i] = _a[0], a[j] = _a[1];
        }
        return a;
    }
    /* ---------- audio ---------- */
    var actx;
    function beep(times) { try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        for (var i = 0; i < times; i++) {
            var o = actx.createOscillator(), g = actx.createGain();
            o.frequency.value = 880;
            o.connect(g);
            g.connect(actx.destination);
            var t0 = actx.currentTime + i * .28;
            g.gain.setValueAtTime(.0001, t0);
            g.gain.exponentialRampToValueAtTime(.35, t0 + .02);
            g.gain.exponentialRampToValueAtTime(.0001, t0 + .22);
            o.start(t0);
            o.stop(t0 + .24);
        }
    }
    catch (e) { } }
    function speak(text, btn) {
        var clean = text.replace(/…/g, '').replace(/\.\.\./g, '');
        $$('.playing').forEach(function (b) { return b.classList.remove('playing'); });
        if (btn) {
            btn.classList.add('playing');
            setTimeout(function () { return btn.classList.remove('playing'); }, 1800);
        }
        if (NA && NA.speak) {
            if (NA.canSpeak && !NA.canSpeak()) {
                toast(T('noTts'));
                return;
            }
            NA.speak(clean, 0.9);
            return;
        }
        if ('speechSynthesis' in window) {
            var u = new SpeechSynthesisUtterance(clean);
            u.lang = 'en-GB';
            u.rate = .9;
            var v = speechSynthesis.getVoices().find(function (v) { return /en[-_]GB/i.test(v.lang); }) || speechSynthesis.getVoices().find(function (v) { return /^en/i.test(v.lang); });
            if (v)
                u.voice = v;
            speechSynthesis.cancel();
            speechSynthesis.speak(u);
        }
        else
            toast(T('noTts'));
    }
    /* ---------- timer ---------- */
    var running = new Set();
    function screenOn() { NA && NA.keepScreenOn && NA.keepScreenOn(running.size > 0); }
    function makeTimer(el, presets, def, onEnd) {
        var st = { total: def, left: def, run: false, id: null };
        var C = 2 * Math.PI * 72;
        function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
        function render() {
            el.innerHTML = '<div class="seg">' + presets.map(function (p) { return '<button data-s="' + p + '" aria-pressed="' + (p === st.total) + '">' + (p < 60 ? p + 's' : (p / 60) + ' min') + '</button>'; }).join('') + '</div>' +
                '<div class="ring"><svg viewBox="0 0 160 160"><circle class="trk" cx="80" cy="80" r="72"/><circle class="prog" cx="80" cy="80" r="72" stroke-dasharray="' + C + '"/></svg><div class="t"></div></div>' +
                '<div class="row"><button class="btn tgo"></button><button class="btn ghost icon trs" aria-label="' + T('reset') + '">' + ic('reset') + '</button></div>';
            el.querySelectorAll('.seg button').forEach(function (b) { return b.onclick = function () { stop(); st.total = st.left = +b.dataset.s; render(); }; });
            el.querySelector('.tgo').onclick = function () { return st.run ? stop() : go(); };
            el.querySelector('.trs').onclick = reset;
            draw();
        }
        function draw() {
            var ring = el.querySelector('.ring');
            if (!ring)
                return;
            ring.querySelector('.prog').style.strokeDashoffset = C * (1 - st.left / st.total);
            ring.querySelector('.t').textContent = fmt(st.left);
            ring.classList.toggle('low', st.left <= 10 && st.left > 0);
            el.querySelector('.tgo').innerHTML = st.run ? ic('pause') + ' ' + T('pause') : ic('play') + ' ' + (st.left < st.total && st.left > 0 ? T('resume') : T('start'));
        }
        function go() {
            if (st.left <= 0)
                st.left = st.total;
            st.run = true;
            running.add(st);
            screenOn();
            var last = performance.now();
            st.id = setInterval(function () {
                var n = performance.now();
                st.left -= (n - last) / 1000;
                last = n;
                if (st.left <= 0) {
                    st.left = 0;
                    stop();
                    beep(3);
                    NA && NA.vibrate && NA.vibrate(600);
                    toast(T('timeUp'));
                    onEnd && onEnd();
                }
                draw();
            }, 200);
            draw();
        }
        function stop() { st.run = false; clearInterval(st.id); running.delete(st); screenOn(); draw(); }
        function reset() { stop(); st.left = st.total; draw(); }
        render();
        return { render: render, stop: stop, reset: reset, go: go, get running() { return st.run; } };
    }
    /* ---------- tabs ---------- */
    var tab = 'cards';
    function showTab(t) { tab = t; $$('nav.tabs button').forEach(function (b) { return b.setAttribute('aria-selected', b.dataset.tab === t); }); $$('.view').forEach(function (v) { return v.classList.toggle('on', v.id === 'v-' + t); }); window.scrollTo(0, 0); }
    $$('nav.tabs button').forEach(function (b) { return b.onclick = function () { return showTab(b.dataset.tab); }; });
    /* ---------- speaking cards ---------- */
    var mine = store.get('mine', []), favs = new Set(store.get('favs', []));
    var fCat = store.get('fcat', 'all'), fLvl = store.get('flvl', 'all'), fFav = false;
    var order = [], pos = 0;
    var keyOf = function (c) { return c.id || (c.c + '|' + c.p); };
    function allCards() { return CARDS.concat(mine); }
    function pool() { return allCards().filter(function (c) { return (fCat === 'all' || (fCat === 'mine' ? !!c.id : c.c === fCat)) && (fLvl === 'all' || c.l === fLvl) && (!fFav || favs.has(keyOf(c))); }); }
    function rebuild(keep) { var cur = order[pos]; order = shuffle(pool()); pos = 0; if (keep && cur) {
        var i = order.findIndex(function (c) { return keyOf(c) === keyOf(cur); });
        if (i > 0) {
            order.splice(i, 1);
            order.unshift(cur);
        }
    } }
    function renderChips() {
        var cats = [{ id: 'all', icon: 'all' }].concat(CATS, mine.length ? [{ id: 'mine', icon: 'mine' }] : []);
        $('#catChips').innerHTML = cats.map(function (c) { return '<button class="chip" data-c="' + c.id + '" aria-pressed="' + (fCat === c.id) + '">' + ic(c.icon) + (c.id === 'all' ? T('all') : catName(c.id)) + '</button>'; }).join('');
        $$('#catChips .chip').forEach(function (b) { return b.onclick = function () { fCat = b.dataset.c; store.set('fcat', fCat); renderChips(); rebuild(); renderCard(); }; });
    }
    $$('#lvlSeg button').forEach(function (b) { return b.onclick = function () { fLvl = b.dataset.l; store.set('flvl', fLvl); $$('#lvlSeg button').forEach(function (x) { return x.setAttribute('aria-pressed', x === b); }); rebuild(); renderCard(); }; });
    $('#favOnly').onclick = function () { fFav = !fFav; this.setAttribute('aria-pressed', fFav); rebuild(); renderCard(); };
    function renderCard() {
        var el = $('#card');
        if (!order.length) {
            el.innerHTML = '<div class="badge">' + ic('cards') + '</div><p class="empty">' + T('noCards') + '</p>';
            $('#count').textContent = '0';
            $('#prevBtn').disabled = $('#nextBtn').disabled = true;
            return;
        }
        $('#prevBtn').disabled = pos === 0;
        $('#nextBtn').disabled = false;
        var c = order[pos], cat = CATS.find(function (x) { return x.id === c.c; }) || CATS[0], k = keyOf(c);
        var h = '<div class="badge">' + ic(cat.icon) + '</div><div class="meta"><span>' + esc(catName(c.c)) + '</span><span class="lvl">' + c.l + '</span></div>';
        h += '<div class="prompt">' + esc(c.p) + '</div>';
        if (c.a)
            h += '<div class="roles"><div><b>' + T('roleA') + '</b><br>' + esc(c.a) + '</div><div><b>' + T('roleB') + '</b><br>' + esc(c.b) + '</div></div>';
        if (c.f && c.f.length)
            h += '<ul class="fu">' + c.f.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>';
        h += '<div class="ul-title">' + T('usefulLang') + '</div><div class="lang-chips">' + cat.lang.map(function (p) { return '<button>' + esc(p) + '</button>'; }).join('') + '</div>';
        h += '<div class="row" style="margin-top:12px;justify-content:space-between"><button class="star' + (favs.has(k) ? ' on' : '') + '" aria-label="' + T('favs') + '">' + ic('star') + '</button><button class="star" style="color:var(--accent)" aria-label="audio" id="sayPrompt">' + ic('vol') + '</button></div>';
        el.innerHTML = h;
        el.querySelectorAll('.lang-chips button').forEach(function (b) { return b.onclick = function () { return speak(b.textContent, b); }; });
        el.querySelector('.star').onclick = function () { favs.has(k) ? favs.delete(k) : favs.add(k); store.set('favs', __spreadArray([], __read(favs), false)); this.classList.toggle('on'); };
        $('#sayPrompt').onclick = function () { return speak(c.p + (c.f ? ' ' + c.f.join(' ') : '')); };
        $('#count').textContent = T('countOf', { i: pos + 1, n: order.length });
    }
    function nextCard() { if (!order.length)
        return; if (pos < order.length - 1)
        pos++;
    else {
        var last = order[pos];
        order = shuffle(pool());
        if (order.length > 1 && keyOf(order[0]) === keyOf(last))
            order.push(order.shift());
        pos = 0;
    } cardTimer.reset(); renderCard(); }
    function prevCard() { if (pos > 0) {
        pos--;
        cardTimer.reset();
        renderCard();
    } }
    $('#nextBtn').onclick = nextCard;
    $('#prevBtn').onclick = prevCard;
    var cardTimer = makeTimer($('#cardTimer'), [30, 60, 120, 180], 60);
    /* swipe */
    (function () {
        var x0 = null, y0 = 0;
        var el = $('#card');
        el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
        el.addEventListener('touchend', function (e) { if (x0 == null)
            return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5)
            dx < 0 ? nextCard() : prevCard(); x0 = null; });
    })();
    document.addEventListener('keydown', function (e) {
        if (tab !== 'cards' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector('dialog[open]'))
            return;
        if (e.key === 'ArrowRight')
            nextCard();
        else if (e.key === 'ArrowLeft')
            prevCard();
        else if (e.key === ' ') {
            e.preventDefault();
            cardTimer.running ? cardTimer.stop() : cardTimer.go();
        }
        else if (e.key === 'Escape')
            present(false);
    });
    function present(on) {
        document.body.classList.toggle('present', on);
        NA && NA.setImmersive && NA.setImmersive(on);
        if (!NA && on && document.documentElement.requestFullscreen)
            document.documentElement.requestFullscreen().catch(function () { });
        if (!NA && !on && document.fullscreenElement)
            document.exitFullscreen().catch(function () { });
    }
    $('#presentBtn').onclick = function () { return present(true); };
    $('#exitPresent').onclick = function () { return present(false); };
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && document.body.classList.contains('present') && !NA)
        present(false); });
    /* my cards dialog */
    function renderMine() {
        $('#dCat').innerHTML = CATS.map(function (c) { return '<option value="' + c.id + '">' + esc(catName(c.id)) + '</option>'; }).join('');
        $('#mineList').innerHTML = mine.map(function (c) { return '<li><span>' + esc(c.p) + ' <span class="lvl">' + c.l + '</span></span><button class="btn small ghost" data-id="' + c.id + '">' + ic('trash') + '</button></li>'; }).join('');
        $$('#mineList button').forEach(function (b) { return b.onclick = function () { mine = mine.filter(function (c) { return c.id !== b.dataset.id; }); store.set('mine', mine); renderMine(); renderChips(); rebuild(true); renderCard(); }; });
    }
    $('#addCardBtn').onclick = function () { renderMine(); $('#cardDlg').showModal(); };
    $('#dClose').onclick = function () { return $('#cardDlg').close(); };
    $('#dSave').onclick = function () {
        var p = $('#dPrompt').value.trim();
        if (!p)
            return;
        var f = $('#dFollow').value.split(';').map(function (s) { return s.trim(); }).filter(Boolean);
        mine.push({ id: 'm' + Date.now(), c: $('#dCat').value, l: $('#dLvl').value, p: p, f: f });
        store.set('mine', mine);
        $('#dPrompt').value = '';
        $('#dFollow').value = '';
        toast(T('added'));
        renderMine();
        renderChips();
        rebuild(true);
        renderCard();
    };
    /* ---------- Just a Minute ---------- */
    var teams = store.get('teams', [{ n: '', s: 0 }, { n: '', s: 0 }]), speaker = store.get('speaker', 0), jamDeck = [];
    function saveTeams() { store.set('teams', teams); store.set('speaker', speaker); }
    function newTopic(t) { if (!t) {
        if (!jamDeck.length)
            jamDeck = shuffle(JAM);
        t = jamDeck.pop();
    } $('#jamTopic').textContent = t; jamTimer.reset(); }
    function renderTeams() {
        $$('#teamSeg button').forEach(function (b) { return b.setAttribute('aria-pressed', +b.dataset.n === teams.length); });
        $('#teams').innerHTML = teams.map(function (t, i) { return '<div class="team' + (i === speaker ? ' speaking' : '') + '" data-i="' + i + '">' +
            '<input type="text" value="' + esc(t.n) + '" placeholder="' + esc(T('team', { n: i + 1 })) + '">' +
            '<div class="score">' + t.s + '</div>' +
            '<div class="row"><button class="btn small ghost" data-d="-1">−1</button><button class="btn small" data-d="1">+1</button></div>' +
            '<div class="hint">' + (i === speaker ? ic('mic') + ' ' + T('speaking') : T('setSpeaker')) + '</div></div>'; }).join('') +
            '';
        $$('#teams .team').forEach(function (el) {
            var i = +el.dataset.i;
            el.querySelector('input').oninput = function (e) { teams[i].n = e.target.value; saveTeams(); };
            el.querySelectorAll('[data-d]').forEach(function (b) { return b.onclick = function (ev) { ev.stopPropagation(); teams[i].s = Math.max(0, teams[i].s + +b.dataset.d); saveTeams(); renderTeams(); }; });
            el.onclick = function (e) { if (e.target.tagName === 'INPUT' || e.target.closest('button'))
                return; speaker = i; saveTeams(); renderTeams(); };
        });
        // challenge buttons
        var ch = $('#challenges');
        if (!ch) {
            ch = document.createElement('div');
            ch.id = 'challenges';
            ch.className = 'challenges';
            $('#teams').after(ch);
        }
        ch.innerHTML = ['hes', 'rep', 'dev'].map(function (k) { return '<button class="chip" data-k="' + k + '">' + ic('x') + T(k) + '</button>'; }).join('');
        ch.querySelectorAll('button').forEach(function (b) { return b.onclick = function () { jamTimer.stop(); beep(1); toast(T('challenge', { c: T(b.dataset.k) })); }; });
        $('#rulesList').innerHTML = T('rules').map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');
    }
    $$('#teamSeg button').forEach(function (b) { return b.onclick = function () { var n = +b.dataset.n; while (teams.length < n)
        teams.push({ n: '', s: 0 }); teams = teams.slice(0, n); if (speaker >= n)
        speaker = 0; saveTeams(); renderTeams(); }; });
    $('#resetScores').onclick = function () { teams.forEach(function (t) { return t.s = 0; }); saveTeams(); renderTeams(); };
    var jamTimer = makeTimer($('#jamTimer'), [30, 60, 90], 60, function () { var t = teams[speaker]; if (!t)
        return; t.s++; saveTeams(); renderTeams(); toast(T('survived', { t: t.n || T('team', { n: speaker + 1 }) })); });
    $('#jamNew').onclick = function () { return newTopic(); };
    $('#jamOwn').onclick = function () { $('#tIn').value = ''; $('#topicDlg').showModal(); setTimeout(function () { return $('#tIn').focus(); }, 50); };
    $('#tClose').onclick = function () { return $('#topicDlg').close(); };
    $('#tSave').onclick = function () { var v = $('#tIn').value.trim(); if (v)
        newTopic(v); $('#topicDlg').close(); };
    /* ---------- phrases ---------- */
    function renderPhrases() {
        var q = $('#pSearch').value.trim().toLowerCase();
        var html = PHRASES.map(function (s) {
            var items = s.items.filter(function (p) { return !q || p.toLowerCase().includes(q) || T('ph')[s.id].toLowerCase().includes(q); });
            if (!items.length)
                return '';
            return '<div class="pbox"><h3>' + esc(T('ph')[s.id]) + '</h3>' + items.map(function (p) { return '<button>' + ic('vol') + '<span>' + esc(p) + '</span></button>'; }).join('') + '</div>';
        }).join('');
        $('#pgrid').innerHTML = html || '<p class="empty" style="grid-column:1/-1">—</p>';
        $$('#pgrid .pbox button').forEach(function (b) { return b.onclick = function () { return speak(b.textContent, b); }; });
    }
    $('#pSearch').oninput = renderPhrases;
    /* ---------- class ---------- */
    var names = store.get('names', []), used = new Set(store.get('used', [])), gsize = store.get('gsize', 2);
    function saveNames() { store.set('names', names); store.set('used', __spreadArray([], __read(used), false)); }
    function renderNames() {
        $('#names').innerHTML = names.map(function (n, i) { return '<span class="name' + (used.has(n) ? ' used' : '') + '">' + esc(n) + '<button data-i="' + i + '" aria-label="' + T('del') + '">' + ic('x') + '</button></span>'; }).join('');
        $$('#names button').forEach(function (b) { return b.onclick = function () { var n = names[+b.dataset.i]; names.splice(+b.dataset.i, 1); used.delete(n); saveNames(); renderNames(); }; });
        $$('#groupSeg button').forEach(function (b) { return b.setAttribute('aria-pressed', +b.dataset.g === gsize); });
    }
    function addName() { var v = $('#nameIn').value; v.split(/[,;\n]/).map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (n) { if (!names.includes(n))
        names.push(n); }); $('#nameIn').value = ''; saveNames(); renderNames(); $('#nameIn').focus(); }
    $('#nameAdd').onclick = addName;
    $('#nameIn').onkeydown = function (e) { if (e.key === 'Enter')
        addName(); };
    $('#clearNames').onclick = function () { if (names.length && confirm(T('confirmClear'))) {
        names = [];
        used.clear();
        lastGroups = null;
        saveNames();
        renderNames();
        renderGroups();
        $('#picked').textContent = '?';
    } };
    $('#pickBtn').onclick = function () {
        if (!names.length) {
            toast(T('needNames'));
            return;
        }
        var left = names.filter(function (n) { return !used.has(n); });
        if (!left.length) {
            used.clear();
            left = names.slice();
            toast(T('allPicked'));
        }
        var el = $('#picked');
        var k = 0;
        var spin = setInterval(function () { el.textContent = left[Math.random() * left.length | 0]; if (++k > 10) {
            clearInterval(spin);
            var p = left[Math.random() * left.length | 0];
            el.textContent = p;
            used.add(p);
            saveNames();
            renderNames();
        } }, 70);
    };
    $('#pickReset').onclick = function () { used.clear(); saveNames(); renderNames(); $('#picked').textContent = '?'; };
    $$('#groupSeg button').forEach(function (b) { return b.onclick = function () { gsize = +b.dataset.g; store.set('gsize', gsize); renderNames(); }; });
    $('#groupBtn').onclick = function () {
        if (names.length < 2) {
            toast(T('needNames'));
            return;
        }
        var s = shuffle(names), n = Math.max(1, Math.round(s.length / gsize)), g = Array.from({ length: n }, function () { return []; });
        s.forEach(function (x, i) { return g[i % n].push(x); });
        lastGroups = g;
        renderGroups();
    };
    var lastGroups = null;
    function renderGroups() {
        var g = lastGroups;
        if (!g) {
            $('#groups').innerHTML = '';
            return;
        }
        $('#groups').innerHTML = g.map(function (m, i) { return '<div><b>' + T('group', { n: i + 1 }) + '</b>' + m.map(esc).join('<br>') + '</div>'; }).join('');
    }
    ;
    /* ---------- global ---------- */
    function renderAll() { renderChips(); renderCard(); cardTimer.render(); jamTimer.render(); renderTeams(); renderPhrases(); renderNames(); renderGroups(); if ($('#cardDlg').open)
        renderMine(); }
    window.appBack = function () {
        var d = document.querySelector('dialog[open]');
        if (d) {
            d.close();
            return true;
        }
        if (document.body.classList.contains('present')) {
            present(false);
            return true;
        }
        if (tab !== 'cards') {
            showTab('cards');
            return true;
        }
        return false;
    };
    window.setSystemTheme = function () { };
    if (!CATS.some(function (c) { return c.id === fCat; }) && fCat !== 'all' && !(fCat === 'mine' && mine.length))
        fCat = 'all';
    $$('#lvlSeg button').forEach(function (b) { return b.setAttribute('aria-pressed', b.dataset.l === fLvl); });
    paintIcons();
    applyStatic();
    rebuild();
    renderAll();
    newTopic();
    if ('speechSynthesis' in window)
        speechSynthesis.getVoices();
})();
