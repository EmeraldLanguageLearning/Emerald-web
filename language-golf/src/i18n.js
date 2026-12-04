/* Language Golf – interface strings (EN default, FR switch).
   Learning content (sentences, answers, rules) stays in English.          */
(function (global) {
    'use strict';
    var STR = {
        en: {
            outReset: 'The ball was knocked off the course: it goes back to its last spot.',
            hintLine: 'Expected: {h}, e.g. {ex}',
            h_base: 'a verb in the base form (infinitive without to)', h_pres: 'a verb in the present simple', h_3sg: 'a verb in the present simple with -s',
            h_past: 'a verb in the past simple', h_pp: 'a past participle', h_ing: 'a verb + -ing', 'h_to+base': 'to + a verb', 'h_will+base': 'will + a verb',
            'h_would+base': 'would + a verb', 'h_is+pp': 'is/are + a past participle', 'h_was+pp': 'was/were + a past participle', 'h_are+ing': 'are + a verb in -ing',
            'h_pp|been+ing': 'a past participle, or been + a verb in -ing', h_comp: 'a comparative (-er or more …)', h_freq: 'an adverb of frequency',
            h_oblig: 'a word or phrase of obligation', h_negmod: "a negative modal (won't, can't…)", h_adv: 'an adverb', h_adj: 'an adjective', h_any: 'a word that fits',
            f_base: 'the base form', f_s: 'the -s form', f_past: 'the past simple', f_pp: 'the past participle', f_ing: 'the -ing form',
            w_irregular: '{b} is irregular: {f}, not “{w}”.', w_form: '“{w}” is {have} of {b}. Here you need {need}: {f}.', w_aux: 'This gap needs {aux} + the verb.',
            w_double: '“{w}”: no more with -er. Say {f}.', w_useEr: 'Short adjective: say {f}, not “{w}”.', w_compIrr: 'Irregular comparative: {f}, not “{w}”.',
            w_needComp: 'You need the comparative: {f}.', w_empty: 'No answer.', w_rejected: 'The trainer rejected this answer before.',
            judgeTitle: 'Trainer: is “{w}” correct here?', j_form: 'Right form ({h}). Does it make sense in this sentence?',
            j_spelling: '“{w}” is not in the dictionary: a spelling mistake, or a rare word?', j_unsure: 'The checker cannot tell. Your call.',
            accept: 'Accept', reject: 'Reject', judgeNote: 'Your decision is remembered for this sentence.',
            examples: 'Other answers: {a}', judged: '{n} answers judged by the trainer on this device.', clearJudged: 'Forget them',
            title: 'Language Golf', lead: 'Fill the gap with a correct word. The longer the word, the harder the putt.',
            courses: 'Courses', players: 'Players', ffa: 'Free for all', teams: '2 teams of 2', level: 'Level',
            trainer: 'Trainer settings', answerMode: 'Answer mode', modeType: 'Type the word', modeSpeak: 'Say the sentence',
            sheet: 'Extra sentences (Google Sheet)', sheetHelp: 'Paste the link of a sheet published as CSV (File › Share › Publish to web › CSV).',
            load: 'Load', teeOff: 'Tee off', yourWord: 'Your word', typeHere: 'Type the missing word',
            holdToTalk: 'Hold and say the sentence', listening: 'Listening… release when done', thinking: 'Recognising…',
            cJoker: 'Grammar joker', cJokerD: 'New rule for this shot', cWords: '4 words', cWordsD: 'See four correct answers',
            cAuto: 'Auto power', cAutoD: 'Letter count to reach the cup', putt: 'Putt', menu: 'Menu', skipHole: 'Skip hole', quit: 'Back to setup',
            hole: 'HOLE {n} / {t}', par: 'Par {p}', cup: 'Cup ≈ {n} letters', cupFar: 'Cup ≈ {n}+ letters',
            turn: '{name} to play · stroke {s}', turnTeam: '{team}: {name} putts · stroke {s}',
            left1: '1 LEFT', used: 'USED', teamBlue: 'Team Blue', teamOrange: 'Team Orange', player: 'Player {n}',
            readEmpty: 'Type a word: each letter adds 1.2 m of power.', readSpeak: 'Hold the button and say the whole sentence.',
            readLetters: '{n} letters = {m} m', readShort: '{d} short of the cup', readLong: '{d} past the cup', readOn: 'right on the cup',
            heard: 'Heard: “{t}”', heardNothing: 'Nothing heard. Try again, a bit closer to the microphone.',
            good: 'Correct: {w} ({n} letters)', wobble: 'Correct, but not very clear: the ball wobbles.',
            wrong: 'Not quite. Possible answers: {a}', shank: 'Shanked!',
            hearIt: 'Hear it', jokerUsed: 'New rule: {r}', wordsShow: 'Correct answers: {w}', autoShow: 'Try a {n}-letter answer: {p}',
            cardOnce: 'Each card once per hole.', sunk: '{name} holes out in {n}!', pickedUp: '{name} picks up (max 7).',
            holeDone: 'Hole {n} complete', nextHole: 'Next hole', finish: 'See results', results: 'Final results', playAgain: 'Play again',
            strokes: 'Strokes', total: 'Total', vsPar: 'vs par', hio: 'Hole in one!', eagle: 'Eagle!', birdie: 'Birdie!', parT: 'Par', bogey: 'Bogey', dbl: 'Double bogey',
            speechLoading: 'Loading the offline speech model (about 40 MB, first time only)…', speechReady: 'Speech recognition ready (offline).',
            speechError: 'Speech recognition is not available here. Typing mode is used instead.', speechNeedModel: 'Speech model not found. See the README to add it.',
            sheetLoading: 'Loading…', sheetOk: '{n} sentences loaded from the sheet.', sheetBad: 'Could not read that sheet. Check that it is published as CSV.',
            overview: 'Overview', aimView: 'Aim view',
            howto: '<p><b>How to play</b></p><ul><li>Drag sideways on the course (or use the arrows) to aim. Scroll, pinch or use + / − to zoom: fully zoomed in, the view drops behind the ball, under tunnels and arches.</li><li>Fill the gap with a correct word: each letter adds 1.2 m of power. Long words for long putts, short words for short ones.</li><li>A wrong answer means a shanked shot: a quarter of the power, in a random direction.</li><li>Each card can be used once per hole.</li><li>Speaking mode: hold the button and say the whole sentence. Clear pronunciation keeps the ball straight.</li></ul>'
        },
        fr: {
            outReset: 'La balle est sortie du parcours\u00a0: elle revient à sa dernière position.',
            hintLine: 'Attendu\u00a0: {h}, ex.\u00a0: {ex}',
            h_base: 'un verbe à la base verbale (infinitif sans to)', h_pres: 'un verbe au présent simple', h_3sg: 'un verbe au présent simple avec -s',
            h_past: 'un verbe au prétérit', h_pp: 'un participe passé', h_ing: 'un verbe en -ing', 'h_to+base': 'to + un verbe', 'h_will+base': 'will + un verbe',
            'h_would+base': 'would + un verbe', 'h_is+pp': 'is/are + un participe passé', 'h_was+pp': 'was/were + un participe passé', 'h_are+ing': 'are + un verbe en -ing',
            'h_pp|been+ing': 'un participe passé, ou been + un verbe en -ing', h_comp: 'un comparatif (-er ou more …)', h_freq: 'un adverbe de fréquence',
            h_oblig: 'une expression d’obligation', h_negmod: 'un modal négatif (won’t, can’t…)', h_adv: 'un adverbe', h_adj: 'un adjectif', h_any: 'un mot qui convient',
            f_base: 'la base verbale', f_s: 'la forme en -s', f_past: 'le prétérit', f_pp: 'le participe passé', f_ing: 'la forme en -ing',
            w_irregular: '{b} est irrégulier\u00a0: {f}, pas «\u00a0{w}\u00a0».', w_form: '«\u00a0{w}\u00a0» est {have} de {b}. Il faut ici {need}\u00a0: {f}.', w_aux: 'Ce trou demande {aux} + le verbe.',
            w_double: '«\u00a0{w}\u00a0»\u00a0: pas de more avec -er. On dit {f}.', w_useEr: 'Adjectif court\u00a0: on dit {f}, pas «\u00a0{w}\u00a0».', w_compIrr: 'Comparatif irrégulier\u00a0: {f}, pas «\u00a0{w}\u00a0».',
            w_needComp: 'Il faut le comparatif\u00a0: {f}.', w_empty: 'Pas de réponse.', w_rejected: 'Le formateur a déjà refusé cette réponse.',
            judgeTitle: 'Formateur\u00a0: «\u00a0{w}\u00a0» convient-il ici\u00a0?', j_form: 'Bonne forme ({h}). Le sens convient-il dans cette phrase\u00a0?',
            j_spelling: '«\u00a0{w}\u00a0» n’est pas dans le dictionnaire\u00a0: faute d’orthographe, ou mot rare\u00a0?', j_unsure: 'Le correcteur ne peut pas trancher. À vous de décider.',
            accept: 'Accepter', reject: 'Refuser', judgeNote: 'Votre décision est mémorisée pour cette phrase.',
            examples: 'Autres réponses\u00a0: {a}', judged: '{n} réponses jugées par le formateur sur cet appareil.', clearJudged: 'Les oublier',
            title: 'Language Golf', lead: 'Complétez le trou avec un mot correct. Plus le mot est long, plus le coup est fort.',
            courses: 'Parcours', players: 'Joueurs', ffa: 'Chacun pour soi', teams: '2 équipes de 2', level: 'Niveau',
            trainer: 'Réglages formateur', answerMode: 'Mode de réponse', modeType: 'Écrire le mot', modeSpeak: 'Dire la phrase',
            sheet: 'Phrases supplémentaires (Google Sheet)', sheetHelp: 'Collez le lien d’une feuille publiée en CSV (Fichier › Partager › Publier sur le Web › CSV).',
            load: 'Charger', teeOff: 'Départ', yourWord: 'Votre mot', typeHere: 'Écrivez le mot manquant',
            holdToTalk: 'Maintenez et dites la phrase', listening: 'Écoute… relâchez à la fin', thinking: 'Reconnaissance…',
            cJoker: 'Joker grammaire', cJokerD: 'Nouvelle règle pour ce coup', cWords: '4 mots', cWordsD: 'Voir quatre réponses correctes',
            cAuto: 'Puissance auto', cAutoD: 'Nombre de lettres jusqu’au trou', putt: 'Putter', menu: 'Menu', skipHole: 'Passer le trou', quit: 'Retour aux réglages',
            hole: 'TROU {n} / {t}', par: 'Par {p}', cup: 'Trou ≈ {n} lettres', cupFar: 'Trou ≈ {n}+ lettres',
            turn: 'À {name} de jouer · coup {s}', turnTeam: '{team} : {name} joue · coup {s}',
            left1: '1 RESTANT', used: 'UTILISÉ', teamBlue: 'Équipe bleue', teamOrange: 'Équipe orange', player: 'Joueur {n}',
            readEmpty: 'Écrivez un mot : chaque lettre ajoute 1,2 m de puissance.', readSpeak: 'Maintenez le bouton et dites toute la phrase.',
            readLetters: '{n} lettres = {m} m', readShort: '{d} avant le trou', readLong: '{d} après le trou', readOn: 'pile sur le trou',
            heard: 'Entendu : « {t} »', heardNothing: 'Rien entendu. Réessayez, un peu plus près du micro.',
            good: 'Correct : {w} ({n} lettres)', wobble: 'Correct, mais peu clair : la balle dévie.',
            wrong: 'Pas tout à fait. Réponses possibles : {a}', shank: 'Coup raté !',
            hearIt: 'Écouter', jokerUsed: 'Nouvelle règle : {r}', wordsShow: 'Réponses correctes : {w}', autoShow: 'Essayez une réponse de {n} lettres : {p}',
            cardOnce: 'Chaque carte une fois par trou.', sunk: '{name} termine en {n} !', pickedUp: '{name} ramasse sa balle (7 max).',
            holeDone: 'Trou {n} terminé', nextHole: 'Trou suivant', finish: 'Voir les résultats', results: 'Résultats', playAgain: 'Rejouer',
            strokes: 'Coups', total: 'Total', vsPar: 'vs par', hio: 'Trou en un !', eagle: 'Eagle !', birdie: 'Birdie !', parT: 'Par', bogey: 'Bogey', dbl: 'Double bogey',
            speechLoading: 'Chargement du modèle vocal hors ligne (environ 40 Mo, la première fois seulement)…', speechReady: 'Reconnaissance vocale prête (hors ligne).',
            speechError: 'La reconnaissance vocale n’est pas disponible ici. Le mode écrit est utilisé.', speechNeedModel: 'Modèle vocal introuvable. Voir le README pour l’ajouter.',
            sheetLoading: 'Chargement…', sheetOk: '{n} phrases chargées depuis la feuille.', sheetBad: 'Impossible de lire cette feuille. Vérifiez qu’elle est publiée en CSV.',
            overview: 'Vue d’ensemble', aimView: 'Vue de visée',
            howto: '<p><b>Comment jouer</b></p><ul><li>Glissez sur le parcours (ou utilisez les flèches) pour viser. Molette, pincement ou + / − pour zoomer\u00a0: zoom maximal, la vue descend derrière la balle, sous les tunnels et les arches.</li><li>Complétez le trou avec un mot correct : chaque lettre ajoute 1,2 m de puissance. Mot long pour un long putt, mot court pour un petit.</li><li>Une mauvaise réponse donne un coup raté : un quart de la puissance, dans une direction au hasard.</li><li>Chaque carte s’utilise une fois par trou.</li><li>Mode oral : maintenez le bouton et dites toute la phrase. Une prononciation claire garde la balle droite.</li></ul>'
        }
    };
    var lang = 'en';
    try {
        var l = localStorage.getItem('lg-lang');
        if (l === 'fr' || l === 'en')
            lang = l;
    }
    catch (e) { }
    function T(k, v) { var s = (STR[lang] && STR[lang][k]) || STR.en[k] || k; if (v)
        for (var n in v)
            s = s.split('{' + n + '}').join(v[n]); return s; }
    function apply() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(function (e) { return e.textContent = T(e.dataset.i18n); });
        document.querySelectorAll('[data-i18n-html]').forEach(function (e) { return e.innerHTML = T(e.dataset.i18nHtml); });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (e) { return e.placeholder = T(e.dataset.i18nPlaceholder); });
        document.querySelectorAll('[data-lang]').forEach(function (b) { return b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    }
    function set(l) { lang = l; try {
        localStorage.setItem('lg-lang', l);
    }
    catch (e) { } apply(); }
    var fmtM = function (m) { return (lang === 'fr' ? m.toFixed(1).replace('.', ',') : m.toFixed(1)) + ' m'; };
    global.LGI18n = { T: T, apply: apply, set: set, fmtM: fmtM, get lang() { return lang; } };
})(window);
