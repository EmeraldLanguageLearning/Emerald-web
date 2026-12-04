/* Language Golf – sentence bank.
   Each item: ctx (office | fal | cleanroom | airport | any), level, rule,
   s (sentence with ___ for the gap), a (example answers, always accepted),
   form (the grammatical form of the gap: any real word in that form is
   checked by src/grammar.js, and the trainer judges whether it makes sense).
   Answers of different lengths make the game: short word = short putt.
   A trainer can add more items from a Google Sheet (see README).          */
(function (global) {
    'use strict';
    var B = [
        // ---------------- OFFICE ----------------
        ['office', 'B1', 'Modal + bare infinitive', "I don't think I can ___ the meeting.", 'make|join|host|lead|chair|attend|cancel|postpone|reschedule', 'base'],
        ['office', 'A2', 'Present simple (she)', 'She usually ___ her emails before nine.', 'reads|sends|checks|answers|sorts|writes|deletes|archives|prioritises|prioritizes', '3sg'],
        ['office', 'A2', 'Past simple', 'We ___ the report yesterday afternoon.', 'sent|wrote|read|signed|checked|finished|printed|reviewed|submitted|completed|proofread|finalised|finalized', 'past'],
        ['office', 'B1', 'Present perfect (past participle)', 'Have you ___ the new budget yet?', 'seen|read|done|sent|signed|checked|approved|reviewed|prepared|submitted|calculated', 'pp'],
        ['office', 'B1', 'Comparative adjective', 'The presentation was ___ than I expected.', 'longer|shorter|better|worse|easier|harder|clearer|simpler|quicker|more useful|more detailed|more interesting', 'comp'],
        ['office', 'A2', 'Polite request: could + bare infinitive', 'Could you ___ me the file by Friday?', 'send|give|show|bring|email|forward', 'base'],
        ['office', 'B1', 'First conditional: will + verb', 'If the client calls, I ___ them back.', 'will call|will ring|will phone', 'will+base'],
        ['office', 'B1', 'Present simple passive', 'The meeting room ___ every Monday morning.', 'is used|is booked|is cleaned|is reserved|is prepared', 'is+pp'],
        ['office', 'A2', 'need to + bare infinitive', 'We need to ___ the deadline.', 'meet|move|push|extend|discuss|respect|negotiate|renegotiate', 'base'],
        ['office', 'A2', 'Imperative', 'Please ___ the door when you leave.', 'close|shut|lock|check', 'base'],
        ['office', 'A2', 'Present continuous (-ing)', "Right now, I'm ___ a quick email to the team.", 'typing|writing|sending|drafting|finishing|preparing|forwarding', 'ing'],
        ['office', 'B1', 'ask someone + to-infinitive', 'She asked me ___ the slides.', 'to check|to print|to send|to update|to finish|to review|to shorten|to simplify|to translate', 'to+base'],
        ['office', 'A2', 'Comparative adjective', 'This printer is ___ than the old one.', 'faster|slower|louder|bigger|newer|smaller|quieter|cheaper|more reliable|more expensive', 'comp'],
        ['office', 'A2', 'Adverb of frequency', 'Our manager ___ goes to the Friday drinks.', 'never|often|always|rarely|seldom|usually|sometimes|occasionally', 'freq'],
        ['office', 'B2', 'Past perfect (past participle)', 'By the time the call started, we had already ___ the agenda.', 'sent|read|seen|shared|printed|changed|updated|circulated|distributed', 'pp'],
        // ---------------- FAL ----------------
        ['fal', 'A2', 'Present simple (they)', 'The technicians ___ the torque on every bolt.', 'set|test|check|apply|record|verify|measure|inspect|control|double-check', 'pres'],
        ['fal', 'B1', 'Passive: will be + past participle', 'The fuselage sections will be ___ tomorrow morning.', 'mated|moved|joined|aligned|riveted|painted|connected|delivered|assembled|inspected|transferred', 'pp'],
        ['fal', 'B1', 'must + bare infinitive', 'Before drilling, you must ___ the panel.', 'mark|clamp|check|clean|secure|measure|inspect|position|protect', 'base'],
        ['fal', 'A2', 'Past simple', 'The AGV ___ the wing to the next station yesterday.', 'took|moved|towed|pulled|brought|carried|shifted|delivered|transferred|transported', 'past'],
        ['fal', 'B1', 'Present perfect (past participle)', 'Have you ___ the work order?', 'read|seen|signed|closed|opened|stamped|checked|updated|approved|completed|validated', 'pp'],
        ['fal', 'A2', 'Comparative adjective', 'This rivet gun is ___ than the old one.', 'safer|louder|faster|slower|lighter|heavier|quieter|stronger|more reliable|more accurate|more powerful', 'comp'],
        ['fal', 'B1', 'Zero conditional (present simple)', 'If a tool is missing, we ___ the line.', 'stop|halt|alert|close|block|freeze|inform|notify', 'pres'],
        ['fal', 'A2', 'Present simple (they)', 'Quality inspectors ___ every station twice a day.', 'visit|audit|check|review|survey|inspect|monitor|control|photograph', 'pres'],
        ['fal', 'A2', 'Past simple', 'We ___ forty aircraft last month.', 'made|built|shipped|painted|finished|produced|delivered|completed|assembled', 'past'],
        ['fal', 'A2', 'Imperative', 'Please ___ the cables before moving the jig.', 'coil|tidy|check|label|unplug|secure|remove|disconnect', 'base'],
        ['fal', 'B1', 'Adjective + to-infinitive', 'The new jig is ___ to use.', 'easy|safe|quick|simple|faster|simpler|practical|difficult|dangerous|intuitive|complicated', 'adj'],
        ['fal', 'B1', 'Present perfect (past participle)', 'The team has ___ the wiring harness.', 'fixed|tested|routed|checked|repaired|replaced|installed|connected|inspected|completed', 'pp'],
        ['fal', 'B1', 'Obligation', 'Workers ___ wear gloves when they handle sealant.', 'must|should|have to|need to|are required to', 'oblig'],
        ['fal', 'B2', 'Present perfect continuous (-ing)', 'They have been ___ the cabin wiring since six o\'clock.', 'fixing|testing|routing|checking|repairing|installing|connecting|inspecting', 'ing'],
        // ---------------- CLEAN ROOM ----------------
        ['cleanroom', 'A2', 'Obligation', 'You ___ wear a bunny suit in the clean room.', 'must|have to|need to|should|are required to', 'oblig'],
        ['cleanroom', 'B1', 'Past simple passive', 'The satellite ___ in the clean room last week.', 'was moved|was tested|was cleaned|was weighed|was inspected|was assembled|was integrated|was delivered', 'was+pp'],
        ['cleanroom', 'A2', 'Negative imperative', "Don't ___ the solar panels without gloves.", 'move|hold|lift|touch|clean|carry|handle', 'base'],
        ['cleanroom', 'A2', 'Present simple (they)', 'Engineers ___ the particle count every hour.', 'log|check|record|report|verify|measure|monitor|control', 'pres'],
        ['cleanroom', 'A2', 'Present simple (they)', 'Thermal vacuum tests ___ several weeks.', 'take|last|need|require', 'pres'],
        ['cleanroom', 'B2', 'Present perfect (simple or continuous)', 'The reaction wheel has ___ since this morning.', 'run|spun|failed|worked|stopped|vibrated|been running|been spinning', 'pp|been+ing'],
        ['cleanroom', 'B1', 'First conditional: negative result', 'If dust gets on the optics, the camera ___ work properly.', "won't|can't|cannot|will not|may not|might not", 'negmod'],
        ['cleanroom', 'A2', 'have to + bare infinitive', 'Before entering, you have to ___ through the air shower.', 'go|walk|pass|step', 'base'],
        ['cleanroom', 'A2', 'Comparative adjective', 'The antenna is ___ than we planned.', 'wider|larger|bigger|smaller|lighter|heavier|more complex|more fragile|more expensive', 'comp'],
        ['cleanroom', 'B1', 'Present continuous for future arrangements', 'We ___ the satellite to Kourou next month.', 'are flying|are moving|are taking|are sending|are shipping|are delivering|are transporting', 'are+ing'],
        ['cleanroom', 'B1', 'Present perfect (past participle)', 'Has anyone ___ the remove-before-flight tags?', 'seen|lost|found|counted|removed|checked|collected', 'pp'],
        ['cleanroom', 'A2', 'Present simple (they)', 'Technicians ___ the integration stand very carefully.', 'use|move|lift|clean|adjust|operate|inspect|position', 'pres'],
        ['cleanroom', 'B1', 'Adverb of manner', 'The clean room is ___ cleaned every night.', 'fully|always|usually|carefully|thoroughly|completely', 'adv'],
        ['cleanroom', 'A2', 'Imperative', 'Please ___ your phone in the locker.', 'put|lock|keep|leave|store|place', 'base'],
        // ---------------- AIRPORT ----------------
        ['airport', 'B1', 'First conditional: if + present simple', 'If the fog ___, we will take off on time.', 'lifts|thins|clears|goes away|disappears|dissipates', '3sg'],
        ['airport', 'B1', 'Past simple passive', 'The flight ___ because of the snow.', 'was late|was delayed|was diverted|was cancelled|was canceled|was postponed', 'was+pp'],
        ['airport', 'A2', 'must + bare infinitive', 'Passengers must ___ their boarding passes.', 'show|scan|keep|have|print|present', 'base'],
        ['airport', 'A2', 'Present simple (it)', 'The tug ___ the aircraft back every morning.', 'tows|pulls|moves|pushes', '3sg'],
        ['airport', 'B1', 'Present perfect with just', 'We have just ___ the last bags.', 'sent|moved|loaded|scanned|weighed|checked|counted|unloaded|delivered|transferred', 'pp'],
        ['airport', 'A2', 'Present simple (he)', 'The marshaller ___ the pilot to the stand.', 'leads|guides|directs|marshals', '3sg'],
        ['airport', 'A2', 'Comparative adjective', 'The new runway is ___ than the old one.', 'safer|wider|longer|newer|busier|better|smoother|quieter|more modern', 'comp'],
        ['airport', 'A2', 'Past simple', 'Air traffic control ___ us to hold for ten minutes.', 'told|asked|wanted|ordered|advised|instructed', 'past'],
        ['airport', 'A2', 'Present simple (it)', 'Refuelling usually ___ about twenty minutes.', 'takes|lasts|needs|requires', '3sg'],
        ['airport', 'B1', 'Present simple passive', 'The baggage ___ onto the belt by the ground crew.', 'is put|is moved|is lifted|is loaded|is placed|is thrown|is transferred', 'is+pp'],
        ['airport', 'A2', 'Imperative', 'Please ___ your seat belt.', 'fasten|check|adjust|tighten', 'base'],
        ['airport', 'B1', 'Past continuous (-ing)', 'When we arrived, the crew was ___ the cabin.', 'tidying|checking|cleaning|preparing|inspecting|disinfecting', 'ing'],
        ['airport', 'A2', 'Present simple (they)', 'The pilots ___ the checklist before every flight.', 'do|run|read|check|follow|review|perform|complete', 'pres'],
        ['airport', 'B2', 'Second conditional: would + bare infinitive', 'If the runway were closed, we ___ to Toulouse.', 'would go|would fly|would divert|would return|would be diverted', 'would+base'],
        // ---------------- LIBRARY ----------------
        ['library', 'A2', 'Obligation', 'You ___ return the books within three weeks.', 'must|have to|need to|should|are required to', 'oblig'],
        ['library', 'A2', 'Present simple (he/she)', 'The librarian ___ the new books every Monday.', 'sorts|labels|checks|stamps|shelves|unpacks|catalogues|catalogs|registers', '3sg'],
        ['library', 'A2', 'Past simple', 'I ___ three books on satellite design last week.', 'read|took|found|ordered|renewed|borrowed|reserved|returned|photocopied', 'past'],
        ['library', 'B1', 'Present perfect (past participle)', 'Have you ever ___ a book from the archives?', 'lost|read|seen|found|ordered|borrowed|requested|consulted', 'pp'],
        ['library', 'A2', 'Comparative adjective', 'This edition is ___ than the one online.', 'older|newer|rarer|longer|shorter|better|cheaper|more complete|more detailed|more accurate', 'comp'],
        ['library', 'A2', 'Imperative', 'Please ___ quietly in the reading room.', 'read|talk|work|move|speak|whisper', 'base'],
        ['library', 'B1', 'Present simple passive', 'The archives ___ every evening at six.', 'are shut|are closed|are locked|are cleaned', 'is+pp'],
        ['library', 'B1', 'First conditional: if + present simple', 'If you ___ the book late, you will pay a fine.', 'return|hand in|bring back|give back', 'pres'],
        ['library', 'A2', 'Present continuous (-ing)', 'She is ___ a thesis on orbital mechanics.', 'writing|reading|drafting|finishing|preparing|defending|researching|proofreading', 'ing'],
        ['library', 'A2', 'Adverb of frequency', 'The reading room is ___ quiet in the morning.', 'often|always|usually|normally|generally|sometimes|rarely', 'freq'],
        ['library', 'A2', 'help someone + bare infinitive', 'Could you help me ___ this reference?', 'find|cite|check|locate|verify|format|understand', 'base'],
        ['library', 'B1', 'Past simple passive', 'This manuscript ___ in 1890.', 'was found|was written|was printed|was donated|was restored|was published|was discovered|was catalogued', 'was+pp'],
        ['library', 'B1', 'need + to-infinitive', 'We need ___ the bibliography before Friday.', 'to check|to update|to finish|to format|to submit|to complete|to proofread', 'to+base'],
        ['library', 'A2', 'Present simple (it)', 'This database ___ thousands of technical reports.', 'has|holds|lists|stores|indexes|contains|includes|references', '3sg'],
        // ---------------- SATELLITE CONTROL ROOM ----------------
        ['controlroom', 'B1', 'Future: will + verb', 'The satellite ___ over Toulouse in ten minutes.', 'will be|will fly|will pass|will come', 'will+base'],
        ['controlroom', 'A2', 'Present simple (they)', 'The operators ___ the telemetry during every pass.', 'read|check|watch|track|record|follow|monitor|analyse|analyze|archive', 'pres'],
        ['controlroom', 'A2', 'Past simple', 'We ___ contact with the satellite at 14:32.', 'had|lost|made|regained|recovered|confirmed|established', 'past'],
        ['controlroom', 'B1', 'Present perfect (past participle)', 'Have you ___ the command yet?', 'sent|checked|uploaded|prepared|approved|confirmed|validated|signed off', 'pp'],
        ['controlroom', 'A2', 'Comparative adjective', 'The new antenna is ___ than the old one.', 'bigger|larger|faster|stronger|more reliable|more accurate|more powerful|more sensitive', 'comp'],
        ['controlroom', 'B1', 'Zero conditional: if + present simple', 'If the battery ___ too hot, we switch to safe mode.', 'gets|runs|goes|turns|becomes', '3sg'],
        ['controlroom', 'B1', 'Present simple passive', 'The ground station ___ by the night shift.', 'is run|is staffed|is managed|is operated|is monitored|is controlled', 'is+pp'],
        ['controlroom', 'B1', 'Prohibition', 'You ___ send a command without approval.', "can't|cannot|mustn't|must not|may not|shouldn't|are not allowed to", 'negmod'],
        ['controlroom', 'A2', 'Present continuous (-ing)', 'We are ___ the next manoeuvre now.', 'planning|checking|preparing|computing|discussing|simulating|uploading|calculating', 'ing'],
        ['controlroom', 'A2', 'Present simple (they)', 'The solar panels ___ the battery during the day.', 'feed|power|charge|recharge', 'pres'],
        ['controlroom', 'A2', 'Imperative', 'Please ___ the anomaly in the logbook.', 'log|note|enter|report|record|describe|document|write down', 'base'],
        ['controlroom', 'B1', 'Past simple', 'The orbit ___ slightly after the last burn.', 'rose|dropped|shifted|changed|decayed', 'past'],
        ['controlroom', 'B1', 'First conditional: will + verb', 'If the weather is bad, mission control ___ the launch.', 'will stop|will scrub|will delay|will cancel|will postpone|will reschedule', 'will+base'],
        ['controlroom', 'B1', 'Comparative adverb', 'The night shift works ___ than the day shift.', 'later|longer|harder|faster|more quietly|more carefully', 'comp'],
        // ---------------- ANY WORKPLACE ----------------
        ['any', 'A2', 'Present simple (I)', 'I ___ English every Tuesday.', 'learn|study|speak|teach|practise|practice', 'pres'],
        ['any', 'A2', 'Comparative adjective', 'Today was ___ than yesterday.', 'better|worse|busier|easier|harder|calmer|longer|shorter|quieter|more stressful', 'comp'],
        ['any', 'B1', 'Gerund after a verb', 'I enjoy ___ with international teams.', 'working|talking|meeting|travelling|traveling|collaborating|communicating', 'ing'],
        ['any', 'B1', 'Present perfect (past participle)', 'Have you ever ___ to Toulouse?', 'been|gone|flown|driven|travelled|traveled|commuted', 'pp']
    ];
    var BANK = B.map(function (r, i) { return ({ id: 'b' + i, ctx: r[0], level: r[1], rule: r[2], s: r[3], a: r[4].split('|'), form: r[5] }); });
    var norm = function (w) { return (w || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z' -]/g, '').replace(/\s+/g, ' ').trim(); };
    var letters = function (w) { return norm(w).replace(/[^a-z]/g, '').length; };
    /* Google Sheet (published as CSV): context, level, rule, sentence, answers (a|b|c) */
    function parseCSV(text) {
        var rows = [];
        var row = [], f = '', q = false;
        for (var i = 0; i < text.length; i++) {
            var c = text[i];
            if (q) {
                if (c === '"' && text[i + 1] === '"') {
                    f += '"';
                    i++;
                }
                else if (c === '"')
                    q = false;
                else
                    f += c;
            }
            else if (c === '"')
                q = true;
            else if (c === ',') {
                row.push(f);
                f = '';
            }
            else if (c === '\n' || c === '\r') {
                if (c === '\r' && text[i + 1] === '\n')
                    i++;
                row.push(f);
                rows.push(row);
                row = [];
                f = '';
            }
            else
                f += c;
        }
        if (f || row.length) {
            row.push(f);
            rows.push(row);
        }
        return rows;
    }
    function importCSV(text) {
        var rows = parseCSV(text).filter(function (r) { return r.some(function (c) { return c.trim(); }); });
        if (!rows.length)
            return [];
        var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
        var col = function (n) { return head.findIndex(function (h) { return h.startsWith(n); }); };
        var ci = { ctx: col('context'), level: col('level'), rule: col('rule'), s: col('sentence'), a: col('answer'), form: col('form') };
        var start = ci.s >= 0 ? 1 : 0;
        if (ci.s < 0) {
            ci.ctx = 0;
            ci.level = 1;
            ci.rule = 2;
            ci.s = 3;
            ci.a = 4;
        }
        var out = [];
        for (var i = start; i < rows.length; i++) {
            var r = rows[i], s = (r[ci.s] || '').trim(), a = (r[ci.a] || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean);
            if (!s.includes('___') || !a.length)
                continue;
            var ctx = (r[ci.ctx] || 'any').trim().toLowerCase().replace(/[\s_-]+/g, '');
            out.push({ id: 'g' + i, ctx: ['office', 'fal', 'cleanroom', 'airport', 'library', 'controlroom'].includes(ctx) ? ctx : 'any', level: (r[ci.level] || 'B1').trim().toUpperCase(), rule: (r[ci.rule] || '').trim(), s: s, a: a, form: ci.form >= 0 ? (r[ci.form] || '').trim() || null : null, sheet: true });
        }
        return out;
    }
    global.LGContent = { BANK: BANK, norm: norm, letters: letters, importCSV: importCSV };
})(window);
