/* Small DOM helpers and reusable content blocks. Lesson data files choose blocks by their "t" value.
   Only course-authored data uses html; anything a learner types is handled as plain text. */
var UI = (function () {
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (k === "html") n.innerHTML = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, "");
      else if (v !== false && v != null) n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  var PATHS = {
    check: "M4 12.5l5 5L20 6.5", x: "M6 6l12 12M18 6L6 18", lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",
    play: "M7 4l13 8-13 8z", star: "M12 3l2.8 5.9 6.2.9-4.5 4.5 1 6.4-5.5-3-5.5 3 1-6.4L3 9.8l6.2-.9z",
    arrow: "M5 12h14M13 6l6 6-6 6", back: "M19 12H5M11 6l-6 6 6 6", copy: "M9 9h11v11H9zM5 15V4h11", info: "M12 8h.01M11 12h1v5h1"
  };
  function icon(name) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", PATHS[name]); s.appendChild(p);
    return s;
  }
  function announce(msg) {
    var r = document.getElementById("live");
    r.textContent = "";
    setTimeout(function () { r.textContent = msg; }, 40);
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function focusOn(n) { n.setAttribute("tabindex", "-1"); n.focus({ preventScroll: false }); }
  function storeGet(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function storeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function copyText(text, btn) {
    function done(ok) {
      var old = btn.dataset.label || btn.textContent; btn.dataset.label = old;
      btn.textContent = ok ? "Copied" : "Select and copy the prompt above";
      announce(ok ? "Prompt copied." : "Copy is blocked here. Select the prompt text and copy it manually.");
      setTimeout(function () { btn.textContent = old; }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  }

  var blocks = {
    lead: function (b) { return el("p", { class: "lead", html: b.html }); },
    p: function (b) { return el("p", { html: b.html }); },
    h2: function (b) { return el("h2", { text: b.text }); },
    list: function (b) { return el("ul", {}, b.items.map(function (i) { return el("li", { html: i }); })); },
    numbered: function (b) { return el("ol", {}, b.items.map(function (i) { return el("li", { html: i }); })); },
    refs: function (b) { return el("ul", { class: "refs" }, b.items.map(function (i) { return el("li", { html: i }); })); },
    callout: function (b) { return el("div", { class: "callout" + (b.tone ? " " + b.tone : "") }, [el("div", { html: b.html })]); },
    memo: function (b) {
      return el("section", { class: "memo", "aria-label": "Message from " + b.from }, [
        el("div", { class: "memo-head" }, [el("span", { class: "avatar", "aria-hidden": "true", text: b.initials }),
          el("span", {}, [el("span", { class: "memo-from", text: b.from }), b.role])]),
        el("p", { html: b.html })]);
    },
    cards: function (b) {
      return el("div", { class: "cards" }, b.items.map(function (c) {
        return el("div", { class: "card" }, [el("h3", { text: c.h }), el("p", { text: c.p }),
          c.imp ? el("p", { class: "imp", html: "<strong>What to do:</strong> " + c.imp }) : null]);
      }));
    },
    terms: function (b) {
      return el("dl", { class: "terms" }, b.items.map(function (k) {
        var g = COURSE.glossary[k];
        return el("div", {}, [el("dt", { text: g[0] }), el("dd", { text: g[1] })]);
      }));
    },
    compare: function (b) {
      return el("div", { class: "compare" }, [
        el("div", {}, [el("h3", { text: b.beforeLabel || "Less targeted" }), el("p", { class: "mono", text: b.before })]),
        el("div", { class: "after" }, [el("h3", { text: b.afterLabel || "More targeted" }), el("p", { class: "mono", text: b.after })])]);
    },
    outcomes: function (b, ctx) {
      return el("div", {}, [el("h2", { text: "Learning outcomes" }), el("p", { text: "Upon completing this lesson, participants should be able to:" }),
        el("ol", {}, ctx.lesson.outcomes.map(function (o) { return el("li", { text: o }); }))]);
    },
    /* Step-through diagram; "Show all steps" exposes everything at once. */
    walk: function (b) {
      var i = 0, all = false, body = el("div", { class: "walk-body" }), count = el("span", {});
      var back = el("button", { class: "btn ghost small", type: "button", onclick: function () { i--; draw(true); } }, ["Previous step"]);
      var next = el("button", { class: "btn small", type: "button", onclick: function () { i++; draw(true); } }, ["Next step"]);
      var toggle = el("button", { class: "linkbtn", type: "button", onclick: function () { all = !all; draw(false); } }, ["Show all steps"]);
      function step(s, n) {
        var box = el("div", {}, [el("h3", { text: (n + 1) + ". " + s.h }), el("p", { text: s.p })]);
        if (s.tokens) {
          box.appendChild(el("div", { class: "demo", "aria-label": "Example tokens: " + s.tokens.join(", ") , role: "img"}, s.tokens.map(function (t) { return el("span", { class: "tok", text: t.replace(/ /g, "␣") }); })));
          box.appendChild(el("p", { text: s.note }));
        }
        return box;
      }
      function draw(say) {
        body.textContent = "";
        if (all) b.steps.forEach(function (s, n) { body.appendChild(step(s, n)); });
        else body.appendChild(step(b.steps[i], i));
        count.textContent = all ? "All " + b.steps.length + " steps" : "Step " + (i + 1) + " of " + b.steps.length;
        back.disabled = all || i === 0; next.disabled = all || i === b.steps.length - 1;
        back.hidden = next.hidden = all;
        toggle.textContent = all ? "Show one step at a time" : "Show all steps";
        if (say) announce(count.textContent + ": " + b.steps[i].h);
      }
      draw(false);
      return el("section", { class: "walk", "aria-label": b.label }, [
        el("div", { class: "walk-head" }, [el("span", { text: b.label }), count]), body,
        el("div", { class: "walk-ctl" }, [back, toggle, next])]);
    },
    /* YouTube loads only after a click, so nothing contacts YouTube before that. */
    video: function (b) {
      var stage = el("div", { class: "video-stage" });
      var start = el("button", { class: "btn gold", type: "button", onclick: function () {
        stage.textContent = "";
        stage.appendChild(el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + b.id + "?rel=0&cc_load_policy=1", title: b.title + " video", allow: "encrypted-media; picture-in-picture", allowfullscreen: true }));
      } }, [icon("play"), "Play video with captions"]);
      stage.appendChild(start);
      return el("section", { class: "video", "aria-label": "Video: " + b.title }, [stage, el("div", { class: "video-meta" }, [
        el("h3", { text: b.title }), el("p", { text: b.by + ", " + b.length + ". Optional." }),
        el("p", { html: "<strong>What it shows:</strong> " + b.summary }),
        el("p", {}, [el("a", { href: "https://www.youtube.com/watch?v=" + b.id, target: "_blank", rel: "noopener", text: "Watch on YouTube (opens in a new tab)" })])])]);
    },
    activity: function (b) {
      var id = "act-" + b.id, key = "field-" + b.id, set = b.set || ["f1", "f2", "f3", "f4"];
      var box = el("input", { type: "checkbox", id: id, onchange: function () {
        if (this.checked) { Progress.setDone(key); Progress.award(key, 15, "field activity"); }
        var all = set.every(function (f) { return Progress.isDone("field-" + f); });
        if (all) Progress.badge(b.badge || "field");
        Progress.commit();
      } });
      box.checked = Progress.isDone(key); box.disabled = box.checked;
      var copy = el("button", { class: "btn ghost small", type: "button", onclick: function () { copyText(b.prompt, copy); } }, [icon("copy"), "Copy prompt"]);
      return el("section", { class: "activity", "aria-label": b.h }, [el("h2", { text: b.h, style: "margin-top:0;font-size:1.15rem" }), el("p", { html: "<strong>Objective:</strong> " + b.goal }),
        b.scenario ? el("p", { html: "<strong>Scenario:</strong> " + b.scenario }) : null,
        b.task ? el("p", { html: "<strong>Task:</strong> " + b.task }) : null,
        b.steps ? el("ol", {}, b.steps.map(function (t) { return el("li", { text: t }); })) : null,
        b.prompt ? el("div", { class: "promptbox" }, [el("p", { text: b.prompt })]) : null, b.prompt ? el("div", { class: "actions" }, [copy]) : null,
        b.check ? el("p", { html: "<strong>Evaluate:</strong> " + b.check }) : null,
        el("label", { class: "check", for: id }, [box, "I completed this activity (+15 XP)"])]);
    },
    reflect: function (b, ctx) {
      var boxes = b.items.map(function (r) {
        var id = "ref-" + r.id, key = "aiready-note-" + r.id;
        var ta = el("textarea", { id: id, oninput: function () { storeSet(key, this.value); } });
        ta.value = storeGet(key);
        return { r: r, ta: ta, n: el("div", { class: "field" }, [el("label", { for: id, text: r.q }), ta]) };
      });
      var dl = el("button", { class: "btn ghost", type: "button", onclick: function () {
        var text = "Mission: AI Ready, Lesson " + ctx.lesson.id + " reflection notes\n\n" + boxes.map(function (x) { return x.r.q + "\n" + (x.ta.value || "(blank)"); }).join("\n\n");
        var a = el("a", { href: URL.createObjectURL(new Blob([text], { type: "text/plain" })), download: "AI-Ready-Lesson-" + ctx.lesson.id.replace(".", "-") + "-notes.txt" });
        document.body.appendChild(a); a.click(); a.remove();
      } }, ["Download my notes"]);
      return el("div", {}, boxes.map(function (x) { return x.n; }).concat([el("div", { class: "actions" }, [dl])]));
    },
    /* Era buttons filter the list; "All eras" shows everything, and every entry is plain text. */
    timeline: function (b, ctx) {
      var shown = "all", list = el("ol", { class: "tl" }), count = el("p", { class: "tl-count" });
      var seen = {};
      function pick(id, label) {
        shown = id; draw();
        Array.prototype.forEach.call(bar.children, function (x) { x.setAttribute("aria-pressed", String(x.dataset.era === id)); });
        UI.announce(count.textContent);
        if (id !== "all") {
          seen[id] = 1; Progress.setDone("era-" + id);
          if (COURSE.eras.every(function (e) { return Progress.isDone("era-" + e.id); })) { Progress.award("eras", 25, "all five eras"); Progress.badge("time"); }
          Progress.commit(); ctx.refresh();
        }
      }
      function draw() {
        list.textContent = "";
        var rows = COURSE.timeline.filter(function (t) { return shown === "all" || t.era === shown; });
        rows.forEach(function (t) {
          list.appendChild(el("li", {}, [el("span", { class: "tl-year", text: t.year }), el("h3", { text: t.h }), el("p", { text: t.p }),
            el("p", { class: "tl-why", html: "<strong>Why it matters:</strong> " + t.why })]));
        });
        count.textContent = "Showing " + rows.length + " of " + COURSE.timeline.length + " milestones.";
      }
      var bar = el("div", { class: "tl-bar", role: "group", "aria-label": "Filter by era" }, [{ id: "all", label: "All eras", span: "" }].concat(COURSE.eras).map(function (e) {
        var btn = el("button", { class: "era", type: "button", "data-era": e.id, "aria-pressed": String(e.id === "all"), onclick: function () { pick(e.id, e.label); } }, [e.label, e.span ? el("span", { text: e.span }) : null]);
        return btn;
      }));
      draw();
      return el("div", {}, [el("h2", { text: "Explore the eras" }), el("p", { text: "Pick an era, or read straight through. Explore all five for bonus XP." }), bar, count, list]);
    },
    tools: function (b) { return el("div", { class: "cards" }, b.ids.map(toolCard)); },
    lab: function (b, ctx) { return Quests[b.name](ctx); },
    quest: function (b) {
      var q = COURSE.quests.filter(function (x) { return x.id === b.id; })[0], done = Progress.isDone("q-" + q.id);
      return el("aside", { class: "quest-card", "aria-label": "Optional elective: " + q.name }, [
        el("div", {}, [el("p", { class: "eyebrow", text: done ? "Elective complete" : "Optional elective \u00b7 +60 XP" }), el("h3", { text: q.name }), el("p", { text: q.summary })]),
        el("button", { class: "btn ghost small", type: "button", onclick: function () { CourseApp.quest(q.id); } }, [done ? "Replay" : "Start", el("span", { class: "sr", text: " " + q.name }), icon("arrow")])]);
    },
    game: function (b, ctx) { return Games[b.name](ctx, b); },
    /* A long worked example: native disclosures, plus one button that copies all of it. */
    example: function (b) {
      var text = b.sections.map(function (s) { return s.h + "\n" + (s.p ? s.p + "\n" : "") + (s.items || []).map(function (i) { return "- " + i; }).join("\n"); }).join("\n\n");
      var copy = el("button", { class: "btn ghost small", type: "button", onclick: function () { copyText(text, copy); } }, [icon("copy"), "Copy the full prompt"]);
      return el("div", { class: "example" }, b.sections.map(function (s) {
        return el("details", {}, [el("summary", { text: s.h }), el("div", {}, [s.p ? el("p", { text: s.p }) : null, s.items ? el("ul", {}, s.items.map(function (i) { return el("li", { text: i }); })) : null])]);
      }).concat([el("div", { class: "actions" }, [copy])]));
    },
    /* Grade summary: best score per graded item and the weighted total sent to Canvas. */
    scores: function () {
      var w = COURSE.scoring.weights;
      var rows = Object.keys(w).map(function (id) {
        var l = Progress.lesson(id), tried = Progress.tries(id);
        return [l.id === "final" ? "Module 1 Checkpoint" : "Lesson " + l.id + ": " + l.node, tried ? Progress.best(id) + "%" : "Not taken", w[id] + "%"];
      });
      return el("div", {}, [blocks.table({ caption: "Your best scores", head: ["Graded item", "Best score", "Weight"], rows: rows }),
        el("p", { html: "<strong>Course score so far: " + Progress.score() + "%.</strong> Passing is " + COURSE.scoring.passing + "%, with every mission cleared." })]);
    },
    /* Completion statement. The name is typed by the learner for printing, and it is never stored or sent. */
    cert: function () {
      if (!Progress.passed()) return el("div", { class: "callout" }, [el("div", { html: "<p>Your completion statement appears here once every mission is cleared and your overall score is at least " + COURSE.scoring.passing + "%.</p>" })]);
      var input = el("input", { type: "text", id: "cert-name", maxlength: "80", autocomplete: "name" }), who = el("p", { class: "cert-name", text: "AI Champion" });
      input.addEventListener("input", function () { who.textContent = input.value.trim() || "AI Champion"; });
      return el("div", {}, [el("h2", { text: "Your completion statement" }),
        el("div", { class: "field no-print" }, [el("label", { for: "cert-name", text: "Name to show (not saved or sent)" }), input]),
        el("div", { class: "cert" }, [el("p", { class: "eyebrow", text: COURSE.program }), el("p", { class: "cert-title", text: "Module 1 Complete" }), who,
          el("p", { text: "has completed " + COURSE.module + " in Mission: AI Ready, covering the safe, ethical, and effective use of generative AI in higher education." }),
          el("p", { text: "Overall score: " + Progress.score() + "%" })]),
        el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", onclick: function () { window.print(); } }, ["Print or save my statement"])])]);
    },
    table: function (b) {
      return el("div", { class: "table-wrap", tabindex: "0", role: "region", "aria-label": b.caption }, [el("table", {}, [el("caption", { text: b.caption }),
        el("thead", {}, [el("tr", {}, b.head.map(function (h) { return el("th", { scope: "col", text: h }); }))]),
        el("tbody", {}, b.rows.map(function (r) { return el("tr", {}, r.map(function (c, i) { return i ? el("td", { text: c }) : el("th", { scope: "row", text: c }); })); }))])]);
    },
    /* Numbered process that stays fully visible. */
    flow: function (b) {
      return el("ol", { class: "flow", "aria-label": b.label }, b.items.map(function (x) {
        return el("li", {}, [el("strong", { text: x[0] }), el("span", { text: x[1] })]);
      }));
    },
    check: function (b, ctx) { return Assessment.render(ctx); },
    status: function (b, ctx) {
      var ok = Progress.lessonComplete(ctx.lesson);
      return el("div", { class: "fb " + (ok ? "ok" : "neutral") }, [
        el("h2", {}, [icon(ok ? "check" : "info"), ok ? "Mission cleared" : "Mission still open"]),
        el("p", { text: ok ? "Your best " + (ctx.lesson.exam ? "Module 1 Checkpoint" : "Mission Check") + " score is " + Progress.best(ctx.lesson.id) + "%. " + (ctx.lesson.exam ? "You're ready to declare your path." : "Lesson " + ctx.lesson.id + " is complete on your campus map.")
          : ctx.lesson.exam ? "Score at least " + COURSE.scoring.passing + "% on the Module 1 Checkpoint to clear this mission." : "Finish every Learn page, every game, and score at least " + COURSE.scoring.passing + "% on the Mission Check to clear this mission." })]);
    }
  };
  function toolCard(id) {
    var t = COURSE.toolkit.tools[id];
    return el("div", { class: "card tool" }, [el("h3", { text: t.name }), el("p", { text: t.p }), el("p", { class: "tool-by", text: "From: " + t.by }),
      el("p", {}, [el("a", { class: "btn ghost small", href: t.url, target: "_blank", rel: "noopener", "aria-label": "Open " + t.name + " (opens in a new tab)" }, ["Open tool", icon("arrow")])])]);
  }
  function render(block, ctx) { return blocks[block.t](block, ctx); }
  return { el: el, icon: icon, announce: announce, shuffle: shuffle, focusOn: focusOn, render: render, toolCard: toolCard, copyText: copyText };
})();
