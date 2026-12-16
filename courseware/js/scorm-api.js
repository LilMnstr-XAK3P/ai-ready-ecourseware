/* SCORM 1.2 communication layer. This is the only file that talks to the LMS.
   API found  -> LMS mode (Canvas, Moodle, etc.). API missing -> preview mode (browser storage, nothing reported). */
var SCORM = (function () {
  var api = null, live = false, finished = false, started = Date.now();
  var LS = "aiready-m1-progress";

  function find(win) {
    for (var i = 0; win && i < 12; i++) {
      try { if (win.API) return win.API; } catch (e) {}
      try { if (win.parent && win.parent !== win) { win = win.parent; continue; } } catch (e) {}
      break;
    }
    return null;
  }
  function locate() {
    var a = find(window);
    if (!a) { try { if (window.opener) a = find(window.opener); } catch (e) {} }
    return a;
  }
  function get(k) { if (!live) return ""; try { return String(api.LMSGetValue(k) || ""); } catch (e) { return ""; } }
  function set(k, v) { if (!live) return false; try { return String(api.LMSSetValue(k, String(v))) === "true"; } catch (e) { return false; } }
  function commit() { if (live) { try { api.LMSCommit(""); } catch (e) {} } }

  function sessionTime() {
    var s = Math.floor((Date.now() - started) / 1000);
    function p(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
    return p(Math.floor(s / 3600), 4) + ":" + p(Math.floor(s / 60) % 60, 2) + ":" + p(s % 60, 2);
  }

  function init() {
    api = locate();
    if (api) { try { live = String(api.LMSInitialize("")) === "true"; } catch (e) { live = false; } }
    if (live) {
      var st = get("cmi.core.lesson_status");
      if (!st || st === "not attempted") set("cmi.core.lesson_status", "incomplete");
      set("cmi.core.score.min", 0);
      set("cmi.core.score.max", 100);
      commit();
    }
    return live;
  }

  function load() {
    if (live) return { data: get("cmi.suspend_data"), location: get("cmi.core.lesson_location") };
    try { return { data: localStorage.getItem(LS) || "", location: "" }; } catch (e) { return { data: "", location: "" }; }
  }

  /* progress: { data, location, score (0-100), passed (bool) } */
  function save(p) {
    if (live) {
      /* Never write a cut-off record: a truncated save can't be read back. Keep the last good one instead. */
      if (p.data.length <= 4096) set("cmi.suspend_data", p.data);
      else { try { console.warn("suspend_data over the SCORM limit", p.data.length); } catch (e) {} }
      set("cmi.core.lesson_location", p.location);
      if (p.score > 0) set("cmi.core.score.raw", p.score); /* no zero in the gradebook before a real attempt */
      set("cmi.core.lesson_status", p.passed ? "passed" : "incomplete");
      set("cmi.core.exit", "suspend");
      commit();
    } else {
      try { localStorage.setItem(LS, p.data); } catch (e) {}
    }
  }

  function finish() {
    if (!live || finished) return;
    finished = true;
    set("cmi.core.session_time", sessionTime());
    commit();
    try { api.LMSFinish(""); } catch (e) {}
  }
  function clearPreview() { try { localStorage.removeItem(LS); } catch (e) {} }

  window.addEventListener("pagehide", finish);
  window.addEventListener("beforeunload", finish);
  return { init: init, load: load, save: save, finish: finish, clearPreview: clearPreview, isLive: function () { return live; } };
})();
