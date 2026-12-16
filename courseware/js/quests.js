/* Elective engines. Everything here is keyboard-operable and pays XP only.
   Learner text is read as plain text, never stored, and never sent anywhere. */
var Quests = (function () {
  var el = UI.el, icon = UI.icon;

  function complete(id, ctx) {
    var q = COURSE.quests.filter(function (x) { return x.id === id; })[0];
    Progress.setDone("q-" + id);
    Progress.award("q-" + id, 60, q.name);
    Progress.badge(q.badge);
    if (COURSE.quests.every(function (x) { return Progress.isDone("q-" + x.id); })) Progress.badge("champ");
    Progress.commit(); ctx.refresh();
  }
  function h2(t) { return el("h2", { text: t }); }
  function p(t) { return el("p", { html: t }); }
  function callout(html, tone) { return el("div", { class: "callout" + (tone ? " " + tone : "") }, [el("div", { html: "<p>" + html + "</p>" })]); }
  function frame(label, right, kids) { return el("section", { class: "game", "aria-label": label }, [el("div", { class: "game-top" }, [el("span", { text: label }), right]), el("div", { class: "game-body" }, kids)]); }
  function done(text) {
    var h = el("h2", {}, [icon("check"), "Elective complete."]);
    return { h: h, box: el("div", { class: "fb ok" }, [h, el("p", { text: text })]) };
  }

  /* Short ungraded quiz with teaching feedback. */
  function quiz(items, onDone) {
    var root = el("div", {}), order = UI.shuffle(items), i = 0, right = 0;
    function show() {
      root.textContent = "";
      var q = order[i], opts = UI.shuffle(q.o), name = "lab-q" + i, slot = el("div", {});
      var fs = el("fieldset", {}, [el("legend", { tabindex: "-1", text: q.q })]);
      var form = el("form", { class: "q" }, [fs]);
      var err = el("p", { class: "err", role: "alert" });
      var inputs = opts.map(function (o, n) {
        var id = name + "-" + n, inp = el("input", { type: "radio", name: name, id: id });
        fs.appendChild(el("label", { class: "opt", for: id }, [inp, el("span", { text: o[0] })]));
        return inp;
      });
      var submit = el("button", { class: "btn", type: "submit" }, ["Check answer"]);
      form.appendChild(err); form.appendChild(el("div", { class: "actions" }, [submit])); form.appendChild(slot);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var n = inputs.map(function (x) { return x.checked; }).indexOf(true);
        if (n < 0) { err.textContent = "Select an answer first."; inputs[0].focus(); return; }
        err.textContent = ""; inputs.forEach(function (x) { x.disabled = true; }); submit.hidden = true;
        var ok = !!opts[n][1]; if (ok) right++;
        var best = opts.filter(function (o) { return o[1]; })[0];
        var head = el("h3", {}, [icon(ok ? "check" : "x"), ok ? "Correct." : "Not quite."]);
        var kids = [head, el("p", { text: opts[n][2] })];
        if (!ok) kids.push(el("p", { text: "Best answer: " + best[0] }));
        slot.appendChild(el("div", { class: "fb " + (ok ? "ok" : "no") }, kids));
        var last = i === order.length - 1;
        slot.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", onclick: function () { if (last) onDone(right, order.length, root); else { i++; show(); } } }, [last ? "Finish" : "Next question", icon("arrow")])]));
        UI.focusOn(head);
      });
      root.appendChild(el("p", { class: "eyebrow", text: "Question " + (i + 1) + " of " + order.length }));
      root.appendChild(form);
      if (i) fs.querySelector("legend").focus();
    }
    show();
    return root;
  }

  /* Pick-one sorting round used by Context Lab and Agent Academy. */
  function sorter(cases, labels, render, onDone) {
    var i = 0, right = 0, order = UI.shuffle(cases), box = el("div", {});
    function show() {
      box.textContent = "";
      var c = order[i], head = el("p", { class: "lead", tabindex: "-1", text: render(c) });
      var grid = el("div", { class: "choices wide", role: "group", "aria-label": "Choose an answer" });
      var slot = el("div", {});
      (typeof labels === "function" ? labels(c) : labels).forEach(function (l) {
        grid.appendChild(el("button", { class: "qbtn", type: "button", text: l, onclick: function () {
          Array.prototype.forEach.call(grid.children, function (b) { b.disabled = true; });
          this.classList.add("picked");
          var ok = l === c.a; if (ok) right++;
          var h = el("h3", {}, [icon(ok ? "check" : "x"), ok ? "Correct." : "Not quite. It's " + c.a + "."]);
          var kids = [h]; if (c.why) kids.push(el("p", { text: c.why }));
          slot.appendChild(el("div", { class: "fb " + (ok ? "ok" : "no") }, kids));
          var last = i === order.length - 1;
          var nx = el("button", { class: "btn", type: "button", onclick: function () { if (last) onDone(right, order.length, box); else { i++; show(); } } }, [last ? "Finish" : "Next", icon("arrow")]);
          slot.appendChild(el("div", { class: "actions" }, [nx]));
          UI.announce((ok ? "Correct. " : "Not quite. It's " + c.a + ". ") + (c.why || ""));
          nx.focus();
        } }));
      });
      box.appendChild(el("p", { class: "eyebrow", text: (i + 1) + " of " + order.length }));
      box.appendChild(head); box.appendChild(grid); box.appendChild(slot);
      if (i) head.focus();
    }
    show();
    return box;
  }

  /* MYTH BUSTER */
  var VERDICT = { myth: "Myth", fact: "Fact", mixed: "It's complicated" };
  function myths(ctx) {
    var wrap = el("div", {}), mode = "play";
    var play = el("button", { class: "era", type: "button", "aria-pressed": "true", text: "Play the deck", onclick: function () { set("play"); } });
    var browse = el("button", { class: "era", type: "button", "aria-pressed": "false", text: "Workshop view", onclick: function () { set("browse"); } });
    var slot = el("div", {});
    function set(m) { mode = m; play.setAttribute("aria-pressed", String(m === "play")); browse.setAttribute("aria-pressed", String(m === "browse")); draw(); }
    function draw() { slot.textContent = ""; slot.appendChild(mode === "play" ? deck() : workshop()); }

    function deck() {
      var cards = UI.shuffle(COURSE.myths).slice(0, 10), i = 0, right = 0, tally = el("span", {}), body = el("div", {});
      function score() { tally.textContent = "Card " + Math.min(i + 1, cards.length) + " of " + cards.length + " · Busted: " + right; }
      function show() {
        score(); body.textContent = "";
        var c = cards[i], lead = el("p", { class: "lead", tabindex: "-1", text: "“" + c.claim + "”" }), row = el("div", { class: "choices", role: "group", "aria-label": "Your verdict" }), out = el("div", {});
        ["myth", "fact", "mixed"].forEach(function (v) {
          row.appendChild(el("button", { class: "qbtn", type: "button", text: VERDICT[v], onclick: function () {
            Array.prototype.forEach.call(row.children, function (b) { b.disabled = true; });
            this.classList.add("picked");
            var ok = v === c.v; if (ok) right++; score();
            var h = el("h2", {}, [icon(ok ? "check" : "x"), (ok ? "Right: " : "Not quite: ") + VERDICT[c.v] + "."]);
            out.appendChild(el("div", { class: "fb " + (ok ? "ok" : "no") }, [h, el("p", { text: c.why })]));
            var last = i === cards.length - 1;
            var nx = el("button", { class: "btn", type: "button", onclick: function () { i++; if (last) end(); else { show(); body.querySelector(".lead").focus(); } } }, [last ? "See my score" : "Next card", icon("arrow")]);
            out.appendChild(el("div", { class: "actions" }, [nx]));
            UI.announce((ok ? "Right. " : "Not quite. ") + VERDICT[c.v] + ". " + c.why);
            nx.focus();
          } }));
        });
        body.appendChild(lead); body.appendChild(row); body.appendChild(out);
      }
      function end() {
        score(); body.textContent = "";
        complete("myths", ctx);
        var d = done("You got " + right + " of " + cards.length + " right. Replay for a new mix, or open Workshop view to use these with colleagues.");
        body.appendChild(d.box);
        body.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn ghost", type: "button", onclick: draw }, ["Play a new deck"])]));
        UI.focusOn(d.h);
      }
      show();
      return frame("Myth Buster", tally, [body]);
    }

    function workshop() {
      var shown = "all", list = el("div", {}), count = el("p", { class: "tl-count" });
      function fill() {
        list.textContent = "";
        var rows = COURSE.myths.filter(function (m) { return shown === "all" || m.cat === shown; });
        rows.forEach(function (m) {
          list.appendChild(el("div", { class: "card", style: "margin-top:.7rem" }, [el("p", { class: "eyebrow", text: VERDICT[m.v] }), el("h2", { text: m.claim, style: "margin-top:0;font-size:1.1rem" }), el("p", { text: m.why }),
            el("p", { class: "imp", html: "<strong>Discuss:</strong> " }, []), el("ul", {}, m.talk.map(function (t) { return el("li", { text: t }); }))]));
        });
        count.textContent = "Showing " + rows.length + " of " + COURSE.myths.length + " claims.";
      }
      var bar = el("div", { class: "tl-bar", role: "group", "aria-label": "Filter claims" }, COURSE.mythCats.map(function (c) {
        return el("button", { class: "era", type: "button", "data-cat": c[0], "aria-pressed": String(c[0] === "all"), text: c[1], onclick: function () {
          shown = c[0]; fill();
          Array.prototype.forEach.call(bar.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.cat === c[0])); });
          UI.announce(count.textContent);
        } });
      }));
      fill();
      return el("div", {}, [p("Use these with your department or class. Each claim includes discussion prompts."), bar,
        el("div", { class: "actions" }, [el("button", { class: "btn ghost small", type: "button", onclick: function () { window.print(); } }, ["Print a handout"])]), count, list]);
    }
    wrap.appendChild(el("div", { class: "tl-bar", role: "group", "aria-label": "Choose a mode" }, [play, browse]));
    wrap.appendChild(slot); draw();
    return wrap;
  }

  /* TOKEN LAB. A teaching approximation, labeled as one; real tokenizers differ by model. */
  function roughTokens(text) {
    var parts = text.match(/\s*[A-Za-z]+|\s*\d+|\s*[^\sA-Za-z\d]/g) || [], out = [];
    parts.forEach(function (w) {
      var core = w.trim();
      if (!/^[A-Za-z]+$/.test(core) || core.length <= 7) { out.push(w); return; }
      var lead = w.slice(0, w.length - core.length), m = core.match(/(ization|ation|ment|ness|able|ing|ally|ity)$/i), stem = m ? core.slice(0, -m[0].length) : core, tail = m ? m[0] : "";
      var bits = stem.match(/.{1,6}/g);
      bits.forEach(function (b, n) { out.push((n === 0 ? lead : "") + b); });
      if (tail) out.push(tail);
    });
    return out;
  }
  function tokens(ctx) {
    var D = COURSE.tokenLab, wrap = el("div", {});
    var ta = el("textarea", { id: "tok-text", maxlength: "1500" }); ta.value = D.sample;
    var chips = el("div", { class: "tokbox" }), stats = el("p", {});
    function split() {
      var t = roughTokens(ta.value), words = (ta.value.trim().match(/\S+/g) || []).length;
      chips.textContent = "";
      t.slice(0, 300).forEach(function (x) { chips.appendChild(el("span", { class: "tok", text: x.replace(/\s/g, "␣") })); });
      chips.setAttribute("role", "img"); chips.setAttribute("aria-label", "Your text split into about " + t.length + " tokens.");
      stats.textContent = "About " + t.length + " tokens from " + words + " words and " + ta.value.length + " characters. The rule of thumb of 4 characters per token gives about " + Math.round(ta.value.length / 4) + ".";
      UI.announce(stats.textContent);
    }
    split();
    wrap.appendChild(h2("1. Split text into tokens"));
    wrap.appendChild(p("Models read tokens, not words. Common words are often one token, while rare or long words break into pieces."));
    wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "tok-text", text: "Text to split" }), ta]));
    wrap.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", onclick: split }, ["Split into tokens"])]));
    wrap.appendChild(chips); wrap.appendChild(stats);
    wrap.appendChild(callout("This is a simplified teaching version. Real tokenizers use learned vocabularies and differ by model, so counts will not match any specific product. A space shows as ␣."));

    wrap.appendChild(h2("2. Fill the context window"));
    wrap.appendChild(p("A context window limits how much a model can work with at once. It includes your prompt, attachments, the conversation so far, and the response."));
    var pages = el("input", { type: "range", id: "tok-pages", min: "1", max: "1500", value: "40" });
    var size = el("select", { id: "tok-win" }, D.windows.map(function (w, i) { return el("option", { value: String(w[1]), selected: i === 1, text: w[0] }); }));
    var bar = el("span", { class: "fill" }), out = el("p", { role: "status" });
    function fill() {
      var n = +pages.value, tk = Math.round(n * 500 / 0.75), cap = +size.value, pct = Math.round(tk / cap * 100);
      bar.style.width = Math.min(100, pct) + "%";
      out.textContent = n + " pages is about " + tk.toLocaleString() + " tokens: " + pct + "% of this window. " + (pct > 100 ? "It will not fit." : pct > 60 ? "It fits, but quality may fall off with long inputs." : "It fits, with room for a conversation.");
    }
    pages.addEventListener("input", fill); size.addEventListener("change", fill); fill();
    wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "tok-pages", text: "Pages of text (about 500 words each)" }), pages]));
    wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "tok-win", text: "Example window size" }), size]));
    wrap.appendChild(el("div", { class: "bars" }, [el("div", { class: "bar", "aria-hidden": "true" }, [bar])]));
    wrap.appendChild(out);

    wrap.appendChild(h2("3. Estimate the cost"));
    wrap.appendChild(p("API use is usually billed per million tokens, with output costing more than input. Subscription chat plans work differently."));
    var f = [["Input tokens per request", "tk-in", "2000"], ["Output tokens per request", "tk-out", "500"], ["Requests", "tk-n", "100"], ["Input price per million tokens ($)", "tk-pi", "2"], ["Output price per million tokens ($)", "tk-po", "8"]];
    var cost = el("p", { role: "status", style: "font-weight:700" }), inputs = {};
    function calc() {
      var v = function (k) { return Math.max(0, parseFloat(inputs[k].value) || 0); };
      var total = (v("tk-in") * v("tk-pi") + v("tk-out") * v("tk-po")) * v("tk-n") / 1e6;
      cost.textContent = "Estimated total: $" + total.toFixed(2);
    }
    var grid = el("div", { class: "form-grid" }, f.map(function (x) {
      inputs[x[1]] = el("input", { type: "number", id: x[1], min: "0", step: "any", value: x[2], oninput: calc });
      return el("div", { class: "field" }, [el("label", { for: x[1], text: x[0] }), inputs[x[1]]]);
    }));
    calc();
    wrap.appendChild(grid); wrap.appendChild(cost);
    wrap.appendChild(callout("These are example rates only. Prices change often, so enter current ones from the vendor. Compare consumer plans with the guide below.", "gold"));
    wrap.appendChild(el("div", { class: "cards" }, [UI.toolCard("pricing")]));

    wrap.appendChild(h2("Quick check"));
    wrap.appendChild(quiz(D.quiz, function (r, n, root) {
      complete("tokens", ctx); root.textContent = "";
      var d = done(r + " of " + n + " correct. You can now explain why tokens matter for limits, cost, and language."); root.appendChild(d.box); UI.focusOn(d.h);
    }));
    return wrap;
  }

  /* PREDICTABILITY LAB */
  function perplexity(probs) {
    var s = probs.reduce(function (t, x) { return t + Math.log2(x / 100); }, 0);
    return Math.pow(2, -s / probs.length);
  }
  function burst(text) {
    var ss = (text.match(/[^.!?]+[.!?]*/g) || []).map(function (x) { return (x.trim().match(/\S+/g) || []).length; }).filter(Boolean);
    if (ss.length < 2) return null;
    var m = ss.reduce(function (a, b) { return a + b; }, 0) / ss.length;
    var sd = Math.sqrt(ss.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / ss.length);
    return { lens: ss, mean: m, cv: sd / m };
  }
  function predict(ctx) {
    var D = COURSE.predict, wrap = el("div", {});
    wrap.appendChild(h2("1. Perplexity: how surprised is the model?"));
    wrap.appendChild(p("Perplexity measures how well a model predicted a text. You can read it as the number of equally likely choices the model was effectively weighing. Low means predictable, and high means surprising."));
    var n = el("input", { type: "range", id: "pp-n", min: "1", max: "50", value: "8" }), o = el("p", { role: "status" });
    function upd() { o.textContent = n.value + " equally likely next words gives a perplexity of " + n.value + "."; }
    n.addEventListener("input", upd); upd();
    wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "pp-n", text: "Equally likely next words" }), n])); wrap.appendChild(o);
    wrap.appendChild(el("div", { class: "cards" }, D.pairs.map(function (s) {
      return el("div", { class: "card" }, [el("h3", { text: s.label }), el("p", { class: "mono", text: s.words.map(function (w) { return w[0]; }).join(" ") }),
        el("p", { text: "Word odds: " + s.words.map(function (w) { return w[1] + "%"; }).join(", ") }),
        el("p", { html: "<strong>Perplexity: " + perplexity(s.words.map(function (w) { return w[1]; })).toFixed(1) + "</strong>" })]);
    })));
    wrap.appendChild(p("The odds above are invented for teaching, but the calculation is real. Measuring actual perplexity requires a trained model, so this page can't score your own text."));

    wrap.appendChild(h2("2. Burstiness: does the rhythm vary?"));
    wrap.appendChild(p("In AI detection, burstiness usually refers to how much sentence length and structure vary. This tool measures real sentence lengths in any text you try."));
    var ta = el("textarea", { id: "bu-text", maxlength: "2000" }), res = el("div", { role: "status" });
    function analyze() {
      res.textContent = "";
      var b = burst(ta.value);
      if (!b) { res.appendChild(el("p", { class: "err", text: "Enter at least two sentences." })); return; }
      var lv = b.cv < 0.3 ? "Low" : b.cv < 0.6 ? "Medium" : "High";
      res.appendChild(el("ul", { class: "bars words", "aria-label": "Words per sentence" }, b.lens.slice(0, 12).map(function (L, i) {
        return el("li", {}, [el("span", { text: "Sentence " + (i + 1) }), el("span", { class: "bar", "aria-hidden": "true" }, [el("span", { class: "fill", style: "width:" + Math.min(100, L * 3) + "%" })]), el("span", { text: L + " words" })]);
      })));
      res.appendChild(el("p", { html: "<strong>Variation: " + lv + "</strong> (average " + b.mean.toFixed(1) + " words per sentence, variation score " + b.cv.toFixed(2) + ")." }));
    }
    wrap.appendChild(el("div", { class: "actions", role: "group", "aria-label": "Sample texts" }, D.samples.map(function (s) {
      return el("button", { class: "btn ghost small", type: "button", text: s.label, onclick: function () { ta.value = s.text; analyze(); } });
    })));
    wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "bu-text", text: "Text to measure (not saved or sent)" }), ta]));
    wrap.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", onclick: analyze }, ["Measure variation"])]));
    wrap.appendChild(res);

    wrap.appendChild(h2("3. Why this can't prove cheating"));
    wrap.appendChild(p("Try the three samples above. The third is plain, careful human writing, and it scores as even as the formulaic sample. That is the problem."));
    wrap.appendChild(callout("<strong>Key finding:</strong> in one study, GPT detectors misclassified many essays by non-native English writers as AI-generated, while accurately identifying essays by native English writers. The authors linked this to lower perplexity and cautioned against using detectors in educational settings (Liang et al., 2023).", "gold"));
    wrap.appendChild(el("ul", {}, [
      el("li", { text: "Formal, simple, or heavily edited writing can look predictable." }),
      el("li", { text: "A detector score is a probability, not evidence of what a student did." }),
      el("li", { text: "Process evidence, such as drafts, revision history, or a conversation, tells you far more." }),
      el("li", { text: "Follow your institution's academic integrity procedures before acting on any concern." })]));
    wrap.appendChild(h2("Quick check"));
    wrap.appendChild(quiz(D.quiz, function (r, n2, root) {
      complete("predict", ctx); root.textContent = "";
      var d = done(r + " of " + n2 + " correct. You can now explain what these measures mean and why they can't settle an integrity question."); root.appendChild(d.box); UI.focusOn(d.h);
    }));
    return wrap;
  }

  /* AGENT ACADEMY */
  function agents(ctx) {
    var D = COURSE.agents, wrap = el("div", {});
    wrap.appendChild(h2("1. Follow an agent through its loop"));
    wrap.appendChild(p("A chatbot answers. An agent pursues a goal across several steps, using tools along the way. Here is a fictional campus example."));
    wrap.appendChild(UI.render({ t: "walk", label: "Step-through", steps: D.loop }, ctx));
    wrap.appendChild(callout("<strong>Why oversight matters more here:</strong> an agent acts, so a mistake can change something real. Limit its tools, log what it does, keep it to authenticated and authorized data, and require a person to approve consequential steps.", "gold"));
    wrap.appendChild(h2("2. Learn the terms"));
    D.groups.forEach(function (g) {
      wrap.appendChild(el("h3", { text: g[0], style: "margin-top:1rem" }));
      wrap.appendChild(el("dl", { class: "terms" }, g[1].map(function (t) { return el("div", {}, [el("dt", { text: t[0] }), el("dd", { text: t[1] })]); })));
    });
    wrap.appendChild(p("Term list based on the work of Nina Duran."));
    wrap.appendChild(h2("3. Term Match"));
    wrap.appendChild(p("Match each definition to its term. Eight rounds, drawn at random."));
    var all = []; D.groups.forEach(function (g) { all = all.concat(g[1]); });
    var cases = UI.shuffle(all).slice(0, 8).map(function (t) { return { s: t[1], a: t[0] }; });
    function options(c) { return UI.shuffle([c.a].concat(UI.shuffle(all.filter(function (t) { return t[0] !== c.a; })).slice(0, 3).map(function (t) { return t[0]; }))); }
    wrap.appendChild(sorter(cases, options, function (c) { return c.s; }, function (r, n, box) {
      complete("agents", ctx); box.textContent = "";
      var d = done(r + " of " + n + " correct. You can now follow a conversation about AI agents and ask the right questions."); box.appendChild(d.box); UI.focusOn(d.h);
    }));
    wrap.appendChild(h2("Go deeper"));
    wrap.appendChild(el("div", { class: "cards" }, ["agentguide", "protocols"].map(UI.toolCard)));
    return wrap;
  }

  /* CONTEXT LAB */
  function context(ctx) {
    var D = COURSE.contextLab, wrap = el("div", {}), passed = { ops: false, rag: false };
    function check() { if (passed.ops && passed.rag) complete("context", ctx); }
    wrap.appendChild(h2("1. From prompt to context"));
    wrap.appendChild(p("A prompt is what you ask. Context is everything the model can see when it answers: instructions, documents, conversation history, and tool results. Andrej Karpathy compares a model to a computer's processor and its context window to working memory, which someone has to load with the right material."));
    wrap.appendChild(el("div", { class: "compare" }, [
      el("div", {}, [el("h3", { text: "Prompt only" }), el("p", { class: "mono", text: "You are a helpful tutor. Help this student with algebra." })]),
      el("div", { class: "after" }, [el("h3", { text: "Engineered context" }), el("p", { text: "Course outcomes, the current unit, approved examples, how the tutor should respond, what it should never do, and when to refer a student to a person." })])]));
    wrap.appendChild(p("The key question: what does the AI need to know to do this well, and what should it <strong>not</strong> see?"));

    wrap.appendChild(h2("2. The six operations"));
    wrap.appendChild(el("dl", { class: "terms" }, D.ops.map(function (o) { return el("div", {}, [el("dt", { text: o[0] }), el("dd", { text: o[1] })]); })));
    wrap.appendChild(el("h3", { text: "Name the operation", style: "margin-top:1rem" }));
    wrap.appendChild(sorter(D.opCases, D.ops.map(function (o) { return o[0]; }), function (c) { return c.s; }, function (r, n, box) {
      passed.ops = true; check(); box.textContent = "";
      box.appendChild(el("div", { class: "fb ok" }, [el("h3", {}, [icon("check"), r + " of " + n + " correct."]), el("p", { text: "Next, see why more context isn't always better." })]));
    }));

    wrap.appendChild(h2("3. When more context makes things worse"));
    wrap.appendChild(p("Models do not use long inputs evenly. Performance can fall as input grows, a problem called <strong>context rot</strong> (Chroma Research, 2025), and information in the middle of a long input is more easily missed (Liu et al., 2024). Try a few combinations."));
    var sel = {}, verdict = el("div", { role: "status" });
    function rate() {
      var s = +sel.length.value + +sel.place.value + +sel.noise.value;
      var lv = s <= 1 ? ["Lower risk", "ok", "A short, focused input with key rules placed prominently."] : s <= 3 ? ["Moderate risk", "neutral", "Move important rules to the start or end, and cut anything unnecessary."] : ["Higher risk", "no", "Summarize, remove near-duplicates, and retrieve only what is needed."];
      verdict.textContent = "";
      verdict.appendChild(el("div", { class: "fb " + lv[1] }, [el("h3", { text: lv[0] }), el("p", { text: lv[2] })]));
    }
    [["length", "How long is the input?"], ["place", "Where is your most important rule?"], ["noise", "How much similar-looking material is there?"]].forEach(function (x) {
      sel[x[0]] = el("select", { id: "rot-" + x[0], onchange: rate }, D.rot[x[0]].map(function (o) { return el("option", { value: String(o[1]), text: o[0] }); }));
      wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "rot-" + x[0], text: x[1] }), sel[x[0]]]));
    });
    rate(); wrap.appendChild(verdict);
    wrap.appendChild(p("This rating is a rule-of-thumb teaching aid, not a measurement of any model."));

    wrap.appendChild(h2("4. RAG or MCP?"));
    wrap.appendChild(el("div", { class: "cards" }, [
      el("div", { class: "card" }, [el("h3", { text: "RAG: know more" }), el("p", { text: "Retrieval-augmented generation searches documents and adds the relevant passages to the context. It suits stable sources like handbooks and catalogs." })]),
      el("div", { class: "card" }, [el("h3", { text: "MCP: do more" }), el("p", { text: "The Model Context Protocol is an open standard that lets AI systems connect to tools and live data. It suits checking schedules or drafting in another system." })])]));
    wrap.appendChild(callout("<strong>FERPA guardrails:</strong> before any tool returns student data, require authentication, limit the tool to that person's records, confirm vendor terms, and keep a log. Work with your IT and privacy staff.", "gold"));
    wrap.appendChild(el("h3", { text: "Choose the pattern", style: "margin-top:1rem" }));
    wrap.appendChild(sorter(D.rag, ["RAG", "MCP"], function (c) { return c.s; }, function (r, n, box) {
      passed.rag = true; check(); box.textContent = "";
      var d = el("h3", {}, [icon("check"), r + " of " + n + " correct."]);
      box.appendChild(el("div", { class: "fb ok" }, [d, el("p", { text: "Most real college systems eventually use both." })])); UI.focusOn(d);
    }));

    wrap.appendChild(h2("5. Build your own context"));
    wrap.appendChild(p("Fill in what applies, then copy the result into an approved tool. Use nonconfidential material only."));
    var fields = [["cx-role", "Role and purpose", "Help first-year students practice for the unit quiz"], ["cx-aud", "Audience", "First-semester community college students"], ["cx-goal", "Learning outcomes or standards", ""], ["cx-src", "Approved sources to use", "Course notes and the assigned chapter"], ["cx-rule", "Most important rule", "Never give the answer before the student tries"], ["cx-out", "Output format", ""]];
    var v = {};
    fields.forEach(function (f) { v[f[0]] = el("input", { type: "text", id: f[0], placeholder: f[2] }); wrap.appendChild(el("div", { class: "field" }, [el("label", { for: f[0], text: f[1] }), v[f[0]]])); });
    var keep = [["cx-a", "Require WCAG 2.2 AA for anything web-based"], ["cx-p", "Exclude student records and personal information"], ["cx-v", "Flag assumptions and do not invent sources"], ["cx-h", "State that a person reviews and approves the output"]];
    var boxes = keep.map(function (k) { var c = el("input", { type: "checkbox", id: k[0], checked: true }); wrap.appendChild(el("label", { class: "show-rule", for: k[0] }, [c, k[1]])); return { c: c, t: k[1] }; });
    var out = el("textarea", { id: "cx-result", readonly: true, rows: "9" });
    function build() {
      function val(id) { return v[id].value.trim() || v[id].placeholder || "[add this]"; }
      var rule = val("cx-rule");
      var guard = boxes.filter(function (b) { return b.c.checked; }).map(function (b) { return "- " + b.t; }).join("\n");
      out.value = "CRITICAL RULE: " + rule + "\n\nPURPOSE: " + val("cx-role") + "\nAUDIENCE: " + val("cx-aud") + "\nOUTCOMES: " + val("cx-goal") + "\nUSE ONLY THESE SOURCES: " + val("cx-src") + "\nOUTPUT FORMAT: " + val("cx-out") + "\n\nGUARDRAILS:\n" + guard + "\n\nREMINDER: " + rule;
      UI.announce("Context built. It is in the result box.");
    }
    var cp = el("button", { class: "btn ghost", type: "button", onclick: function () {
      if (!out.value) build();
      function msg(t) { cp.textContent = t; setTimeout(function () { cp.textContent = "Copy result"; }, 2200); UI.announce(t); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(function () { msg("Copied"); }, function () { out.select(); msg("Press Ctrl or Command + C"); });
      else { out.select(); msg("Press Ctrl or Command + C"); }
    } }, ["Copy result"]);
    wrap.appendChild(el("div", { class: "actions" }, [el("button", { class: "btn", type: "button", onclick: build }, ["Build my context"]), cp]));
    wrap.appendChild(el("div", { class: "field" }, [el("label", { for: "cx-result", text: "Your context" }), out]));
    wrap.appendChild(p("Notice that the critical rule appears at both the start and the end. That is the placement lesson from section 3 in action."));
    return wrap;
  }

  return { myths: myths, tokens: tokens, predict: predict, agents: agents, context: context };
})();
