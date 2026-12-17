/* App shell: header, sidebar, home map, page routing, focus handling, and dialogs. */
(function () {
  var el = UI.el, icon = UI.icon, cur = null; /* cur = {lesson, page} or null for Home */
  var $ = function (id) { return document.getElementById(id); };
  var toastTimer, booted = false, toolkitOpen = false, questView = null, questReturn = null;

  function built(l) { return !!l.pages; }
  function unlocked(l, i) {
    if (!built(l)) return false;
    if (COURSE.reviewCopy || !SCORM.isLive()) return true; /* reviewers and local previews open everything; students unlock in order */
    return i === 0 || Progress.lessonComplete(COURSE.lessons[i - 1]);
  }
  function nextLesson() {
    return COURSE.lessons.filter(function (l, i) { return unlocked(l, i) && !Progress.lessonComplete(l); })[0] || null;
  }

  function hud() {
    var xp = Progress.xp(), lv = Progress.level(), nx = Progress.nextLevel(), m = Progress.moduleProgress();
    var chip = $("xp"); chip.textContent = "";
    chip.appendChild(el("b", { text: xp + " XP" })); chip.append("Level: " + lv.name);
    chip.title = Progress.passed() ? "Top level reached" : nx && nx.xp !== null ? (nx.xp - xp) + " XP to " + nx.name : "Pass the module to become an AI Champion";
    var bar = $("bar"); bar.value = m.pct;
    $("bar-text").textContent = m.pct + "% of Module 1 · " + m.missions + " of " + m.total + " missions complete";
  }

  function sidebar() {
    var box = $("nav"); box.textContent = "";
    var list = el("ul", { class: "nav-list" });
    var home = el("button", { class: "nav-btn", type: "button", onclick: showHome }, [el("span", { class: "nav-num", "aria-hidden": "true", text: "⌂" }), "Campus map"]);
    if (!cur && !toolkitOpen && !questView) home.setAttribute("aria-current", "page");
    list.appendChild(el("li", {}, [home]));
    COURSE.lessons.forEach(function (l, i) {
      var open = unlocked(l, i), done = Progress.lessonComplete(l);
      var state = done ? "Complete" : open ? "Open" : built(l) ? "Locked" : "Coming in the full build";
      var btn = el("button", { class: "nav-btn", type: "button", disabled: !open, onclick: function () { go(l.id, resumePage(l)); } }, [
        el("span", { class: "nav-num", text: l.id === "final" ? "★" : l.id }),
        el("span", {}, [l.node, el("span", { class: "nav-state", text: state })])]);
      var li = el("li", {}, [btn]);
      if (cur && cur.lesson === l) li.appendChild(subnav(l));
      list.appendChild(li);
    });
    var tk = el("button", { class: "nav-btn", type: "button", onclick: showToolkit }, [el("span", { class: "nav-num", "aria-hidden": "true", text: "\u25A3" }), "Champion's Toolkit"]);
    if (toolkitOpen) tk.setAttribute("aria-current", "page");
    var sq = el("button", { class: "nav-btn", type: "button", onclick: showQuests }, [el("span", { class: "nav-num", "aria-hidden": "true", text: "\u2726" }), "Electives"]);
    if (questView === "hub") sq.setAttribute("aria-current", "page");
    var sqLi = el("li", {}, [sq]);
    if (questView) {
      sqLi.appendChild(el("ul", { class: "sub-list" }, COURSE.quests.map(function (q) {
        var b = el("button", { class: "nav-btn", type: "button", onclick: function () { showQuest(q.id); } }, [q.name]);
        if (Progress.isDone("q-" + q.id)) { b.insertBefore(el("span", { class: "sr", text: "Done: " }), b.firstChild); b.insertBefore(icon("check"), b.firstChild); }
        if (questView === q.id) b.setAttribute("aria-current", "page");
        return el("li", {}, [b]);
      })));
    }
    list.appendChild(sqLi);
    list.appendChild(el("li", {}, [tk]));
    box.appendChild(list);
  }
  function subnav(l) {
    var ul = el("ul", { class: "sub-list" }), stage = null;
    l.pages.forEach(function (p) {
      if (p.stage !== stage) {
        stage = p.stage;
        ul.appendChild(el("li", { class: "stage-label", text: (l.stageNames || {})[stage] || COURSE.stages.filter(function (s) { return s.id === stage; })[0].label }));
      }
      var seen = p.stage === "play" ? Progress.isDone(p.game) : p.stage === "check" ? Progress.best(l.id) >= COURSE.scoring.passing : Progress.seen(l.id, p.id);
      var b = el("button", { class: "nav-btn", type: "button", onclick: function () { go(l.id, p.id); } }, [p.title.replace(/^Game: /, "").replace(/^Mission briefing: .*/, "Mission briefing").replace(/^Mission Check: .*/, "Mission Check").replace(/^Debrief: .*/, "Debrief")]);
      if (seen) { b.insertBefore(el("span", { class: "sr", text: "Done: " }), b.firstChild); b.insertBefore(icon("check"), b.firstChild); }
      if (cur && cur.page === p) b.setAttribute("aria-current", "page");
      ul.appendChild(el("li", {}, [b]));
    });
    return ul;
  }
  function resumePage(l) {
    var at = (Progress.S().at || "").split("/");
    return at[0] === l.id && at[1] ? at[1] : l.pages[0].id;
  }

  function badgeShelf() {
    var S = Progress.S();
    return el("ul", { class: "badges" }, COURSE.badges.map(function (b) {
      var won = S.badges.indexOf(b.id) > -1, honors = won && b.lesson && Progress.best(b.lesson) === 100;
      return el("li", { class: won ? "won" : "" }, [el("span", { class: "seal", "aria-hidden": "true", text: b.mark }),
        el("span", {}, [el("b", { text: b.name }), won ? (honors ? "Earned with Honors." : "Earned.") : "Not yet earned. " + b.how + "."])]);
    }));
  }

  function showQuests() {
    cur = null; toolkitOpen = false; questView = "hub";
    var main = $("main"); main.textContent = "";
    var h1 = el("h1", { tabindex: "-1", text: "Electives" });
    var n = COURSE.quests.filter(function (q) { return Progress.isDone("q-" + q.id); }).length;
    var panel = el("article", { class: "panel" }, [h1,
      el("p", { class: "lead", text: "Optional labs for the curious. Each one earns bonus XP, and none of them affect your course score. Finish all five to make the Dean's List." }),
      el("p", { text: n + " of " + COURSE.quests.length + " complete." }),
      el("div", { class: "cards" }, COURSE.quests.map(function (q) {
        var done = Progress.isDone("q-" + q.id);
        return el("div", { class: "card" }, [el("p", { class: "eyebrow", text: done ? "Complete" : q.minutes + " minutes \u00b7 +60 XP" }), el("h2", { text: q.name, style: "margin-top:0;font-size:1.15rem" }), el("p", { text: q.summary }),
          el("p", { class: "tool-by", text: "Connects to: " + q.lesson }),
          el("p", {}, [el("button", { class: "btn small", type: "button", onclick: function () { showQuest(q.id); } }, [done ? "Replay" : "Start", el("span", { class: "sr", text: " " + q.name }), icon("arrow")])])]);
      })),
      el("h2", { text: "References for these labs" }),
      el("ul", { class: "refs" }, COURSE.questRefs.map(function (r) { return el("li", { html: r }); }))]);
    main.appendChild(panel);
    document.title = "Electives | " + COURSE.title;
    hud(); sidebar(); closeNav(); window.scrollTo(0, 0); h1.focus();
  }

  function showQuest(id) {
    var q = COURSE.quests.filter(function (x) { return x.id === id; })[0];
    if (cur) questReturn = { lesson: cur.lesson.id, page: cur.page.id };
    cur = null; toolkitOpen = false; questView = id;
    var main = $("main"); main.textContent = "";
    var h1 = el("h1", { tabindex: "-1", text: q.name });
    var ctx = { refresh: function () { hud(); sidebar(); } };
    var prose = el("div", { class: "prose" }, [el("p", { class: "lead", text: q.summary }), UI.render({ t: "lab", name: id }, ctx)]);
    var back = questReturn ? el("button", { class: "btn", type: "button", onclick: function () { var r = questReturn; questReturn = null; go(r.lesson, r.page); } }, [icon("back"), "Back to your lesson"]) : null;
    var pager = el("nav", { class: "pager", "aria-label": "Page" }, [el("button", { class: "btn ghost", type: "button", onclick: showQuests }, ["All Electives"]), back]);
    main.appendChild(el("article", { class: "panel" }, [el("p", { class: "eyebrow", text: "Elective \u00b7 Bonus XP \u00b7 Not graded" }), h1, prose, pager]));
    document.title = q.name + " | " + COURSE.title;
    hud(); sidebar(); closeNav(); window.scrollTo(0, 0); h1.focus();
  }

  function showToolkit() {
    cur = null; toolkitOpen = true; questView = null;
    var main = $("main"); main.textContent = "";
    var h1 = el("h1", { tabindex: "-1", text: "Champion's Toolkit" });
    var panel = el("article", { class: "panel" }, [h1,
      el("p", { class: "lead", text: "Useful tools from across the module, in one place. Each opens in a new tab on an outside website." }),
      el("div", { class: "callout gold" }, [el("div", { html: "<p>These sites are outside this course and are not reviewed for accessibility here. Use institutionally approved AI tools, and never enter student records or confidential information.</p>" })])]);
    COURSE.toolkit.groups.forEach(function (g) {
      panel.appendChild(el("h2", { text: g.h })); panel.appendChild(el("p", { text: g.note }));
      panel.appendChild(el("div", { class: "cards" }, g.ids.map(UI.toolCard)));
    });
    main.appendChild(panel);
    document.title = "Champion's Toolkit | " + COURSE.title;
    hud(); sidebar(); closeNav(); window.scrollTo(0, 0); h1.focus();
  }

  function showHome() {
    cur = null; toolkitOpen = false; questView = null; questReturn = null;
    var main = $("main"); main.textContent = "";
    var S = Progress.S(), back = !!S.at, atL = back ? Progress.lesson(S.at.split("/")[0]) : null;
    var nxt = atL && atL.pages && !Progress.lessonComplete(atL) ? atL : nextLesson();
    var won = Progress.passed();
    var h1 = el("h1", { tabindex: "-1", text: won ? "Module 1 complete, Champion. Your path is next." : back ? "Welcome back, Champion" : "Welcome to Mission: AI Ready" });
    var cta = nxt ? el("button", { class: "btn gold", type: "button", onclick: function () { go(nxt.id, resumePage(nxt)); } },
      [back ? "Continue your mission" : "Start Lesson 1.1", icon("arrow")])
      : el("button", { class: "btn gold", type: "button", onclick: function () { var a = S.at.split("/"); go(a[0], a[1]); } }, ["Review your last mission", icon("arrow")]);
    main.appendChild(el("section", { class: "hero" }, [h1,
      el("p", { text: won ? "You've cleared every mission in Module 1. Your Toolkit and Electives stay open, and you can revisit anything." : back ? "Your progress is saved. Pick up where you left off, or choose any mission you have unlocked." :
        "You are your campus's new AI Champion. Colleagues are bringing you real questions about AI, and each mission you clear opens the next stop on your campus." }), cta]));

    var pts = [[100, 45], [300, 110], [500, 45], [700, 110], [900, 45], [1100, 110]];
    var lit = COURSE.lessons.filter(Progress.lessonComplete).length;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "map-lines"); svg.setAttribute("viewBox", "0 0 1200 150"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    [[pts, ""], [pts.slice(0, lit + 1), "lit"]].forEach(function (a) {
      if (a[0].length < 2) return;
      var pl = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      pl.setAttribute("points", a[0].map(function (p) { return p.join(","); }).join(" "));
      if (a[1]) pl.setAttribute("class", a[1]);
      svg.appendChild(pl);
    });
    var nodes = el("ol", { class: "nodes" }, COURSE.lessons.map(function (l, i) {
      var open = unlocked(l, i), done = Progress.lessonComplete(l), isNext = nxt === l;
      var state = done ? "Complete" : isNext ? "Next mission" : open ? "Open" : built(l) ? "Locked" : "Locked: full build";
      var b = el("button", { class: "node" + (done ? " done" : "") + (isNext ? " next" : ""), type: "button", "aria-disabled": open ? false : "true",
        "aria-label": (l.id === "final" ? l.node + ", " + l.title : "Lesson " + l.id + ", " + l.title) + ". " + state,
        onclick: function () { if (open) go(l.id, resumePage(l)); else UI.announce(l.node + " is locked. Complete the earlier missions first."); } }, [
        el("span", { class: "dot" }, [done ? icon("check") : open ? (l.id === "final" ? "★" : l.id) : icon("lock")]),
        el("span", { class: "node-txt" }, [el("span", { class: "node-title", text: l.node, style: "display:block" }),
          el("span", { class: "node-sub", text: l.id === "final" ? "Checkpoint" : "Lesson " + l.id, style: "display:block" }),
          el("span", { class: "node-state", text: state, style: "display:block" })])]);
      return el("li", {}, [b]);
    }));
    main.appendChild(el("section", { class: "map", "aria-labelledby": "map-h" }, [el("h2", { id: "map-h", text: "Your Campus" }),
      el("div", { class: "map-wrap" }, [svg, nodes])]));

    var m = Progress.moduleProgress();
    main.appendChild(el("ul", { class: "stats" }, [
      el("li", {}, [el("strong", { text: String(Progress.xp()) }), el("span", { text: "XP earned" })]),
      el("li", {}, [el("strong", { text: Progress.level().name }), el("span", { text: "Current level" })]),
      el("li", {}, [el("strong", { text: m.missions + " of " + m.total }), el("span", { text: "Missions cleared" })]),
      el("li", {}, [el("strong", { text: Progress.score() + "%" }), el("span", { text: "Course score so far" })])]));
    main.appendChild(el("section", { class: "map", "aria-labelledby": "quest-h" }, [el("h2", { id: "quest-h", text: "Electives" }),
      el("p", { text: "Five optional labs on myths, tokens, AI detection, agents, and context. Earn bonus XP, and finish all five to make the Dean's List." }),
      el("div", { class: "actions" }, [el("button", { class: "btn ghost", type: "button", onclick: showQuests }, ["Browse Electives", icon("arrow")])])]));
    main.appendChild(el("section", { class: "map", "aria-labelledby": "badge-h" }, [el("h2", { id: "badge-h", text: "Academic Honors" }), badgeShelf()]));
    main.appendChild(el("p", { style: "font-size:.85rem;color:var(--muted)", text: COURSE.footer }));
    document.title = COURSE.title + ": Campus map";
    Progress.commit(); hud(); sidebar(); closeNav();
    window.scrollTo(0, 0);
    if (booted) h1.focus();
    booted = true; /* on first load, focus stays at the top so keyboard users reach the skip link */
  }

  function go(lessonId, pageId) {
    var l = Progress.lesson(lessonId), p = l.pages.filter(function (x) { return x.id === pageId; })[0] || l.pages[0];
    cur = { lesson: l, page: p }; toolkitOpen = false; questView = null;
    if (Progress.markSeen(l.id, p.id) && (p.stage === "learn" || p.stage === "briefing")) Progress.award("pg" + l.id + p.id, 10, "page viewed");
    Progress.S().at = l.id + "/" + p.id;

    var main = $("main"); main.textContent = "";
    var panel = el("article", { class: "panel" });
    var names = l.stageNames || {};
    var used = COURSE.stages.filter(function (s) { return l.pages.some(function (x) { return x.stage === s.id; }); });
    var order = used.map(function (s) { return s.id; }), idx = order.indexOf(p.stage);
    panel.appendChild(el("ol", { class: "stepper", "aria-label": "Lesson stages" }, used.map(function (s, i) {
      return el("li", { class: i < idx ? "done" : "", "aria-current": i === idx ? "step" : false, text: names[s.id] || s.label });
    })));
    panel.appendChild(el("p", { class: "eyebrow", text: l.id === "final" ? "Checkpoint · Module 1" : "Lesson " + l.id + " · " + l.node }));
    var h1 = el("h1", { tabindex: "-1", text: p.title });
    panel.appendChild(h1);
    var ctx = { lesson: l, page: p, go: go, refresh: function () { hud(); sidebar(); } };
    var prose = el("div", { class: "prose" });
    p.blocks.forEach(function (b) { prose.appendChild(UI.render(b, ctx)); });
    panel.appendChild(prose);

    var i = l.pages.indexOf(p), prev = l.pages[i - 1], next = l.pages[i + 1];
    var pager = el("nav", { class: "pager", "aria-label": "Page" });
    if (prev) pager.appendChild(el("button", { class: "btn ghost", type: "button", onclick: function () { go(l.id, prev.id); } }, [icon("back"), "Back"]));
    pager.appendChild(next ? el("button", { class: "btn", type: "button", onclick: function () { go(l.id, next.id); } }, ["Next", icon("arrow")])
      : el("button", { class: "btn", type: "button", onclick: showHome }, ["Back to the campus map", icon("arrow")]));
    panel.appendChild(pager);
    main.appendChild(panel);

    document.title = p.title + " | " + COURSE.title;
    Progress.commit(); hud(); sidebar(); closeNav();
    window.scrollTo(0, 0); h1.focus();
  }

  function closeNav() { $("side").classList.remove("open"); $("side-toggle").setAttribute("aria-expanded", "false"); }

  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3200);
  }
  var queue = [];
  Progress.on(function (e) {
    var msg = e.type === "xp" ? "+" + e.amount + " XP: " + e.label : e.type === "badge" ? "Awarded: " + e.name : "Level up: " + e.name;
    if (e.type === "xp" && e.label === "page viewed") { hud(); return; }
    queue.push(msg);
    clearTimeout(queue.timer);
    queue.timer = setTimeout(function () { var all = queue.join(" · "); queue.length = 0; toast(all); UI.announce(all); }, 60);
  });

  function buildDialogs() {
    var g = $("glossary-body"); g.textContent = "";
    g.appendChild(el("dl", { class: "terms" }, Object.keys(COURSE.glossary).map(function (k) {
      return el("div", {}, [el("dt", { text: COURSE.glossary[k][0] }), el("dd", { text: COURSE.glossary[k][1] })]);
    })));
    var reset = $("reset");
    if (reset) {
      reset.hidden = SCORM.isLive();
      reset.onclick = function () { SCORM.clearPreview(); location.reload(); };
    }
    ["glossary", "help"].forEach(function (id) {
      var d = $(id);
      $("open-" + id).onclick = function () { d.showModal(); };
      d.querySelector("[data-close]").onclick = function () { d.close(); };
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    });
  }

  function start() {
    var live = SCORM.init();
    Progress.restore();
    $("preview-note").hidden = live && !COURSE.reviewCopy;
    if (COURSE.reviewCopy) $("preview-note").textContent = live ? "Review copy: all lessons are open. Scores still report to the LMS." : "Review copy: all lessons are open. Progress is saved in this browser only.";
    else if (!live) $("preview-note").textContent = "Free web edition: every lesson is open. Your progress saves in this browser only, and nothing is sent anywhere.";
    $("side-toggle").onclick = function () {
      var open = $("side").classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
    };
    buildDialogs();
    showHome();
  }
  window.CourseApp = { go: go, home: showHome, quest: showQuest, quests: showQuests };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
