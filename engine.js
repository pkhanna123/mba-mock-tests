(function () {
  "use strict";
  var E = window.EXAM, KEY = "mba-mock-v1";
  var app = document.getElementById("app");
  var LS = "mock-" + E.code, PEND = "mock-pending", timer = null, st = null, lastTick = 0, shown = null;
  var total = E.minutes * 60 * 1000;
  var flat = [];
  E.sections.forEach(function (s, si) { s.qs.forEach(function (q, qi) { q.si = si; q.n = flat.length + 1; q.k = qi; flat.push(q); }); });

  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function strip(s) { var d = document.createElement("div"); d.innerHTML = s; return d.textContent; }
  function clock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }
  function when(t) { return new Date(t).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); }
  function plus(n) { return (n > 0 ? "+" : "−") + Math.abs(n); }
  function has(i) { var v = st.ans[i]; return v !== undefined && v !== null && v !== ""; }

  // ---------- start ----------
  function start() {
    var name = (new URLSearchParams(location.search).get("name") || get("mock-name") || "").slice(0, 60);
    app.innerHTML = '<main class="wrap"><h1>' + E.title + '</h1><p class="lead">' + flat.length + ' questions, ' + E.minutes + ' minutes</p>' +
      '<div class="card"><h3>Before you start</h3><ul class="rules">' + E.rules.map(function (r) { return "<li>" + r + "</li>"; }).join("") +
      '<li>The clock does not stop if you refresh or close the page. Your answers are saved on this device.</li><li>Keep pen and paper ready. Do not use a calculator.</li></ul></div>' +
      '<div class="card"><table class="mini"><thead><tr><th>Section</th><th>Questions</th><th>Marks</th></tr></thead><tbody>' +
      E.sections.map(function (s) { return "<tr><td>" + s.full + "</td><td>" + s.qs.length + "</td><td>" + s.qs.length * E.right + "</td></tr>"; }).join("") + '</tbody></table></div>' +
      '<form class="card" id="go"><label class="f" for="nm">Your name</label><input type="text" id="nm" autocomplete="given-name" maxlength="60" required value="' + esc(name) + '">' +
      '<p class="note" style="margin-top:12px">When you finish, or when time runs out, your scorecard is emailed to Parikshit Khanna. It has your name, marks, answers, time on each question and how many times you left this screen.</p>' +
      '<button class="btn" type="submit">Start the test</button></form></main>' + foot();
    document.getElementById("go").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var n = document.getElementById("nm").value.trim(); if (!n) return;
      set("mock-name", n);
      var hist = get(LS + "-n") || 0; set(LS + "-n", hist + 1);
      var now = Date.now();
      st = { id: E.code + "-" + now, name: n, t0: now, attempt: hist + 1, ans: {}, seen: {}, mark: {}, time: {}, cur: 0, left: 0 };
      save(); run();
    });
  }
  function foot() { return '<p class="foot">Made by Parikshit Khanna, Digital Training Jet. Original practice questions, not connected with the IIMs or Symbiosis.</p>'; }
  function save() { set(LS, st); }

  // ---------- test ----------
  function secNow() {
    var el = Date.now() - st.t0, acc = 0;
    for (var i = 0; i < E.sections.length; i++) { acc += E.sections[i].minutes * 60000; if (el < acc) return { i: i, left: acc - el }; }
    return { i: E.sections.length - 1, left: 0 };
  }
  function run() {
    if (E.lockSections) { var s = secNow().i; if (flat[st.cur].si !== s) st.cur = first(s); }
    app.innerHTML = '<header class="top"><div class="in"><b>' + E.title + '</b><div class="clock" id="ck" role="timer"></div></div></header>' +
      '<nav class="tabs" aria-label="Sections"><div class="in" id="tabs"></div></nav><div class="grid" id="grid"></div>' +
      '<div class="bar"><div class="in"><button class="btn plain" id="prev">Back</button><button class="btn plain" id="mk"></button><button class="btn grow" id="next">Save and next</button></div></div>' +
      '<div id="live" class="note" aria-live="polite" style="position:absolute;left:-9999px"></div>' +
      '<dialog id="dlg"><h3 id="dt"></h3><p id="dm"></p><div class="row"><button class="btn" id="dy">Submit the test</button><button class="btn alt" id="dn">Keep working</button></div></dialog>';
    document.getElementById("prev").onclick = function () { move(-1); };
    document.getElementById("next").onclick = function () { move(1); };
    document.getElementById("mk").onclick = function () { if (st.mark[st.cur]) delete st.mark[st.cur]; else st.mark[st.cur] = 1; save(); draw(); };
    document.getElementById("dn").onclick = function () { document.getElementById("dlg").close(); };
    document.getElementById("dy").onclick = function () { document.getElementById("dlg").close(); finish(Date.now()); };
    draw(); lastTick = Date.now(); clearInterval(timer); timer = setInterval(tick, 500); tick();
  }
  function first(si) { return flat.findIndex(function (q) { return q.si === si; }); }
  function move(d) {
    var n = st.cur + d;
    if (n < 0 || n >= flat.length || (E.lockSections && flat[n].si !== flat[st.cur].si)) {
      if (d > 0) { if (n >= flat.length) ask(); else say("Last question of this section. The next section opens when the time ends. You can check your answers."); }
      return;
    }
    go(n);
  }
  function go(n) { st.cur = n; save(); draw(); window.scrollTo(0, 0); }
  function say(t) { var l = document.getElementById("hint"); if (l) l.textContent = t; var v = document.getElementById("live"); if (v) v.textContent = t; }
  function ask() {
    var u = flat.filter(function (q, i) { return !has(i); }).length;
    document.getElementById("dt").textContent = "Submit the test?";
    document.getElementById("dm").textContent = (u ? u + (u === 1 ? " question is" : " questions are") + " not answered. " : "You have answered every question. ") + "You cannot change answers after this.";
    document.getElementById("dlg").showModal();
  }
  function draw() {
    var i = st.cur, q = flat[i], s = E.sections[q.si]; st.seen[i] = 1; save();
    document.getElementById("tabs").innerHTML = E.sections.map(function (x, si) {
      return '<button data-s="' + si + '" aria-current="' + (si === q.si) + '"' + (E.lockSections && si !== q.si ? " disabled" : "") + ">" + x.name + "</button>"; }).join("");
    document.querySelectorAll("#tabs button").forEach(function (b) { b.onclick = function () { go(first(+b.dataset.s)); }; });
    var body = q.type === "num"
      ? '<label class="f" for="num">Type your answer (numbers only)</label><input type="text" id="num" inputmode="numeric" maxlength="8" autocomplete="off" value="' + esc(st.ans[i]) + '">'
      : '<div role="radiogroup" aria-label="Options">' + q.o.map(function (o, k) {
        return '<label class="opt"><input type="radio" name="o" value="' + k + '"' + (st.ans[i] === k ? " checked" : "") + '><span>' + o + "</span></label>"; }).join("") + "</div>";
    var last = E.lockSections && q.si < E.sections.length - 1;
    var g = document.getElementById("grid"); g.className = "grid" + (q.p ? " split" : "");
    g.innerHTML = (q.p ? '<section class="pass">' + E.passages[q.p] + "</section>" : "") +
      '<section class="q"><div class="meta"><b>Question ' + (q.k + 1) + " of " + s.qs.length + "</b><span>" + plus(E.right) + " correct, " + (q.type === "num" ? "0" : plus(E.wrong)) + ' wrong</span></div><div class="stem">' + q.q + "</div>" + body +
      '<button class="btn plain" id="clr" style="margin-top:6px">Clear answer</button><p class="note" id="hint" style="margin:12px 0 0"></p></section>' +
      '<aside class="pal"><div class="card" style="margin:0"><h3>' + s.name + '</h3><div class="cells">' + s.qs.map(function (x) {
        var j = x.n - 1, c = (st.mark[j] ? "mark " : "") + (has(j) ? "done" : st.seen[j] ? "seen" : "");
        var lab = "Question " + (x.k + 1) + (has(j) ? ", answered" : ", not answered") + (st.mark[j] ? ", marked for review" : "");
        return '<button class="' + c + '" data-j="' + j + '" aria-label="' + lab + '" aria-current="' + (j === i) + '">' + (x.k + 1) + "</button>"; }).join("") + "</div>" +
      '<ul class="key"><li><i class="a"></i>Answered</li><li><i class="b"></i>Seen, not answered</li><li><i class="c"></i>Marked for review</li></ul>' +
      (last ? '<p class="note" style="margin:0">Submit opens in the last section.</p>' : '<button class="btn alt" id="sub" style="width:100%">Submit the test</button>') + "</div></aside>";
    document.querySelectorAll(".cells button").forEach(function (b) { b.onclick = function () { go(+b.dataset.j); }; });
    document.querySelectorAll("input[name=o]").forEach(function (r) { r.onchange = function () { st.ans[i] = +r.value; save(); paint(i); }; });
    var num = document.getElementById("num");
    if (num) num.oninput = function () { num.value = num.value.replace(/[^0-9.\-]/g, ""); st.ans[i] = num.value; save(); paint(i); };
    document.getElementById("clr").onclick = function () { delete st.ans[i]; save(); draw(); };
    if (document.getElementById("sub")) document.getElementById("sub").onclick = ask;
    document.getElementById("prev").disabled = i === 0 || (E.lockSections && flat[i - 1].si !== q.si);
    document.getElementById("mk").textContent = st.mark[i] ? "Unmark" : "Mark";
    document.getElementById("next").textContent = i === flat.length - 1 ? "Save and finish" : "Save and next";
  }
  function paint(i) { var b = document.querySelector('.cells button[data-j="' + i + '"]'); if (b) { b.classList.toggle("done", has(i)); b.classList.toggle("seen", !has(i)); } }
  function tick() {
    if (!st) return;
    var now = Date.now(), dt = Math.min(2000, now - lastTick); lastTick = now;
    if (!document.hidden) st.time[st.cur] = (st.time[st.cur] || 0) + dt;
    var left = st.t0 + total - now, ck = document.getElementById("ck"), show = left, lab = "Time left";
    if (left <= 0) { finish(st.t0 + total); return; }
    if (E.lockSections) {
      var s = secNow(); show = s.left; lab = E.sections[s.i].name;
      if (flat[st.cur].si !== s.i) { var d = document.getElementById("dlg"); if (d.open) d.close(); go(first(s.i)); say("Time is up for the last section. " + E.sections[s.i].full + " starts now."); }
    }
    ck.innerHTML = "<small>" + lab + "</small>" + clock(show);
    ck.classList.toggle("low", show < 60000);
    if (Math.floor(now / 5000) !== st._s) { st._s = Math.floor(now / 5000); save(); }
  }
  document.addEventListener("visibilitychange", function () { if (st && document.hidden) { st.left++; save(); } });

  // ---------- result ----------
  function txt(q, v) { if (v === undefined || v === null || v === "") return ""; return q.type === "num" ? String(v) : "ABCD"[v] + ". " + strip(q.o[v]); }
  function cut(s) { return s.length > 86 ? s.slice(0, s.lastIndexOf(" ", 84)) + "…" : s; }
  function mark(q, v) { if (v === undefined || v === null || v === "") return "S"; return (q.type === "num" ? Number(v) === Number(q.a) : v === q.a) ? "C" : "W"; }
  function finish(end) {
    clearInterval(timer); timer = null;
    var secs = E.sections.map(function (s) { return { n: s.name, c: 0, w: 0, s: 0, m: 0, max: s.qs.length * E.right, t: 0 }; });
    var rows = flat.map(function (q, i) {
      var r = mark(q, st.ans[i]), S = secs[q.si], t = Math.round((st.time[i] || 0) / 1000);
      S.t += t; S[r.toLowerCase()]++; if (r === "C") S.m += E.right; if (r === "W" && q.type !== "num") S.m += E.wrong;
      return [i + 1, q.t, r, cut(txt(q, st.ans[i])), cut(txt(q, q.a)), t];
    });
    function sum(k) { return secs.reduce(function (a, s) { return a + s[k]; }, 0); }
    var c = sum("c"), w = sum("w");
    var res = { id: st.id, name: st.name, exam: E.code, ans: st.ans, sent: false,
      d: { score: Math.round(sum("m") * 100) / 100, max: sum("max"), correct: c, wrong: w, skipped: sum("s"), accuracy: c + w ? Math.round(c / (c + w) * 100) : 0,
        used: Math.round((end - st.t0) / 1000), attempt: st.attempt, left: st.left, started: when(st.t0), finished: when(end), sections: secs, rows: rows } };
    st = null; del(LS); set(LS + "-res", res); result(res); send(res);
  }
  function result(res) {
    var d = res.d; shown = res.id;
    app.innerHTML = '<main class="wrap"><h1>' + esc(res.name) + ", here is your scorecard</h1><p class='lead'>" + E.title + ", " + d.finished + '</p><div class="card"><div class="score">' + d.score + " <span>out of " + d.max + "</span></div><p style='margin:0'>" +
      d.correct + " correct, " + d.wrong + " wrong, " + d.skipped + " not answered. Accuracy " + d.accuracy + '%.</p></div><div class="mail" id="mail" role="status"></div>' +
      '<div class="card tw"><table class="mini"><thead><tr><th>Section</th><th>Marks</th><th>Correct</th><th>Wrong</th><th>Time</th></tr></thead><tbody>' + d.sections.map(function (s) {
        return "<tr><td>" + s.n + "</td><td>" + s.m + " / " + s.max + "</td><td>" + s.c + "</td><td>" + s.w + "</td><td>" + clock(s.t * 1000) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<div class="acts"><button class="btn alt" id="again">Take this test again</button><button class="btn plain" id="pr">Print or save as PDF</button><a class="btn plain" href="./">All tests</a></div><h2>Answers and explanations</h2><p class="note">Read the ones you missed first. Then solve them again on paper without looking.</p>' +
      flat.map(function (q, i) {
        var r = mark(q, res.ans[i]), L = { C: "Correct", W: "Wrong", S: "Not answered" }[r];
        return '<section class="sol"><p class="ans"><span class="tag ' + r + '">' + L + "</span> · Question " + (i + 1) + ", " + q.t + "</p>" +
          (q.p ? "<details><summary>Show the passage or data</summary>" + E.passages[q.p] + "</details>" : "") + '<div class="stem">' + q.q + "</div>" +
          (r !== "S" ? '<p class="ans">Your answer: ' + esc(txt(q, res.ans[i])) + "</p>" : "") + '<p class="ans"><b>Correct answer: ' + esc(txt(q, q.a)) + '</b></p><p class="why">' + q.e + "</p></section>"; }).join("") + "</main>" + foot();
    document.getElementById("pr").onclick = function () { window.print(); };
    document.getElementById("again").onclick = function () { del(LS + "-res"); start(); window.scrollTo(0, 0); };
    window.scrollTo(0, 0); mail(res.sent ? "ok" : "wait", res);
  }
  function mail(k, res) {
    var m = document.getElementById("mail"); if (!m || shown !== res.id) return;
    m.className = "mail" + (k === "wait" ? "" : " " + k);
    m.innerHTML = k === "ok" ? "Your scorecard has been sent to Parikshit Khanna." : k === "wait" ? "Sending your scorecard to Parikshit Khanna…" :
      'Your scorecard has not been sent yet. Check your internet connection. <button class="btn alt" id="re" style="margin-left:6px">Send again</button>';
    if (k === "no") document.getElementById("re").onclick = function () { mail("wait", res); send(res); };
  }
  function send(res) {
    set(PEND, res);
    var F = window.SCORE_FORM, b = new URLSearchParams();
    b.set(F.field, JSON.stringify({ k: KEY, exam: res.exam, name: res.name, d: res.d }));
    return fetch(F.url, { method: "POST", mode: "no-cors", body: b, keepalive: true }).then(function () { done(res); }).catch(function () { mail("no", res); });
  }
  function done(res) { res.sent = true; del(PEND); var x = get("mock-" + res.exam + "-res"); if (x && x.id === res.id) set("mock-" + res.exam + "-res", res); mail("ok", res); }

  // ---------- open ----------
  var p = get(PEND);
  st = get(LS);
  if (st && st.t0) { if (Date.now() >= st.t0 + total) finish(st.t0 + total); else run(); }
  else { st = null; var r = get(LS + "-res"); if (r && r.d) { result(r); if (!r.sent) send(r); } else start(); }
  if (p && p.id !== shown) send(p);
  window.addEventListener("online", function () { var x = get(PEND); if (x) send(x); });
})();
