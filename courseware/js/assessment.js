/* Autograded Mission Check. Draws evenly across the learning outcomes, shuffles the options,
   gives feedback after each answer, and keeps the learner's best score. Retakes are unlimited. */
var Assessment = (function () {
  var el = UI.el, icon = UI.icon;

  function drawExam(l) {
    var out = [];
    l.exam.lessons.forEach(function (id) {
      var seen = {}, picks = [], bank = UI.shuffle(Progress.lesson(id).bank);
      bank.forEach(function (q) { if (picks.length < l.exam.perLesson && !seen[q.lo]) { seen[q.lo] = 1; picks.push(q); } });
      out = out.concat(picks);
    });
    return UI.shuffle(out.concat(UI.shuffle(l.bank).slice(0, l.exam.capstone)));
  }

  function draw(l) {
    if (l.exam) return drawExam(l);
    var byLo = {};
    l.bank.forEach(function (q) { (byLo[q.lo] = byLo[q.lo] || []).push(q); });
    /* Round-robin: six outcomes give one question each, three outcomes give two each. */
    var pools = UI.shuffle(Object.keys(byLo)).map(function (k) { return UI.shuffle(byLo[k]); }), out = [], n = COURSE.scoring.questionsPerCheck;
    for (var i = 0; out.length < n && pools.some(function (p) { return p[i]; }); i++) {
      pools.forEach(function (p) { if (p[i] && out.length < n) out.push(p[i]); });
    }
    return UI.shuffle(out);
  }

  function gate(ctx) {
    var l = ctx.lesson, wrap = el("div", {});
    wrap.appendChild(el("p", { class: "lead", text: "Finish these first, then come back to take the Mission Check." }));
    var items = Progress.learnPages(l).concat(Progress.gamePages(l));
    wrap.appendChild(el("ul", { class: "gate" }, items.map(function (p) {
      var ok = p.stage === "play" ? Progress.isDone(p.game) : Progress.seen(l.id, p.id);
      return el("li", {}, [icon(ok ? "check" : "info"), el("span", { class: "sr", text: ok ? "Done: " : "To do: " }),
        ok ? p.title : el("button", { class: "linkbtn", type: "button", text: p.title, onclick: function () { ctx.go(l.id, p.id); } })]);
    })));
    return wrap;
  }

  function render(ctx) {
    var l = ctx.lesson;
    if (!Progress.checkReady(l)) return gate(ctx);
    var root = el("div", {}), pass = COURSE.scoring.passing, label = l.exam ? "Module 1 Checkpoint" : "Mission Check";
    var total = l.exam ? l.exam.lessons.length * l.exam.perLesson + l.exam.capstone : COURSE.scoring.questionsPerCheck;
    var lensUsed = {};

    function intro() {
      root.textContent = "";
      root.appendChild(el("p", { class: "lead", text: l.exam ? "Fifteen questions from across Module 1. Each answer is scored right away with an explanation." : "Six questions covering every learning outcome. Each answer is scored right away with an explanation." }));
      root.appendChild(el("ul", {}, [
        el("li", { text: "Pass with " + pass + "% or higher, which means at least " + Math.ceil(total * pass / 100) + " of " + total + " correct." }),
        el("li", { text: "There is no time limit." }),
        el("li", { text: "Retake as many times as you like. New questions are drawn each time, and your best score counts." })]));
      if (Progress.tries(l.id)) root.appendChild(el("p", { html: "<strong>Your best score:</strong> " + Progress.best(l.id) + "% after " + Progress.tries(l.id) + " attempt(s)." }));
      root.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", onclick: start }, [(Progress.tries(l.id) ? "Retake the " : "Start the ") + label, icon("arrow")])]));
    }

    function start() { lensUsed = {}; run(draw(l), 0, []); }

    function run(qs, i, log) {
      root.textContent = "";
      var q = qs[i], opts = UI.shuffle(q.o), type = q.multi ? "checkbox" : "radio", name = "q" + i;
      var form = el("form", { class: "q", novalidate: true });
      var status = el("p", { class: "eyebrow", text: "Question " + (i + 1) + " of " + qs.length });
      var inputs = [], labels = [];
      var fs = el("fieldset", {}, [el("legend", { tabindex: "-1", text: q.q }),
        el("p", { class: "hint", text: q.multi ? "Select all that apply." : "Select one answer." })]);
      opts.forEach(function (o, n) {
        var id = name + "-" + n, inp = el("input", { type: type, name: name, id: id, value: String(n) }), lab = el("label", { class: "opt", for: id }, [inp, el("span", { text: o[0] })]);
        inputs.push(inp); labels.push(lab); fs.appendChild(lab);
      });
      var err = el("p", { class: "err", role: "alert" }), slot = el("div", {});
      var submit = el("button", { class: "btn", type: "submit" }, ["Submit answer"]);
      form.appendChild(fs); form.appendChild(err); form.appendChild(el("div", { class: "actions" }, [submit])); form.appendChild(slot);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var chosen = inputs.map(function (x) { return x.checked; });
        if (!chosen.some(Boolean)) { err.textContent = "Select an answer before submitting."; inputs[0].focus(); return; }
        err.textContent = "";
        var ok = opts.every(function (o, n) { return !!o[1] === chosen[n]; });
        inputs.forEach(function (x) { x.disabled = true; }); submit.hidden = true;
        var notes = [];
        opts.forEach(function (o, n) {
          var right = !!o[1];
          if (right) { labels[n].classList.add("is-right"); labels[n].querySelector("span").appendChild(el("span", { class: "tag", text: "✓ Correct answer" })); }
          else if (chosen[n]) { labels[n].classList.add("is-wrong"); labels[n].querySelector("span").appendChild(el("span", { class: "tag", text: "✗ Your choice" })); }
          if (chosen[n] || right) notes.push(o[2]);
        });
        var head = el("h2", {}, [icon(ok ? "check" : "x"), ok ? "Correct." : "Not quite."]);
        var last = i === qs.length - 1;
        var next = el("button", { class: "btn", type: "button", onclick: function () {
          log.push({ q: q.q, ok: ok });
          if (last) finish(log); else run(qs, i + 1, log);
        } }, [last ? "See my result" : "Next question", icon("arrow")]);
        slot.appendChild(el("div", { class: "fb " + (ok ? "ok" : "no") }, [head].concat(notes.map(function (t) { return el("p", { text: t }); }))));
        slot.appendChild(el("div", { class: "actions" }, [next]));
        UI.focusOn(head);
      });
      root.appendChild(status);
      if (l.exam && !q.multi) {
        var lensNote = el("span", { class: "lens-note", text: "Each lens rules out one wrong answer, once per attempt." });
        var bar = el("div", { class: "lens-bar", role: "group", "aria-label": "SEE Lenses" }, l.exam.lenses.map(function (x) {
          var b = el("button", { class: "btn ghost small", type: "button", disabled: !!lensUsed[x[0]], onclick: function () {
            var open = opts.map(function (o, n) { return n; }).filter(function (n) { return !opts[n][1] && !inputs[n].disabled; });
            if (!open.length || submit.hidden) return;
            var n = open[Math.floor(Math.random() * open.length)];
            lensUsed[x[0]] = 1; Progress.S().lens = 1; b.disabled = true;
            inputs[n].checked = false; inputs[n].disabled = true; labels[n].classList.add("ruled");
            labels[n].querySelector("span").appendChild(el("span", { class: "tag", text: "Ruled out by the " + x[1] + " Lens" }));
            UI.announce("The " + x[1] + " Lens ruled out: " + opts[n][0]);
          } }, [x[1] + " Lens"]);
          return b;
        }).concat([lensNote]));
        root.appendChild(bar);
      }
      root.appendChild(form);
      fs.querySelector("legend").focus();
    }

    function finish(log) {
      var n = log.filter(function (x) { return x.ok; }).length, pct = Math.round(n / log.length * 100), passedNow = pct >= pass;
      Progress.recordCheck(l.id, pct);
      if (passedNow) {
        Progress.award("chk" + l.id, l.exam ? l.exam.xp : 100, label); Progress.badge(l.badge);
        if (l.exam && !Object.keys(lensUsed).length) Progress.badge("nolens");
      }
      if (pct === 100) { Progress.award("per" + l.id, 50, "perfect score"); Progress.badge("perfect"); }
      Progress.commit(); ctx.refresh();
      root.textContent = "";
      var head = el("h2", { style: "margin-top:0" }, [passedNow ? label + " passed" : "Not there yet"]);
      root.appendChild(el("div", { class: "result" }, [head, el("p", { class: "big", text: pct + "%" }),
        el("p", { text: n + " of " + log.length + " correct. Your best score is " + Progress.best(l.id) + "%. Passing is " + pass + "%." })]));
      root.appendChild(el("ul", { class: "review", "aria-label": "Question review" }, log.map(function (x) {
        return el("li", {}, [icon(x.ok ? "check" : "x"), el("span", {}, [el("strong", { text: x.ok ? "Correct: " : "Review: " }), x.q])]);
      })));
      if (!passedNow) root.appendChild(el("p", { text: l.revisit + " Then try again with a new set of questions." }));
      root.appendChild(el("div", { class: "actions" }, [
        el("button", { class: passedNow ? "btn ghost" : "btn", type: "button", onclick: start }, ["Retake with new questions"]),
        passedNow ? el("button", { class: "btn", type: "button", onclick: function () { ctx.go(l.id, "debrief"); } }, [l.exam ? "See your results" : "Go to the debrief", icon("arrow")]) : null]));
      UI.focusOn(head);
    }

    intro();
    return root;
  }
  return { render: render };
})();
