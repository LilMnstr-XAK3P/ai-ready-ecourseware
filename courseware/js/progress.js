/* Learner state, XP, honors, and course score. No names or IDs are stored.
   Score uses each graded item's BEST result, so a retake can never lower it. */
var Progress = (function () {
  var S = { v: 1, at: "", seen: {}, best: {}, tries: {}, done: {}, got: [], badges: [] };
  var listeners = [];

  function restore() {
    var saved = SCORM.load();
    if (saved.data) {
      try {
        var d = JSON.parse(saved.data);
        if (d && d.v === 1) S = Object.assign(S, d); /* older save format still loads */
        if (d && d.v === 2) unpack(d);
      } catch (e) {}
    }
    if (saved.location) S.at = saved.location;
    return !!S.at;
  }
  /* SCORM 1.2 allows only 4,096 characters, so saves use comma lists and a single XP total.
     Page XP is not listed: a page pays out only the first time it is marked seen. */
  function list(text) { return text ? text.split(",") : []; }
  function serialize() {
    var seenOut = {};
    Object.keys(S.seen).forEach(function (k) { seenOut[k] = S.seen[k].join(","); });
    return JSON.stringify({ v: 2, at: S.at, x: xp(), s: seenOut, b: S.best, t: S.tries, d: Object.keys(S.done).join(","),
      g: S.got.map(function (g) { return g[0]; }).filter(function (k) { return k !== "base" && k.slice(0, 2) !== "pg"; }).join(","),
      a: S.badges.join(","), l: S.lens ? 1 : 0 });
  }
  function unpack(d) {
    S.at = d.at || ""; S.best = d.b || {}; S.tries = d.t || {}; S.badges = list(d.a).filter(function (id) { return COURSE.badges.some(function (b) { return b.id === id; }); }); S.lens = d.l || 0;
    S.seen = {}; Object.keys(d.s || {}).forEach(function (k) { S.seen[k] = list(d.s[k]); });
    S.done = {}; list(d.d).forEach(function (k) { S.done[k] = 1; });
    S.got = [["base", d.x || 0]].concat(list(d.g).map(function (k) { return [k, 0]; }));
  }

  function lesson(id) { return COURSE.lessons.filter(function (l) { return l.id === id; })[0]; }
  function markSeen(lessonId, pageId) {
    var a = S.seen[lessonId] = S.seen[lessonId] || [];
    if (a.indexOf(pageId) < 0) { a.push(pageId); return true; }
    return false;
  }
  function seen(lessonId, pageId) { return (S.seen[lessonId] || []).indexOf(pageId) > -1; }
  function setDone(key) { S.done[key] = 1; }
  function isDone(key) { return !!S.done[key]; }

  function xp() { return S.got.reduce(function (t, g) { return t + g[1]; }, 0); }
  function level() {
    /* The top level has no XP target: it is earned by passing the module. */
    var x = xp(), cur = COURSE.levels[0], top = COURSE.levels[COURSE.levels.length - 1];
    if (passed()) return top;
    COURSE.levels.forEach(function (l) { if (l.xp !== null && x >= l.xp) cur = l; });
    return cur;
  }
  function nextLevel() {
    var x = xp();
    return COURSE.levels.filter(function (l) { return l.xp === null || l.xp > x; })[0] || null;
  }
  /* Each reward key pays out once, however many times an activity is replayed. */
  function award(key, amount, label) {
    if (S.got.some(function (g) { return g[0] === key; })) return 0;
    var before = level().name;
    S.got.push([key, amount]);
    notify({ type: "xp", amount: amount, label: label });
    if (level().name !== before) notify({ type: "level", name: level().name });
    return amount;
  }
  /* Only ids listed in COURSE.badges exist; anything else is ignored, including games' older ids. */
  function badge(id) {
    var b = COURSE.badges.filter(function (x) { return x.id === id; })[0];
    if (!b || S.badges.indexOf(id) > -1) return;
    S.badges.push(id);
    notify({ type: "badge", name: b.name });
  }

  function recordCheck(key, pct) {
    S.tries[key] = (S.tries[key] || 0) + 1;
    S.best[key] = Math.max(S.best[key] || 0, pct);
  }
  function best(key) { return S.best[key] || 0; }
  function tries(key) { return S.tries[key] || 0; }

  function learnPages(l) { return l.pages.filter(function (p) { return p.stage === "learn"; }); }
  function gamePages(l) { return l.pages.filter(function (p) { return p.stage === "play"; }); }
  function checkReady(l) {
    return learnPages(l).every(function (p) { return seen(l.id, p.id); }) &&
      gamePages(l).every(function (p) { return isDone(p.game); });
  }
  function lessonComplete(l) { return !!l.pages && checkReady(l) && best(l.id) >= COURSE.scoring.passing; }
  function lessonPct(l) {
    if (!l.pages) return 0;
    var n = l.pages.filter(function (p) { return seen(l.id, p.id); }).length;
    return lessonComplete(l) ? 100 : Math.min(95, Math.round(n / l.pages.length * 100));
  }
  function moduleProgress() {
    var sum = COURSE.lessons.reduce(function (t, l) { return t + lessonPct(l); }, 0);
    return {
      pct: Math.round(sum / COURSE.lessons.length),
      missions: COURSE.lessons.filter(lessonComplete).length,
      total: COURSE.lessons.length
    };
  }
  function score() {
    var w = COURSE.scoring.weights, total = 0, used = 0;
    Object.keys(w).forEach(function (k) { total += w[k] * best(k); used += w[k]; });
    return used ? Math.round(total / used) : 0;
  }
  function passed() {
    var required = Object.keys(COURSE.scoring.weights);
    return score() >= COURSE.scoring.passing && required.every(function (id) {
      var l = lesson(id); return !l || lessonComplete(l);
    });
  }

  function commit() { SCORM.save({ data: serialize(), location: S.at, score: score(), passed: passed() }); }
  function on(fn) { listeners.push(fn); }
  function notify(e) { listeners.forEach(function (f) { f(e); }); }

  return {
    S: function () { return S; }, restore: restore, serialize: serialize, markSeen: markSeen, seen: seen,
    setDone: setDone, isDone: isDone, xp: xp, level: level, nextLevel: nextLevel, award: award, badge: badge,
    recordCheck: recordCheck, best: best, tries: tries, checkReady: checkReady, lessonComplete: lessonComplete,
    learnPages: learnPages, gamePages: gamePages, moduleProgress: moduleProgress, score: score, passed: passed,
    commit: commit, on: on, lesson: lesson
  };
})();
