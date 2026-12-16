/* Reusable game engines. Each takes lesson data and needs only keyboard or pointer activation.
   Games pay XP only; they never change the course score. */
var Games = (function () {
  var el = UI.el, icon = UI.icon;

  function top(label, right) { return el("div", { class: "game-top" }, [el("span", { text: label }), right]); }

  /* Next Token: pick a likely token, see illustrative odds, and watch a citation assemble itself. */
  function nextToken(ctx) {
    var d = ctx.lesson.nextToken, round = 0, hits = 0;
    var right = el("span", {}), body = el("div", { class: "game-body" });
    function tally() { right.textContent = ""; right.append("Round " + Math.min(round + 1, d.rounds.length) + " of " + d.rounds.length + " · Plausible picks: "); right.appendChild(el("b", { text: String(hits) })); }

    function screen(text, added) {
      var s = el("div", { class: "screen" }, [el("span", { class: "label", text: "Prompt" }), d.prompt]);
      s.appendChild(el("span", { class: "label", style: "margin-top:.5rem", text: "Model output so far" }));
      s.appendChild(document.createTextNode(text + " "));
      if (added) s.appendChild(el("span", { class: "new", text: added }));
      return s;
    }
    function drawRound() {
      var r = d.rounds[round]; tally(); body.textContent = "";
      body.appendChild(screen(r.text));
      var heading = el("h2", { text: "Which token comes next?", style: "margin-top:1rem;font-size:1.1rem" });
      body.appendChild(heading);
      var choices = el("div", { class: "choices", role: "group", "aria-label": "Candidate tokens" });
      UI.shuffle(r.options).forEach(function (o) {
        choices.appendChild(el("button", { class: "tokbtn", type: "button", text: o[0], onclick: function () { reveal(o[0], choices); } }));
      });
      body.appendChild(choices);
    }
    function reveal(choice, choices) {
      var r = d.rounds[round], good = r.accept.indexOf(choice) > -1;
      if (good) hits++;
      tally();
      Array.prototype.forEach.call(choices.children, function (b) { b.disabled = true; if (b.textContent === choice) b.classList.add("picked"); });
      var bars = el("ul", { class: "bars", "aria-label": "Illustrative probabilities" }, r.options.map(function (o) {
        return el("li", {}, [el("span", { class: "mono" + (o[0] === choice ? " mine" : ""), text: o[0] }),
          el("span", { class: "bar", "aria-hidden": "true" }, [el("span", { class: "fill", style: "width:" + o[1] + "%" })]),
          el("span", { text: o[1] + "%" })]);
      }));
      var fb = el("div", { class: "fb " + (good ? "ok" : "no") }, [
        el("h3", {}, [icon(good ? "check" : "x"), good ? "Plausible pick." : "Unlikely pick."]),
        el("p", { text: "The process selected “" + r.pick + "”. " + r.why }),
        el("p", { style: "font-size:.9rem", text: "Percentages are invented for teaching. Words stand in for tokens to keep this simple." })]);
      var last = round === d.rounds.length - 1;
      var go = el("button", { class: "btn", type: "button", onclick: function () {
        round++; if (last) finish(); else { drawRound(); UI.focusOn(body.querySelector("h2")); }
      } }, [last ? "See the finished output" : "Add the token and continue", icon("arrow")]);
      body.appendChild(bars); body.appendChild(fb); body.appendChild(el("div", { class: "actions" }, [go]));
      UI.announce((good ? "Plausible pick. " : "Unlikely pick. ") + "The process selected " + r.pick + ". " + r.why);
      go.focus();
    }
    function finish() {
      tally(); body.textContent = "";
      body.appendChild(screen("", d.finish));
      var h = el("h2", { text: "It looks real. Is it?", style: "margin-top:1rem;font-size:1.25rem" });
      body.appendChild(h);
      body.appendChild(el("p", { text: d.moral }));
      body.appendChild(el("p", { html: "<strong>Note:</strong> This citation is invented for this exercise." }));
      Progress.setDone("nt");
      Progress.award("nt", 40 + hits * 10, "Next Token");
      Progress.badge("token");
      Progress.commit();
      ctx.refresh();
      body.appendChild(el("div", { class: "actions" }, [
        el("button", { class: "btn ghost", type: "button", onclick: function () { round = 0; hits = 0; drawRound(); UI.focusOn(body.querySelector("h2")); } }, ["Play again"])]));
      UI.focusOn(h);
    }
    drawRound();
    return el("section", { class: "game", "aria-label": "Next Token game" }, [top("Next Token", right), body]);
  }

  /* Hallucination Hunt: classify every sentence, submit, and fix what is left. */
  function hunt(ctx, b) {
    var d = ctx.lesson[(b && b.data) || "hunt"], attempts = 0, solved = false, picks = {};
    var right = el("span", {}), body = el("div", { class: "game-body" }), err = el("p", { class: "err", role: "alert" });
    var list = el("ol", { class: "audit" });
    var rows = d.items.map(function (it, i) {
      var name = "hunt-" + i, verdict = el("div", { class: "verdict" });
      var chips = el("div", { class: "chips" }, d.labels.map(function (l) {
        return el("label", { class: "chip" }, [el("input", { type: "radio", name: name, value: l[0], onchange: function () { picks[i] = l[0]; } }), el("span", { text: l[1] })]);
      }));
      var rec = null;
      if (it.rec) {
        var out = el("p", { class: "record", role: "status" });
        var look = el("button", { class: "btn ghost small", type: "button", onclick: function () { out.textContent = "Record check: " + it.rec; look.disabled = true; } }, ["Check the record", el("span", { class: "sr", text: " for citation " + (i + 1) })]);
        rec = el("div", {}, [el("div", { class: "actions", style: "margin-top:.45rem" }, [look]), out]);
      }
      var li = el("li", {}, [el("fieldset", {}, [el("legend", { text: (i + 1) + ". " + it.s }), rec, chips]), verdict]);
      list.appendChild(li);
      return { li: li, verdict: verdict, it: it, chips: chips };
    });
    function tally(n) { right.textContent = ""; right.append(d.unit + " cleared: "); right.appendChild(el("b", { text: n + " of " + d.items.length })); }
    tally(0);
    var submit = el("button", { class: "btn", type: "button", onclick: grade }, ["Submit my audit"]);
    var result = el("div", {});
    function grade() {
      var missing = rows.filter(function (r, i) { return !picks[i]; }).length;
      if (missing) { err.textContent = "Label every sentence before submitting. " + missing + " still need a label."; return; }
      err.textContent = ""; attempts++;
      var n = 0;
      rows.forEach(function (r, i) {
        var ok = picks[i] === r.it.a; if (ok) n++;
        r.li.className = ok ? "right" : "wrong";
        r.verdict.textContent = "";
        r.verdict.appendChild(el("strong", { text: ok ? "✓ Correct. " : "✗ Not yet. " }));
        r.verdict.append(ok ? r.it.why : r.it.hint);
        Array.prototype.forEach.call(r.chips.querySelectorAll("input"), function (x) { x.disabled = ok; });
      });
      tally(n);
      result.textContent = "";
      if (n === rows.length) {
        solved = true; submit.hidden = true;
        var first = attempts === 1;
        Progress.setDone(d.key);
        Progress.award(d.key, first ? 80 : 50, d.name);
        if (first) Progress.badge(d.badge);
        Progress.commit(); ctx.refresh();
        var h = el("h2", {}, [icon("check"), d.doneHead]);
        result.appendChild(el("div", { class: "fb ok" }, [h, el("p", { text: (first ? "First try! " : "") + d.doneText })]));
        UI.focusOn(h);
      } else {
        var h2 = el("h2", {}, [icon("info"), n + " of " + rows.length + " correct."]);
        result.appendChild(el("div", { class: "fb neutral" }, [h2, el("p", { text: "Use the hints, change your labels, and submit again." })]));
        submit.textContent = "Submit again";
        UI.focusOn(h2);
      }
    }
    body.appendChild(el("p", { html: d.intro }));
    body.appendChild(list); body.appendChild(err); body.appendChild(el("div", { class: "actions" }, [submit])); body.appendChild(result);
    return el("section", { class: "game", "aria-label": d.name + " game" }, [top(d.name, right), body]);
  }

  /* Imitation Game: question two hidden players, then decide which one is the machine. */
  function imitation(ctx) {
    var body = el("div", { class: "game-body" }), right = el("span", {});
    function start() {
      var botIs = Math.random() < 0.5 ? "A" : "B", asked = 0, qs = COURSE.imitation;
      body.textContent = ""; right.textContent = "Questions asked: 0";
      var log = el("div", { class: "chat", role: "log", "aria-live": "polite", "aria-label": "Interview transcript", tabindex: "0" });
      var ask = el("div", { class: "choices wide", role: "group", "aria-label": "Questions to ask" });
      var verdict = el("div", { hidden: true });
      function line(who, text, cls) { log.appendChild(el("p", { class: "msg " + cls }, [el("strong", { text: who + ": " }), text])); log.scrollTop = log.scrollHeight; }
      qs.forEach(function (q) {
        var b = el("button", { class: "qbtn", type: "button", text: q.q, onclick: function () {
          b.disabled = true; asked++; right.textContent = "Questions asked: " + asked;
          line("You", q.q, "me");
          line("Player A", botIs === "A" ? q.bot : q.human, "them");
          line("Player B", botIs === "B" ? q.bot : q.human, "them");
          if (asked >= 2) verdict.hidden = false;
        } });
        ask.appendChild(b);
      });
      function call(pick) {
        var ok = pick === botIs;
        Array.prototype.forEach.call(ask.children, function (x) { x.disabled = true; });
        verdict.textContent = "";
        var h = el("h3", {}, [icon(ok ? "check" : "x"), ok ? "You caught the machine." : "Fooled this time."]);
        verdict.appendChild(el("div", { class: "fb " + (ok ? "ok" : "no") }, [h,
          el("p", { text: "Player " + botIs + " was the ELIZA-style program. It never answered a question. It turned each one back on you using a template, while the person gave specific, personal, imperfect answers." }),
          el("p", { text: "This machine is easy to catch. A modern LLM would answer every one of these fluently, which makes the test far harder and raises a deeper question: does fluent conversation prove understanding?" })]));
        Progress.setDone("im");
        Progress.award("im", ok ? 30 : 15, "Imitation Game");
        if (ok) Progress.badge("judge");
        Progress.commit(); ctx.refresh();
        verdict.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn ghost", type: "button", onclick: function () { start(); body.querySelector(".qbtn").focus(); } }, ["Play again with shuffled players"])]));
        UI.focusOn(h);
      }
      verdict.appendChild(el("h3", { text: "Make your call: which player is the machine?", style: "margin-top:.9rem" }));
      verdict.appendChild(el("div", { class: "actions" }, [
        el("button", { class: "btn", type: "button", onclick: function () { call("A"); } }, ["Player A is the machine"]),
        el("button", { class: "btn", type: "button", onclick: function () { call("B"); } }, ["Player B is the machine"])]));
      body.appendChild(el("p", { text: "Ask at least two questions." }));
      body.appendChild(ask); body.appendChild(log); body.appendChild(verdict);
    }
    start();
    return el("section", { class: "game", "aria-label": "Imitation Game" }, [top("The Imitation Game", right), body]);
  }

  /* ELIZA-style chat. Rules live in data/history.js. Replies use textContent, and nothing typed is stored or sent. */
  function eliza(ctx) {
    var E = COURSE.eliza, sent = 0, turn = {};
    var log = el("div", { class: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with ELIZA", tabindex: "0" });
    var showRule = el("input", { type: "checkbox", id: "show-rule" });
    function reflect(t) { return t.split(/\s+/).map(function (w) { var k = w.toLowerCase(); return E.reflect[k] || w; }).join(" "); }
    function reply(text) {
      if (new RegExp(E.safety, "i").test(text)) return { say: E.safetyReply, rule: "Safety message" };
      for (var i = 0; i < E.rules.length; i++) {
        var r = E.rules[i], m = text.match(new RegExp(r.re, "i"));
        if (m) {
          var n = turn[i] = (turn[i] || 0) + 1, out = r.say[(n - 1) % r.say.length];
          return { say: out.replace("$1", reflect((m[1] || "").replace(/[.!?]+\s*$/, ""))), rule: r.name };
        }
      }
      turn.f = (turn.f || 0) + 1;
      return { say: E.fallback[(turn.f - 1) % E.fallback.length], rule: "No keyword found, so a stock phrase" };
    }
    function add(who, text, cls, rule) {
      var p = el("p", { class: "msg " + cls }, [el("strong", { text: who + ": " }), text]);
      if (rule) p.appendChild(el("span", { class: "rule", text: "Rule used: " + rule }));
      log.appendChild(p); log.scrollTop = log.scrollHeight;
    }
    function send(text) {
      text = text.trim().slice(0, 200);
      if (!text) return;
      add("You", text, "me");
      var r = reply(text);
      add("ELIZA", r.say, "them", r.rule);
      sent++;
      if (sent === 3) { Progress.setDone("ez"); Progress.award("ez", 20, "ELIZA chat"); Progress.commit(); ctx.refresh(); }
    }
    add("ELIZA", E.greeting, "them");
    var input = el("input", { type: "text", id: "eliza-in", maxlength: "200", autocomplete: "off" });
    var form = el("form", { class: "chat-form", onsubmit: function (e) { e.preventDefault(); send(input.value); input.value = ""; input.focus(); } }, [
      el("label", { for: "eliza-in", text: "Your message" }), el("div", { class: "chat-row" }, [input, el("button", { class: "btn", type: "submit" }, ["Send"])])]);
    var starters = el("div", { class: "actions", role: "group", "aria-label": "Sample messages" }, E.starters.map(function (t) {
      return el("button", { class: "btn ghost small", type: "button", text: t, onclick: function () { send(t); } });
    }));
    showRule.addEventListener("change", function () { log.classList.toggle("show-rules", showRule.checked); });
    return el("section", { class: "game", "aria-label": "ELIZA-style chat" }, [top("ELIZA-style chat", el("span", { text: "Bonus: send 3 messages" })), el("div", { class: "game-body" }, [
      el("p", { class: "callout gold", style: "display:block", html: "This is a historical demonstration, not support or advice. Please don't share personal information. Nothing you type is saved or sent anywhere." }),
      log, starters, form,
      el("label", { class: "show-rule", for: "show-rule" }, [showRule, "Reveal the trick: show which rule produced each reply"])])]);
  }

  /* Branching tabletop. Each node offers choices; a choice can change which node comes next. */
  function branch(ctx, b) {
    var d = ctx.lesson[b.data], body = el("div", { class: "game-body" }), right = el("span", {});
    var good, steps, trail, tally = d.tally || "Safe calls";
    function begin() { good = 0; steps = 0; trail = []; show(d.start, false); }
    function show(id, focus) {
      var n = d.nodes[id]; body.textContent = "";
      right.textContent = n.step + " \u00b7 " + tally + ": " + good;
      var scene = el("div", { class: "memo", tabindex: "-1" }, [el("p", { class: "eyebrow", text: n.step }), el("p", { html: n.scene, style: "margin-top:0" })]);
      var heading = el("h2", { text: n.ask, style: "margin-top:1rem;font-size:1.12rem" });
      var grid = el("div", { class: "choices stack", role: "group", "aria-label": "Your options" }), out = el("div", {});
      UI.shuffle(n.choices).forEach(function (c) {
        grid.appendChild(el("button", { class: "qbtn", type: "button", text: c.t, onclick: function () {
          Array.prototype.forEach.call(grid.children, function (x) { x.disabled = true; });
          this.classList.add("picked");
          steps++; if (c.best) good++;
          trail.push({ step: n.step, ok: !!c.best });
          right.textContent = n.step + " \u00b7 " + tally + ": " + good;
          var h = el("h3", {}, [icon(c.best ? "check" : "x"), c.best ? "Good call." : "That made things harder."]);
          out.appendChild(el("div", { class: "fb " + (c.best ? "ok" : "no") }, [h, el("p", { text: c.fb })]));
          var go = el("button", { class: "btn", type: "button", onclick: function () { if (c.next) show(c.next, true); else finish(); } }, [c.next ? "Continue" : "See the debrief", icon("arrow")]);
          out.appendChild(el("div", { class: "actions" }, [go]));
          UI.announce((c.best ? "Good call. " : "That made things harder. ") + c.fb);
          go.focus();
        } }));
      });
      body.appendChild(scene); body.appendChild(heading); body.appendChild(grid); body.appendChild(out);
      if (focus) heading.setAttribute("tabindex", "-1"), heading.focus();
    }
    function finish() {
      body.textContent = "";
      var perfect = good === steps;
      Progress.setDone(d.key);
      Progress.award(d.key, 40 + good * 10, d.name);
      if (perfect) Progress.badge(d.badge);
      Progress.commit(); ctx.refresh();
      var h = el("h2", { text: d.debrief || "Tabletop debrief", style: "margin-top:0", tabindex: "-1" });
      body.appendChild(h);
      body.appendChild(el("p", { text: good + " of " + steps + (d.sum || " decisions kept people and evidence safe.") }));
      body.appendChild(el("ul", { class: "review" }, trail.map(function (t) {
        return el("li", {}, [icon(t.ok ? "check" : "x"), el("span", {}, [el("strong", { text: (t.ok ? (d.okLabel || "Safe: ") : "Revisit: ") }), t.step])]);
      })));
      body.appendChild(el("p", { text: d.moral }));
      body.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn ghost", type: "button", onclick: function () { begin(); body.querySelector("h2").setAttribute("tabindex", "-1"); body.querySelector("h2").focus(); } }, ["Run it again"])]));
      h.focus();
    }
    begin();
    return el("section", { class: "game", "aria-label": d.name + " game" }, [top(d.name, right), body]);
  }

  /* Prompt Forge: pick a brief, then choose the strongest line for each part of the Five S Model.
     A weak pick explains why and lets the learner try again. */
  function forge(ctx, b) {
    var d = ctx.lesson[b.data], body = el("div", { class: "game-body" }), right = el("span", {});
    var w = Object.assign({ pick: "Which prompt do you want to rescue?", soFar: "Your prompt so far", finish: "See the finished prompt", done: "Prompt rescued", copy: "Copy prompt", again: "Rescue another prompt" }, d.words);
    function choose(focus) {
      body.textContent = ""; right.textContent = "Choose a brief";
      var h = el("h2", { text: w.pick, style: "margin-top:0;font-size:1.12rem", tabindex: "-1" });
      body.appendChild(h);
      body.appendChild(el("div", { class: "choices stack", role: "group", "aria-label": "Briefs" }, d.briefs.map(function (br) {
        return el("button", { class: "qbtn", type: "button", onclick: function () { run(br); } }, [br.label + ": \u201c" + br.weak + "\u201d"]);
      })));
      if (focus) h.focus();
    }
    function run(br) {
      var i = 0, clean = 0, parts = [];
      function screen() {
        return el("div", { class: "screen" }, [el("span", { class: "label", text: w.soFar }), parts.length ? parts.join(" ") : "(empty)"]);
      }
      function step() {
        var s = br.steps[i], name = d.parts[i], missed = false;
        body.textContent = ""; right.textContent = "Part " + (i + 1) + " of " + d.parts.length + " \u00b7 " + name.h;
        var h = el("h2", { text: name.h, style: "margin-top:.9rem;font-size:1.12rem", tabindex: "-1" });
        var grid = el("div", { class: "choices stack", role: "group", "aria-label": "Possible lines" }), out = el("div", {});
        body.appendChild(screen()); body.appendChild(h); body.appendChild(el("p", { text: name.ask })); body.appendChild(grid); body.appendChild(out);
        UI.shuffle(s).forEach(function (o) {
          grid.appendChild(el("button", { class: "qbtn", type: "button", text: o[0], onclick: function () {
            var btn = this; out.textContent = "";
            if (o[1]) {
              Array.prototype.forEach.call(grid.children, function (x) { x.disabled = true; });
              btn.classList.add("picked");
              if (!missed) clean++;
              parts.push(o[0]);
              var ok = el("h3", {}, [icon("check"), "Strong choice."]);
              out.appendChild(el("div", { class: "fb ok" }, [ok, el("p", { text: o[2] })]));
              var last = i === br.steps.length - 1;
              var go = el("button", { class: "btn", type: "button", onclick: function () { i++; if (last) end(); else step(); } }, [last ? w.finish : "Add it and continue", icon("arrow")]);
              out.appendChild(el("div", { class: "actions" }, [go]));
              UI.announce("Strong choice. " + o[2]); go.focus();
            } else {
              missed = true; btn.disabled = true;
              out.appendChild(el("div", { class: "fb no" }, [el("h3", {}, [icon("x"), "Try another line."]), el("p", { text: o[2] })]));
              UI.announce("Try another line. " + o[2]);
            }
          } }));
        });
        if (i) h.focus();
      }
      function end() {
        body.textContent = ""; right.textContent = "Finished";
        var perfect = clean === d.parts.length, full = parts.join(" ");
        Progress.setDone(d.key); Progress.award(d.key, 40 + clean * 10, d.name);
        if (perfect) Progress.badge(d.badge);
        Progress.commit(); ctx.refresh();
        var h = el("h2", { text: w.done, style: "margin-top:0", tabindex: "-1" });
        var copy = el("button", { class: "btn ghost", type: "button", onclick: function () { UI.copyText(full, copy); } }, [icon("copy"), w.copy]);
        body.appendChild(h);
        body.appendChild(el("p", { text: clean + " of " + d.parts.length + " parts on the first try." }));
        body.appendChild(el("div", { class: "compare" }, [
          el("div", {}, [el("h3", { text: "Before" }), el("p", { class: "mono", text: br.weak })]),
          el("div", { class: "after" }, [el("h3", { text: "After" }), el("p", { class: "mono", text: full })])]));
        body.appendChild(el("p", { text: d.moral }));
        body.appendChild(el("div", { class: "actions" }, [copy, el("button", { class: "btn ghost", type: "button", onclick: function () { choose(true); } }, [w.again])]));
        h.focus();
      }
      step();
    }
    choose(false);
    return el("section", { class: "game", "aria-label": d.name + " game" }, [top(d.name, right), body]);
  }

  /* Sequencing without dragging: at each rung, choose what comes next from the steps remaining. */
  function climb(ctx, b) {
    var d = ctx.lesson[b.data], body = el("div", { class: "game-body" }), right = el("span", {});
    var placed, misses;
    function begin() { placed = []; misses = 0; rung(false); }
    function ladder() {
      if (!placed.length) return el("p", { text: "Your climb starts here." });
      return el("ol", { class: "ladder", "aria-label": "Steps placed so far" }, placed.map(function (s) { return el("li", {}, [el("strong", { text: s[0] }), el("span", { text: s[1] })]); }));
    }
    function rung(focus) {
      var n = placed.length, rest = d.steps.slice(n);
      body.textContent = ""; right.textContent = "Step " + (n + 1) + " of " + d.steps.length;
      var h = el("h2", { text: "Which step comes next?", style: "margin-top:.9rem;font-size:1.12rem", tabindex: "-1" }), out = el("div", {});
      var grid = el("div", { class: "choices wide", role: "group", "aria-label": "Remaining steps" });
      UI.shuffle(rest).forEach(function (s) {
        grid.appendChild(el("button", { class: "qbtn", type: "button", text: s[0], onclick: function () {
          var btn = this; out.textContent = "";
          if (s === d.steps[n]) {
            placed.push(s);
            UI.announce("Correct. Step " + (n + 1) + " is " + s[0] + ".");
            if (placed.length === d.steps.length) end(); else rung(true);
          } else {
            misses++; btn.disabled = true;
            var msg = "Not yet. " + s[0] + " comes later. " + d.hints[n];
            out.appendChild(el("div", { class: "fb no" }, [el("h3", {}, [icon("x"), "Not yet."]), el("p", { text: s[0] + " comes later. " + d.hints[n] })]));
            UI.announce(msg);
          }
        } }));
      });
      body.appendChild(ladder()); body.appendChild(h); body.appendChild(grid); body.appendChild(out);
      if (focus) h.focus();
    }
    function end() {
      body.textContent = ""; right.textContent = "Top of the climb";
      Progress.setDone(d.key); Progress.award(d.key, misses ? 50 : 80, d.name);
      if (!misses) Progress.badge(d.badge);
      Progress.commit(); ctx.refresh();
      var h = el("h2", { text: d.doneHead, style: "margin-top:0", tabindex: "-1" });
      body.appendChild(h); body.appendChild(ladder());
      body.appendChild(el("p", { text: (misses ? misses + " missteps along the way. " : "No missteps! ") + d.moral }));
      body.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn ghost", type: "button", onclick: function () { begin(); body.querySelector("h2").focus(); } }, ["Climb again"])]));
      h.focus();
    }
    begin();
    return el("section", { class: "game", "aria-label": d.name + " game" }, [top(d.name, right), body]);
  }

  return { nextToken: nextToken, hunt: hunt, imitation: imitation, eliza: eliza, branch: branch, forge: forge, climb: climb };
})();
