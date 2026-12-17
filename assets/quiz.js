(function () {
  "use strict";

  var BANKS = window.BANKS || [];
  var PER_ROUND = 10;
  var PER_Q = 12000;
  var BEST_KEY = "ms-quiz-best-v1";
  var AR = "٠١٢٣٤٥٦٧٨٩";

  var $ = function (s) { return document.querySelector(s); };
  function ar(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------------- question pools ---------------- */
  var POOLS = {};
  function poolFor(key) {
    if (POOLS[key]) return POOLS[key];
    var banks = key === "mix" ? BANKS : BANKS.filter(function (b) { return b.key === key; });
    var seen = {}, out = [];
    banks.forEach(function (b) {
      (b.items || []).forEach(function (it) {
        if (it.figs || it.pages) return;
        var q = it.q || "";
        var norm = q.trim().toLowerCase();
        if (!norm || seen[norm]) return;
        if (it.part === "mcq" && it.opts && it.opts.length >= 2 && it.ans) {
          var opts = it.opts.map(function (o) { return { t: o[1], ok: o[0] === it.ans }; });
          if (!opts.some(function (o) { return o.ok; })) return;
          seen[norm] = 1;
          out.push({ q: q, opts: opts, x: it.x || "", bank: b.tab, key: b.key, tf: false });
        } else if (it.part === "tf" && (it.ans === "True" || it.ans === "False")) {
          seen[norm] = 1;
          out.push({
            q: q, x: it.x || "", bank: b.tab, key: b.key, tf: true,
            opts: [{ t: "صح", ok: it.ans === "True" }, { t: "خطأ", ok: it.ans === "False" }]
          });
        }
      });
    });
    POOLS[key] = out;
    return out;
  }

  /* ---------------- best score ---------------- */
  function bests() {
    try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function bestFor(k) { return bests()[k] || 0; }
  function setBest(k, v) {
    var b = bests();
    if (v > (b[k] || 0)) {
      b[k] = v;
      try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) {}
      return true;
    }
    return false;
  }

  /* ---------------- sound ---------------- */
  var actx = null;
  function ac() {
    if (!actx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { actx = new C(); } catch (e) { return null; }
    }
    if (actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
    return actx;
  }
  function tone(freq, dur, type, gain, delay) {
    var a = ac();
    if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.1, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function sCorrect() { tone(680, 0.1, "triangle", 0.11); tone(1020, 0.16, "triangle", 0.09, 0.085); }
  function sWrong() { tone(190, 0.15, "sawtooth", 0.08); tone(130, 0.2, "sawtooth", 0.06, 0.09); }
  function sTick() { tone(1500, 0.035, "square", 0.03); }
  function sEnd() { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.18, "triangle", 0.085, i * 0.1); }); }
  function buzz(p) { if (navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } }

  /* ---------------- state ---------------- */
  var S = {
    bank: (BANKS[0] && BANKS[0].key) || "bio",
    qs: [], i: 0, score: 0, streak: 0, maxStreak: 0, correct: 0,
    wrong: [], locked: true, deadline: 0, raf: 0, lastTick: -1
  };

  function show(id) {
    ["#s-start", "#s-play", "#s-end"].forEach(function (s) { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }

  /* ---------------- start screen ---------------- */
  function updateBestChip() {
    var v = bestFor(S.bank);
    $("#bestChip").innerHTML = "أعلى <b>" + ar(v) + "</b>";
  }
  function renderBankPick() {
    var html = BANKS.map(function (b) {
      var n = poolFor(b.key).length;
      return '<button class="bk" data-k="' + esc(b.key) + '" aria-pressed="' + (S.bank === b.key) + '">' +
        '<b>' + esc(b.tab) + '</b><i>' + ar(n) + ' سؤال</i></button>';
    }).join("");
    html += '<button class="bk wide" data-k="mix" aria-pressed="' + (S.bank === "mix") + '">' +
      '<b>خلط الكل</b><i>' + ar(poolFor("mix").length) + ' سؤال من الخمس بنوك</i></button>';
    $("#bankPick").innerHTML = html;
    updateBestChip();
  }

  /* ---------------- round ---------------- */
  function startRound() {
    var pool = poolFor(S.bank).slice();
    shuffle(pool);
    S.qs = pool.slice(0, Math.min(PER_ROUND, pool.length));
    S.i = 0; S.score = 0; S.streak = 0; S.maxStreak = 0; S.correct = 0; S.wrong = []; S.locked = true;
    $("#scoreV").textContent = "0";
    setStreak(0);
    $("#pips").innerHTML = S.qs.map(function () { return "<i></i>"; }).join("");
    show("#s-play");
    ac();
    tone(520, 0.1, "triangle", 0.09);
    tone(780, 0.14, "triangle", 0.09, 0.1);
    setTimeout(nextQuestion, 180);
  }

  function setStreak(n) {
    var box = $("#streakBox");
    $("#streakV").textContent = ar(n);
    box.classList.toggle("on", n >= 2);
    box.classList.toggle("hot", n >= 5);
    if (n > 0) {
      box.classList.remove("bump");
      void box.offsetWidth;
      box.classList.add("bump");
    }
  }

  function updatePips() {
    var pips = $("#pips").children;
    for (var i = 0; i < pips.length; i++) pips[i].classList.toggle("now", i === S.i);
  }
  function markPip(ok) {
    var pips = $("#pips").children;
    if (pips[S.i]) { pips[S.i].classList.remove("now"); pips[S.i].classList.add(ok ? "ok" : "no"); }
  }

  function popup(txt) {
    var el = document.createElement("span");
    el.className = "pop";
    el.textContent = txt;
    var card = document.querySelector(".qcard");
    if (card) { card.appendChild(el); setTimeout(function () { el.remove(); }, 1000); }
  }

  function nextQuestion() {
    if (S.i >= S.qs.length) { endRound(); return; }
    var it = S.qs[S.i];
    var opts = it.opts.slice();
    if (!it.tf) shuffle(opts);
    it._opts = opts;

    $("#qCountV").textContent = ar(S.i + 1) + "/" + ar(S.qs.length);
    $("#qText").textContent = it.q;
    $("#opts").innerHTML = opts.map(function (o, idx) {
      return '<button class="opt" data-i="' + idx + '"><span class="k">' + "ABCDE".charAt(idx) +
        '</span><span class="t" dir="auto">' + esc(o.t) + "</span></button>";
    }).join("");
    $("#fb").textContent = "";
    $("#fb").className = "fb";
    $("#timerFill").style.width = "100%";
    document.querySelector(".timerbar").classList.remove("warn");
    var s0 = $("#secV"); if (s0) { s0.textContent = ar(12); s0.classList.remove("warn"); }

    S.locked = false;
    S.lastTick = -1;
    S.deadline = performance.now() + PER_Q;
    updatePips();
    runTimer();
  }

  function runTimer() {
    cancelAnimationFrame(S.raf);
    function frame() {
      if (S.locked) return;
      var left = S.deadline - performance.now();
      if (left < 0) left = 0;
      $("#timerFill").style.width = (left / PER_Q * 100).toFixed(1) + "%";
      document.querySelector(".timerbar").classList.toggle("warn", left < 3200);
      var sec = Math.ceil(left / 1000);
      var secEl = $("#secV");
      if (secEl) { secEl.textContent = ar(sec); secEl.classList.toggle("warn", left < 3200); }
      if (sec <= 3 && sec > 0 && sec !== S.lastTick) { S.lastTick = sec; sTick(); }
      if (left <= 0) { timeUp(); return; }
      S.raf = requestAnimationFrame(frame);
    }
    S.raf = requestAnimationFrame(frame);
  }

  function answer(idx) {
    if (S.locked) return;
    S.locked = true;
    cancelAnimationFrame(S.raf);

    var it = S.qs[S.i], opts = it._opts, chosen = opts[idx];
    var left = Math.max(0, S.deadline - performance.now());
    var btns = $("#opts").querySelectorAll(".opt");
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].ok) btns[i].classList.add("ok");
      else if (i === idx) btns[i].classList.add("no");
      else btns[i].classList.add("dim");
    }

    if (chosen.ok) {
      S.streak++;
      if (S.streak > S.maxStreak) S.maxStreak = S.streak;
      var bonus = Math.round(left / PER_Q * 100);
      var sBonus = Math.min(100, 20 * (S.streak - 1));
      var gain = 100 + bonus + sBonus;
      S.score += gain;
      S.correct++;
      $("#scoreV").textContent = ar(S.score);
      popup("+" + gain);
      setStreak(S.streak);
      sCorrect();
      buzz(14);
      $("#fb").className = "fb ok";
      $("#fb").textContent = S.streak >= 3 ? "ستريك ×" + ar(S.streak) + " — كمّل كده" : "صح.";
      markPip(true);
      S.i++;
      setTimeout(nextQuestion, 800);
    } else {
      var right = opts.filter(function (o) { return o.ok; }).map(function (o) { return o.t; }).join(" / ");
      S.wrong.push({ q: it.q, your: chosen.t, right: right, x: it.x, bank: it.bank });
      S.streak = 0;
      setStreak(0);
      sWrong();
      buzz([8, 40, 8]);
      document.querySelector(".qcard").classList.add("shake");
      setTimeout(function () { document.querySelector(".qcard").classList.remove("shake"); }, 320);
      $("#fb").className = "fb no";
      $("#fb").textContent = "الصح: " + right;
      markPip(false);
      S.i++;
      setTimeout(nextQuestion, 1500);
    }
  }

  function timeUp() {
    if (S.locked) return;
    S.locked = true;
    cancelAnimationFrame(S.raf);
    var it = S.qs[S.i], opts = it._opts;
    var btns = $("#opts").querySelectorAll(".opt");
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].ok) btns[i].classList.add("ok");
      else btns[i].classList.add("dim");
    }
    var right = opts.filter(function (o) { return o.ok; }).map(function (o) { return o.t; }).join(" / ");
    S.wrong.push({ q: it.q, your: "الوقت خلص", right: right, x: it.x, bank: it.bank });
    S.streak = 0;
    setStreak(0);
    sWrong();
    buzz([20, 60, 20]);
    $("#fb").className = "fb no";
    $("#fb").textContent = "الوقت خلص — الصح: " + right;
    markPip(false);
    S.i++;
    setTimeout(nextQuestion, 1700);
  }

  /* ---------------- end screen ---------------- */
  function rankFor(acc) {
    if (acc === 100) return "كامل العدد";
    if (acc >= 80) return "جامد يا وحش";
    if (acc >= 60) return "مش وحش";
    if (acc >= 40) return "محتاج مراجعة";
    return "البنك ده لسه وحشك";
  }

  function endRound() {
    cancelAnimationFrame(S.raf);
    S.locked = true;
    var total = S.qs.length || 1;
    var acc = Math.round(S.correct / total * 100);
    var isBest = setBest(S.bank, S.score);

    $("#rankV").textContent = rankFor(acc);
    $("#finalScore").textContent = ar(S.score);
    var best = bestFor(S.bank);
    $("#bestLine").innerHTML = isBest
      ? "أعلى سكور جديد في البنك ده."
      : "أعلى سكور في البنك ده: <b>" + ar(best) + "</b>";

    $("#endStats").innerHTML =
      '<div><b>' + ar(S.correct) + "</b><span>صح</span></div>" +
      '<div><b>' + ar(S.wrong.length) + "</b><span>غلط</span></div>" +
      '<div><b>' + ar(S.maxStreak) + "</b><span>أطول ستريك</span></div>" +
      '<div><b>' + ar(acc) + "%</b><span>دقة</span></div>";

    if (S.wrong.length) {
      $("#reviewHead").textContent = "اللي غلطت فيه (" + ar(S.wrong.length) + ")";
      $("#review").innerHTML = S.wrong.map(function (w) {
        return '<div class="rv"><p dir="auto">' + esc(w.q) + "</p>" +
          '<div class="rw"><div><span>إجابتك</span><s><bdi>' + esc(w.your) + "</bdi></s></div>" +
          "<div><span>الصح</span><b><bdi>" + esc(w.right) + "</bdi></b></div></div>" +
          (w.x ? '<p class="ex" dir="auto">' + esc(w.x) + "</p>" : "") +
          "</div>";
      }).join("");
    } else {
      $("#reviewHead").textContent = "مفيش غلط";
      $("#review").innerHTML = '<div class="empty">كل العشرة صح. جرّب بنك تاني أو لف تاني بسرعة أكتر.</div>';
    }

    var link = $("#bankLink");
    if (S.bank !== "mix") {
      link.hidden = false;
      link.href = "index.html#" + S.bank;
      link.textContent = "افتح البنك كامل ←";
    } else {
      link.hidden = true;
    }

    show("#s-end");
    sEnd();
    updateBestChip();
  }

  /* ---------------- events ---------------- */
  $("#bankPick").addEventListener("click", function (e) {
    var b = e.target.closest("[data-k]");
    if (!b) return;
    S.bank = b.getAttribute("data-k");
    renderBankPick();
    tone(700, 0.05, "triangle", 0.05);
  });
  $("#startBtn").addEventListener("click", startRound);
  $("#againBtn").addEventListener("click", startRound);
  $("#changeBtn").addEventListener("click", function () { show("#s-start"); renderBankPick(); });
  $("#quitBtn").addEventListener("click", function () {
    cancelAnimationFrame(S.raf);
    S.locked = true;
    show("#s-start");
    renderBankPick();
  });
  $("#opts").addEventListener("click", function (e) {
    var b = e.target.closest(".opt");
    if (!b) return;
    answer(+b.getAttribute("data-i"));
  });
  document.addEventListener("keydown", function (e) {
    if ($("#s-play").hidden) return;
    var n = "12345".indexOf(e.key);
    if (n >= 0) {
      var btn = $("#opts").querySelector('.opt[data-i="' + n + '"]');
      if (btn) answer(n);
    }
  });

  /* ---------------- boot ---------------- */
  if (!BANKS.length) {
    $("#bankPick").innerHTML = '<div class="empty">البنوك مش محمّلة.</div>';
    $("#startBtn").disabled = true;
    return;
  }
  renderBankPick();
})();
