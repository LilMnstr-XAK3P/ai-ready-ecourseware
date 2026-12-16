/* Full automated run. Load inside tests/harness.html, then call T.data(), T.student(), T.electives().
   Plays the course through its real controls and records every failure. Not part of the SCORM package. */
window.T = (function () {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const F = () => document.getElementById("sco"), W = () => F().contentWindow, D = () => F().contentDocument;
  const R = { fails: [], notes: [], played: [], axeRuns: 0, errors: [] };
  const fail = m => R.fails.push(m), note = m => R.notes.push(m);
  const ok = (c, m) => { if (!c) fail(m); return c; };
  const main = () => D().getElementById("main");
  const cmi = k => JSON.parse(JSON.stringify(window.API.LMSGetValue(k)));
  const btn = (re, root) => [...(root || main()).querySelectorAll("button")].find(b => re.test(b.textContent) && !b.disabled);
  /* MessageChannel is not slowed in a background tab, unlike setTimeout. */
  const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
  const dirty = t => /undefined|NaN|\[object|\\u20|&amp;|&lt;/.test(t);

  async function axeReady() {
    if (W().axe) return;
    await new Promise((res, rej) => { const s = D().createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js"; s.onload = res; s.onerror = rej; D().head.appendChild(s); });
  }
  async function axe(label) {
    await axeReady(); R.axeRuns++;
    const r = await W().axe.run(D().body, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] });
    r.violations.forEach(v => fail("axe " + label + ": " + v.id + " x" + v.nodes.length + " " + v.nodes[0].target));
    if (dirty(main().innerText)) fail("raw text in " + label);
  }
  function hook() { W().addEventListener("error", e => R.errors.push(e.message)); W().print = () => { R.printed = (R.printed || 0) + 1; }; }

  /* ---------- static data checks ---------- */
  function data() {
    const C = W().COURSE, q = [];
    const P = m => q.push(m);
    C.lessons.forEach(l => {
      const ids = l.pages.map(p => p.id);
      if (new Set(ids).size !== ids.length) P(l.id + " duplicate page ids");
      (l.bank || []).forEach((x, i) => {
        const right = x.o.filter(o => o[1]).length, tag = l.id + " Q" + (i + 1);
        if (!right) P(tag + " has no correct answer");
        if (!x.multi && right !== 1) P(tag + " single-answer with " + right + " correct");
        if (x.multi && right < 2) P(tag + " multi with " + right + " correct");
        if (x.o.length < 3) P(tag + " only " + x.o.length + " options");
        x.o.forEach(o => { if (!o[2]) P(tag + " option without feedback: " + o[0].slice(0, 40)); });
        if (new Set(x.o.map(o => o[0])).size !== x.o.length) P(tag + " duplicate options");
        if (x.lo === undefined) P(tag + " no outcome tag");
      });
      const stems = (l.bank || []).map(x => x.q);
      if (new Set(stems).size !== stems.length) P(l.id + " duplicate stems");
      if (l.id !== "final") {
        const los = new Set((l.bank || []).map(x => x.lo));
        if (los.size !== l.outcomes.length) P(l.id + " bank covers " + los.size + " of " + l.outcomes.length + " outcomes");
      }
      l.pages.forEach(p => {
        (p.blocks || []).forEach(b => {
          if (!W().UI.render) return;
          if (b.t === "tools") b.ids.forEach(id => { if (!allTools(C)[id]) P(l.id + "/" + p.id + " unknown tool " + id); });
          if (b.t === "terms") b.items.forEach(k => { if (!C.glossary[k]) P(l.id + "/" + p.id + " unknown term " + k); });
          if (b.t === "quest" && !C.quests.some(x => x.id === b.id)) P(l.id + " unknown Elective " + b.id);
          if (b.t === "game") {
            const g = b.name === "hunt" ? l[b.data || "hunt"] : b.data ? l[b.data] : null;
            if (p.stage === "play" && g && g.key !== p.game) P(l.id + "/" + p.id + " game key " + g.key + " differs from page " + p.game);
            if (b.name === "hunt") g.items.forEach((it, i) => {
              if (!g.labels.some(x => x[0] === it.a)) P(g.name + " item " + (i + 1) + " answer not a label");
              if (!it.why || !it.hint) P(g.name + " item " + (i + 1) + " missing why/hint");
            });
            if (b.name === "branch") {
              const seen = new Set(), walk = id => { if (seen.has(id)) return; seen.add(id); const n = g.nodes[id]; if (!n) { P(g.name + " missing node " + id); return; } if (!n.choices.some(c => c.best)) P(g.name + " node " + id + " has no best choice"); n.choices.forEach(c => { if (!c.fb) P(g.name + " choice without feedback"); if (c.next) walk(c.next); }); };
              walk(g.start);
              Object.keys(g.nodes).forEach(k => { if (!seen.has(k)) P(g.name + " unreachable node " + k); });
            }
            if (b.name === "forge") g.briefs.forEach(br => {
              if (br.steps.length !== g.parts.length) P(g.name + " brief " + br.label + " has " + br.steps.length + " steps for " + g.parts.length + " parts");
              br.steps.forEach((s, i) => { if (!s.some(o => o[1])) P(g.name + " " + br.label + " step " + (i + 1) + " has no strong line"); s.forEach(o => { if (!o[2]) P(g.name + " line without feedback"); }); });
            });
            if (b.name === "climb" && g.hints.length < g.steps.length - 1) P(g.name + " too few hints");
          }
        });
      });
    });
    C.badges.forEach(b => { if (b.lesson && !C.lessons.some(l => l.id === b.lesson)) P("honor " + b.id + " unknown lesson"); });
    const bid = new Set(C.badges.map(b => b.id));
    C.lessons.forEach(l => { if (!bid.has(l.badge)) P(l.id + " seal id not in honors: " + l.badge); });
    C.quests.forEach(x => { if (!W().Quests[x.id]) P("Elective without engine " + x.id); });
    C.myths.forEach(m => { if (!["myth", "fact", "mixed"].includes(m.v) || !m.why || !(m.talk || []).length) P("myth incomplete: " + m.claim.slice(0, 40)); if (!C.mythCats.some(c => c[0] === m.cat)) P("myth category: " + m.cat); });
    [C.tokenLab.quiz, C.predict.quiz].forEach(z => z.forEach(x => { if (x.o.filter(o => o[1]).length !== 1) P("lab quiz: " + x.q.slice(0, 40)); }));
    C.contextLab.opCases.forEach(c => { if (!C.contextLab.ops.some(o => o[0] === c.a)) P("context op: " + c.a); });
    C.contextLab.rag.forEach(c => { if (!["RAG", "MCP"].includes(c.a)) P("rag: " + c.a); });
    C.timeline.forEach(t => { if (!C.eras.some(e => e.id === t.era)) P("timeline era: " + t.era); });
    const w = C.scoring.weights, sum = Object.keys(w).reduce((a, k) => a + w[k], 0);
    if (sum !== 100) P("weights sum " + sum);
    /* draw simulation: every draw has the right size, no repeats, and covers every outcome */
    C.lessons.forEach(l => {
      for (let n = 0; n < 300; n++) {
        const mock = W().Assessment; if (!mock.draw) return;
        const s = mock.draw(l);
        const want = l.exam ? l.exam.lessons.length * l.exam.perLesson + l.exam.capstone : C.scoring.questionsPerCheck;
        if (s.length !== want) { P(l.id + " drew " + s.length); break; }
        if (new Set(s).size !== s.length) { P(l.id + " repeated a question"); break; }
      }
    });
    /* long-answer tell */
    const tell = {};
    C.lessons.forEach(l => {
      const b = (l.bank || []).filter(x => !x.multi), n = b.filter(x => { const r = x.o.find(o => o[1])[0].length; return x.o.every(o => o[1] || o[0].length < r); }).length;
      tell[l.id] = n + "/" + b.length;
    });
    return { problems: q, longestIsCorrect: tell, totals: { banks: C.lessons.map(l => l.id + ":" + (l.bank || []).length), pages: C.lessons.reduce((a, l) => a + l.pages.length, 0) } };
  }
  function allTools(C) { return C.toolkit.tools || C.toolkit.items || (W().COURSE.tools) || {}; }

  /* ---------- games ---------- */
  const sec = () => main().querySelector("section.game");
  async function hunt(l, b, wrongFirst) {
    const g = l[b.data || "hunt"], s = sec();
    btn(/Submit my audit/, s).click(); await tick();
    ok(/Label every/.test(s.querySelector(".err").textContent), g.name + ": no message for empty submit");
    for (const r of [...s.querySelectorAll("button")].filter(x => /Check the record/.test(x.textContent))) { r.click(); await tick(); }
    [...s.querySelectorAll(".record")].forEach(x => ok(x.textContent.length > 15, g.name + ": empty record check"));
    if (wrongFirst) {
      g.items.forEach((it, i) => { const other = g.labels.find(x => x[0] !== it.a); s.querySelector(`input[name="hunt-${i}"][value="${other[0]}"]`).click(); });
      btn(/Submit my audit/, s).click(); await tick();
      ok(s.querySelectorAll("li.wrong").length === g.items.length, g.name + ": wrong answers not all marked");
      ok(!W().Progress.isDone(g.key), g.name + ": done after all wrong");
      await axe(g.name + " wrong state");
    }
    g.items.forEach((it, i) => s.querySelector(`input[name="hunt-${i}"][value="${it.a}"]`).click());
    btn(/Submit/, s).click(); await tick();
    ok(s.querySelector(".fb.ok"), g.name + ": no success panel");
    ok(W().Progress.isDone(g.key), g.name + ": not done");
    await axe(g.name + " done");
  }
  async function branch(l, b, mode) {
    const g = l[b.data], s = sec(); let steps = 0;
    for (let i = 0; i < 40; i++) {
      const opts = [...s.querySelectorAll(".qbtn:not(:disabled)")];
      if (opts.length) {
        const pick = mode === "worst" ? (opts.find(o => isBest(g, o.textContent) === false) || opts[0]) : (opts.find(o => isBest(g, o.textContent)) || opts[0]);
        pick.click(); steps++; await tick();
        if (steps === 1) await axe(g.name + " feedback");
      }
      const go = [...s.querySelectorAll(".btn:not(.ghost)")].find(x => /Continue|See the debrief/.test(x.textContent));
      if (go) { go.click(); await tick(); } else break;
    }
    ok(W().Progress.isDone(g.key), g.name + ": not done after " + steps + " steps");
    await axe(g.name + " debrief");
    return steps;
  }
  function isBest(g, t) { for (const k of Object.keys(g.nodes)) for (const c of g.nodes[k].choices) if (c.t === t) return !!c.best; }
  async function forge(l, b) {
    const g = l[b.data], s = sec();
    for (let n = 0; n < g.briefs.length; n++) {
      const br = g.briefs[n];
      const pick = [...s.querySelectorAll(".qbtn")].find(x => x.textContent.startsWith(br.label + ":"));
      ok(pick, g.name + ": brief missing " + br.label); pick.click(); await tick();
      for (let i = 0; i < br.steps.length; i++) {
        const bad = br.steps[i].find(o => !o[1]), good = br.steps[i].find(o => o[1]);
        if (bad && n === 0) { [...s.querySelectorAll(".qbtn")].find(x => x.textContent === bad[0]).click(); await tick(); ok(s.querySelector(".fb.no"), g.name + ": weak line gave no feedback"); }
        [...s.querySelectorAll(".qbtn")].find(x => x.textContent === good[0]).click(); await tick();
        [...s.querySelectorAll(".btn")].filter(x => !x.classList.contains("ghost")).pop().click(); await tick();
      }
      ok(s.querySelector(".compare"), g.name + ": no finished prompt for " + br.label);
      if (dirty(s.innerText)) fail(g.name + ": raw text in finished " + br.label);
      await axe(g.name + " finished");
      const again = [...s.querySelectorAll(".btn.ghost")].pop(); if (n < g.briefs.length - 1) { again.click(); await tick(); }
    }
    ok(W().Progress.isDone(g.key), g.name + ": not done");
  }
  async function climb(l, b) {
    const g = l[b.data], s = sec();
    for (let n = 0; n < g.steps.length; n++) {
      const wrong = [...s.querySelectorAll(".qbtn:not(:disabled)")].find(x => x.textContent !== g.steps[n][0]);
      if (wrong) { wrong.click(); await tick(); ok(s.querySelector(".fb.no"), g.name + ": no hint on miss"); }
      [...s.querySelectorAll(".qbtn")].find(x => x.textContent === g.steps[n][0]).click(); await tick();
    }
    ok(W().Progress.isDone(g.key), g.name + ": not done");
    await axe(g.name + " done");
  }
  async function nextToken(l) {
    const g = l.nextToken, s = sec();
    for (let i = 0; i < g.rounds.length * 2 + 2; i++) {
      const t = s.querySelector(".tokbtn:not(:disabled)"); if (t) { t.click(); await tick(); if (i === 0) await axe("Next Token reveal"); }
      const go = [...s.querySelectorAll(".btn:not(.ghost)")].pop(); if (go) { go.click(); await tick(); } else break;
    }
    ok(W().Progress.isDone("nt"), "Next Token: not done");
    await axe("Next Token done");
  }
  async function play(l, p, opts) {
    const b = p.blocks.find(x => x.t === "game"); R.played.push(p.title);
    if (b.name === "hunt") return hunt(l, b, opts.wrongFirst);
    if (b.name === "branch") return branch(l, b, opts.worst ? "worst" : "best");
    if (b.name === "forge") return forge(l, b);
    if (b.name === "climb") return climb(l, b);
    if (b.name === "nextToken") return nextToken(l);
    fail("no driver for " + b.name);
  }
  /* on-page extras */
  async function extras(l, p) {
    for (const blk of p.blocks) {
      if (blk.t === "game" && blk.name === "imitation") {
        const s = main().querySelector("section.game"); R.played.push("Imitation Game");
        for (const qb of [...s.querySelectorAll(".qbtn")].slice(0, 3)) { qb.click(); await tick(); }
        const start = btn(/Start|Begin|Play/, s); if (start && !s.querySelector(".qbtn")) { start.click(); await tick(); }
        const call = btn(/Player A is the machine/, s); ok(call, "Imitation: no verdict button"); if (call) { call.click(); await tick(); }
        ok(W().Progress.isDone("im") || /machine/i.test(s.innerText), "Imitation: no verdict"); await axe("Imitation verdict");
      }
      if (blk.t === "game" && blk.name === "eliza") {
        const secs = [...main().querySelectorAll("section.game")], s = secs[secs.length - 1]; R.played.push("ELIZA");
        const inp = s.querySelector("input[type=text],textarea"), form = s.querySelector("form");
        for (const t of ["I feel worried about AI", "My students use it", "<b>hello</b> & \"quotes\" 'x'"]) { inp.value = t; form.requestSubmit(); await sleep(30); }
        ok(!s.querySelector("b b, script"), "ELIZA: rendered markup from input");
        ok(W().Progress.isDone("ez"), "ELIZA: not done after 3 messages"); await sleep(600); await axe("ELIZA chat");
      }
    }
    for (const b of [...main().querySelectorAll(".btn.small")].filter(x => /Next step/.test(x.textContent))) {
      let n = 0; while (!b.disabled && !b.hidden && n++ < 30) { b.click(); await tick(); }
      const prev = b.parentElement && [...b.parentElement.querySelectorAll("button")].find(x => /Previous step/.test(x.textContent));
      if (prev && !prev.disabled) { prev.click(); await tick(); }
    }
    for (const t of [...main().querySelectorAll(".linkbtn")].filter(x => /Show all steps/.test(x.textContent))) { t.click(); await tick(); }
    if (p.blocks.some(b => b.t === "timeline")) {
      for (const e of [...main().querySelectorAll(".era")]) { e.click(); await tick(); }
      const all = [...main().querySelectorAll(".era")][0]; all.click(); await tick();
      ok(new RegExp(W().COURSE.timeline.length).test(main().querySelector(".tl-count")?.textContent || W().COURSE.timeline.length), "timeline count");
    }
    main().querySelectorAll("details").forEach(x => x.open = true);
    for (const v of [...main().querySelectorAll(".btn.gold")].filter(x => /play|watch|load/i.test(x.textContent))) { v.click(); await sleep(50); ok(main().querySelector("iframe[title]"), "video: no titled iframe on " + p.id); R.videos = (R.videos || 0) + 1; }
    for (const c of main().querySelectorAll('input[type=checkbox]')) { c.click(); await tick(); }
    if (main().querySelector("textarea, iframe, details[open]")) await axe(l.id + "/" + p.id + " opened");
  }

  /* ---------- assessments ---------- */
  function findQ(text) { for (const l of W().COURSE.lessons) { const q = (l.bank || []).find(x => x.q === text); if (q) return q; } }
  /* plan(i, total) returns true to answer correctly */
  async function take(l, plan, opts) {
    opts = opts || {};
    const start = btn(/Start the|Retake the|Retake with/); ok(start, l.id + ": no start button"); start.click(); await tick();
    let i = 0, seen = [];
    for (; i < 40; i++) {
      const form = main().querySelector("form.q"); if (!form) break;
      const legend = form.querySelector("legend").textContent, q = findQ(legend);
      if (!ok(q, l.id + ": question not in bank: " + legend.slice(0, 50))) return null;
      seen.push(q);
      if (i === 0 && opts.first) { btn(/Submit answer/, form).click(); await tick(); ok(/Select an answer/.test(form.querySelector(".err").textContent), l.id + ": empty answer not caught"); await axe(l.id + " question"); }
      if (opts.lens && i < 3 && !q.multi) {
        const lb = [...main().querySelectorAll(".lens-bar button")].find(b => !b.disabled);
        if (lb) { lb.click(); await tick(); ok(form.querySelector(".ruled"), "lens ruled out nothing"); const r = form.querySelector(".ruled"); ok(!q.o.find(o => o[1] && r.textContent.startsWith(o[0])), "lens ruled out the right answer"); ok(lb.disabled, "lens not disabled"); }
      }
      const good = plan(i), labs = [...form.querySelectorAll("label.opt")];
      const isRight = lab => { const o = q.o.find(o => lab.querySelector("span").textContent.startsWith(o[0])); return !!o[1]; };
      if (good) labs.forEach(x => { if (isRight(x)) x.querySelector("input").click(); });
      else { const w = labs.find(x => !isRight(x) && !x.querySelector("input").disabled); w.querySelector("input").click(); }
      btn(/Submit answer/, form).click(); await tick();
      ok(form.querySelector(".fb"), l.id + ": no feedback");
      ok(/Correct\./.test(form.querySelector(".fb h2").textContent) === !!good, l.id + ": feedback does not match answer: " + legend.slice(0, 50));
      if (dirty(form.innerText)) fail(l.id + ": raw feedback " + legend.slice(0, 50));
      if (i === 0 && opts.first) await axe(l.id + " answered");
      btn(/Next question|See my result/).click(); await tick();
    }
    const big = main().querySelector(".result .big"); ok(big, l.id + ": no result");
    if (opts.first) await axe(l.id + " result");
    return { pct: parseInt(big.textContent), n: i, los: new Set(seen.map(q => q.lo)).size, dup: new Set(seen).size !== seen.length, seen };
  }

  const state = () => ({ status: cmi("cmi.core.lesson_status"), raw: cmi("cmi.core.score.raw"), loc: cmi("cmi.core.lesson_location"), bytes: cmi("cmi.suspend_data").length, xp: W().Progress.xp(), level: W().Progress.level().name });
  const navOpen = id => { const l = W().COURSE.lessons; const i = l.findIndex(x => x.id === id); return !main; };
  function locked(lessonNode) { return [...D().querySelectorAll("#nav .nav-btn")].find(b => b.textContent.includes(lessonNode))?.disabled; }

  /* ---------- the student path ---------- */
  async function lesson(id, o) {
    const C = W().COURSE, l = C.lessons.find(x => x.id === id), P = W().Progress, chk = l.pages.find(p => p.stage === "check");
    const idx = C.lessons.indexOf(l), nxt = C.lessons[idx + 1];
    W().CourseApp.go(id, l.pages[0].id); await tick();
    W().CourseApp.go(id, chk.id); await tick();
    if (l.pages.some(p => p.stage === "learn" || p.stage === "play")) ok(main().querySelector(".gate"), id + ": gate missing before work");
    W().CourseApp.go(id, l.pages[0].id); await tick();
    for (let i = 0; i < l.pages.length; i++) {
      const p = l.pages[i];
      ok(main().querySelector("h1").textContent === p.title, id + ": expected page " + p.title + ", saw " + main().querySelector("h1").textContent);
      ok(cmi("cmi.core.lesson_location") === id + "/" + p.id, id + ": bookmark not " + p.id);
      if (p.stage === "play") await play(l, p, { wrongFirst: o.wrongFirst, worst: o.worst });
      else if (p.stage === "check") {
        ok(P.checkReady(l), id + ": check not ready at check page");
        ok(!main().querySelector(".gate"), id + ": gate still up at check page");
        if (o.fail) {
          const r = await take(l, x => false, { first: true }); ok(r && r.pct === 0, id + ": all wrong gave " + (r && r.pct));
          ok(!P.lessonComplete(l), id + ": complete after failing");
          ok(!btn(/Go to the debrief|See your results/), id + ": debrief offered after failing");
          ok(main().querySelector(".result") && /Then try again/.test(main().innerText), id + ": no revisit advice");
          if (nxt) { W().CourseApp.home(); await tick(); ok(locked(nxt.node), id + ": next lesson open after fail"); W().CourseApp.go(id, chk.id); await tick(); }
          const just = await take(l, x => x < (o.exact || 4), {}); o.nearMiss = just.pct;
          ok(just.pct === Math.round((o.exact || 4) / just.n * 100), id + ": near miss scored " + just.pct);
          ok(!P.lessonComplete(l) === (just.pct < 80), id + ": near-miss completion wrong at " + just.pct);
          W().CourseApp.go(id, chk.id); await tick();
        }
        const r = await take(l, x => o.score === undefined || x < o.score, { first: !o.fail, lens: id === "final" });
        ok(r.pct >= 80, id + ": pass run scored " + r.pct);
        ok(r.n === (l.exam ? 15 : 6), id + ": asked " + r.n);
        if (!l.exam) ok(r.los === Math.min(6, l.outcomes.length), id + ": covered " + r.los + " of " + l.outcomes.length + " outcomes");
        if (o.retake) {
          const before = P.best(id); const w = await take(l, x => false, {});
          ok(P.best(id) === before, id + ": retake lowered best"); ok(w.pct === 0, id + ": retake pct");
        }
        const go = btn(/Go to the debrief|See your results/) || (o.retake && main().querySelector(".pager .btn:last-child")); ok(go, id + ": no debrief button"); go.click(); await tick();
        ok(main().querySelector("h1").textContent === l.pages[i + 1].title, id + ": debrief is not next page");
        await axe(id + " debrief");
        continue;
      } else await extras(l, p);
      const nx = main().querySelector(".pager .btn:last-child"); if (i < l.pages.length - 1) { nx.click(); await tick(); }
    }
    ok(P.lessonComplete(l), id + ": not complete at end");
    if (nxt) ok(!locked(nxt.node), id + ": next lesson still locked");
    return state();
  }
  /* The course saves on unload, so stop the harness persisting before clearing. */
  function wipe(src) { window.persist = function () {}; sessionStorage.clear(); location.href = "harness.html?src=" + src + "&r=" + Date.now(); }
  async function student(which) {
    hook();
    const out = {};
    W().CourseApp.home(); await tick();
    ok(locked(W().COURSE.lessons[1].node), "Lesson 1.2 open on first launch");
    ok(cmi("cmi.core.lesson_status") === "incomplete" || cmi("cmi.core.lesson_status") === "", "status at start: " + cmi("cmi.core.lesson_status"));
    const plan = which || [["1.1", { fail: 1, wrongFirst: 1 }], ["1.2", { worst: 1, retake: 1 }], ["1.3", { score: 5 }], ["1.4", { wrongFirst: 1 }], ["1.5", { worst: 1 }]];
    for (const [id, o] of plan) out[id] = await lesson(id, o);
    return out;
  }

  /* ---------- Electives ---------- */
  async function electives() {
    const C = W().COURSE, N = W().CourseApp, P = W().Progress, out = {};
    /* myths */
    N.quest("myths"); await tick();
    let s = main();
    for (let i = 0; i < 25; i++) {
      const v = s.querySelector("section.game .qbtn:not(:disabled)"); if (v) { v.click(); await tick(); if (i === 0) await axe("Myth card"); }
      const nx = [...s.querySelectorAll("section.game .btn:not(.ghost)")].pop(); if (nx) { nx.click(); await tick(); } else break;
    }
    ok(P.isDone("q-myths"), "Myth Buster not done"); await axe("Myth end");
    btn(/Workshop view/).click(); await tick();
    for (const c of [...s.querySelectorAll(".era[data-cat]")]) { c.click(); await tick(); }
    [...s.querySelectorAll(".era[data-cat]")][0].click(); await tick();
    ok(new RegExp("Showing " + C.myths.length + " of " + C.myths.length).test(s.innerText), "workshop count");
    ok(/Super Intelligence/.test(s.innerText), "new myth absent"); await axe("Myth workshop");
    btn(/Print a handout/).click(); await tick(); ok(R.printed >= 1, "print not called");
    /* tokens */
    N.quest("tokens"); await tick();
    const set = (id, v, ev) => { const e = D().getElementById(id); e.value = v; e.dispatchEvent(new (W().Event)(ev || "input", { bubbles: true })); return e; };
    set("tok-text", "Internationalization is complicated. 12345!"); btn(/Split into tokens/).click(); await tick();
    ok(D().querySelectorAll(".tok").length > 4, "no tokens"); ok(/About \d+ tokens/.test(main().innerText), "no token stats");
    set("tok-text", ""); btn(/Split into tokens/).click(); await tick(); if (dirty(main().innerText)) fail("empty token text gave raw output");
    set("tok-pages", "1500"); await tick(); ok(/%/.test(main().innerText), "no fill text");
    set("tk-in", "1000000"); set("tk-out", "0"); set("tk-n", "1"); set("tk-pi", "2"); await tick();
    ok(/Estimated total: \$2\.00/.test(main().innerText), "cost math wrong: " + (main().innerText.match(/Estimated total[^\n]*/) || [])[0]);
    set("tk-in", "-5"); set("tk-pi", "abc"); await tick(); ok(/Estimated total: \$0\.00/.test(main().innerText), "cost not guarded");
    await labQuiz(C.tokenLab.quiz); ok(P.isDone("q-tokens"), "Token Lab not done"); await axe("Token Lab end");
    /* predict */
    N.quest("predict"); await tick();
    set("pp-n", "20"); await tick(); ok(/perplexity of 20/.test(main().innerText), "perplexity text");
    btn(/Measure variation/).click(); await tick(); ok(/at least two sentences/.test(main().innerText), "no empty message");
    for (const x of C.predict.samples) { btn(new RegExp("^" + x.label.replace(/[()]/g, ".") + "$")).click(); await tick(); ok(/Variation: (Low|Medium|High)/.test(main().innerText), "no variation for " + x.label); out["sample " + x.label] = main().innerText.match(/Variation: \w+/)[0]; }
    await labQuiz(C.predict.quiz); ok(P.isDone("q-predict"), "Predictability not done"); await axe("Predict end");
    /* agents */
    N.quest("agents"); await tick();
    const nextStep = btn(/Next step/); let n = 0; while (nextStep && !nextStep.disabled && !nextStep.hidden && n++ < 20) { nextStep.click(); await tick(); }
    for (let i = 0; i < 9; i++) { await sortStep(); }
    ok(P.isDone("q-agents"), "Agent Academy not done"); await axe("Agents end");
    /* context */
    N.quest("context"); await tick();
    for (let i = 0; i < C.contextLab.opCases.length + 1; i++) await sortStep();
    for (const id of ["rot-length", "rot-place", "rot-noise"]) { const e = D().getElementById(id); e.selectedIndex = e.options.length - 1; e.dispatchEvent(new (W().Event)("change", { bubbles: true })); await tick(); }
    ok(/risk/i.test(main().innerText), "no rot rating");
    for (let i = 0; i < C.contextLab.rag.length + 1; i++) await sortStep();
    ok(P.isDone("q-context"), "Context Lab not done");
    btn(/Build my context/).click(); await tick();
    const res = D().getElementById("cx-result").value; ok(/CRITICAL RULE/.test(res) && !dirty(res), "context result"); ok((res.match(/CRITICAL RULE|Reminder|critical/gi) || []).length >= 2, "critical rule not repeated");
    await axe("Context end");
    ok(P.S().badges.includes("champ"), "Dean's List not awarded");
    N.quests(); await tick(); ok(/5 of 5 complete/.test(main().innerText), "hub count");
    out.state = state(); out.badges = P.S().badges; return out;
  }
  async function labQuiz(items) {
    for (let i = 0; i < items.length; i++) {
      const form = [...main().querySelectorAll("form.q")].pop(); if (!form) { fail("no lab quiz form"); return; }
      btn(/Check answer/, form).click(); await tick(); ok(/Select an answer/.test(form.querySelector(".err").textContent), "lab quiz empty submit");
      const q = items.find(x => x.q === form.querySelector("legend").textContent);
      [...form.querySelectorAll("label.opt")].find(l => q.o.find(o => o[1])[0] === l.querySelector("span").textContent).querySelector("input").click();
      btn(/Check answer/, form).click(); await tick();
      [...form.querySelectorAll(".btn")].filter(b => !b.hidden).pop().click(); await tick();
    }
  }
  async function sortStep() {
    const g = [...main().querySelectorAll(".choices.wide")].find(x => x.querySelector(".qbtn:not(:disabled)"));
    if (g) { g.querySelector(".qbtn:not(:disabled)").click(); await tick(); }
    const nx = [...main().querySelectorAll(".btn:not(.ghost)")].find(b => /^(Next|Finish)/.test(b.textContent.trim()) && !b.closest(".pager") && !b.closest(".walk") && b.offsetParent);
    if (nx) { nx.click(); await tick(); }
  }

  return { R, wipe, data, student, lesson, electives, state, axe, hook, take, W, D, main, btn, sleep };
})();
