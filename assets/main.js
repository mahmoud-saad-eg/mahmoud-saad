(function () {
  "use strict";

  var BANKS = window.BANKS || [];
  var PROJECT_BANKS = BANKS.filter(function (b) { return b.key !== "prb"; });

  /* ---------- exam dates: cards and tabs follow exam order ---------- */
  var AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c]; });
  }
  function examLabel(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    if (p.length !== 3) return "";
    var d = parseInt(p[2], 10), m = parseInt(p[1], 10);
    if (!(d > 0 && d < 32 && m > 0 && m < 13)) return "";
    return arNum(d) + " " + AR_MONTHS[m - 1];
  }
  (function orderByExam() {
    var dated = [], undated = [];
    PROJECT_BANKS.forEach(function (b) { (b.exam ? dated : undated).push(b); });
    dated.sort(function (a, b) { return a.exam < b.exam ? -1 : a.exam > b.exam ? 1 : 0; });
    PROJECT_BANKS.length = 0;
    Array.prototype.push.apply(PROJECT_BANKS, undated.concat(dated));
  })();
  var byKey = {};
  BANKS.forEach(function (b) { byKey[b.key] = b; });
  if (byKey.elc) byKey.prb = byKey.elc;   // old problems link opens the merged Electronics bank

  var PAGE = 25;
  var st = {};      // per bank ui state
  var saved = {};   // per bank {answers, marks, revealed}
  var cur = null;
  var homeMode = false;
  var projEl = document.getElementById("projects");
  var homeBtn = document.getElementById("homebtn");
  var toolsEl = document.querySelector(".tools");
  var progWrap = document.querySelector(".progress");

  function storageKey(k) { return k === "bio" ? "bme-qb-v2" : "ms-qb-v3-" + k; }

  function loadSaved(k) {
    if (saved[k]) return saved[k];
    var s = { answers: {}, marks: {}, revealed: {}, steps: {} };
    try {
      var raw = localStorage.getItem(storageKey(k));
      if (raw) {
        var p = JSON.parse(raw);
        s.answers = p.answers || {}; s.marks = p.marks || {}; s.revealed = p.revealed || {};
        s.steps = p.steps || {};
      }
    } catch (e) {}
    saved[k] = s;
    return s;
  }
  function persist() {
    try { localStorage.setItem(storageKey(cur.key), JSON.stringify(saved[cur.key])); } catch (e) {}
  }

  function prepare(b) {
    if (b.items) {
      b.items.forEach(function (it) {
        it.hay = [it.q || "", it.ans || "", it.x || ""];
        if (it.opts) it.opts.forEach(function (o) { it.hay.push(o[1]); });
        if (it.ansLines) it.ansLines.forEach(function (l) { it.hay.push(l); });
        if (it.ans) it.hay.push(it.ans);
        if (it.note) it.hay.push(it.note);
        if (it.steps) it.steps.forEach(function (st) { it.hay.push(st.t || ""); (st.l || []).forEach(function (l) { it.hay.push(l); }); });
        it.hay = it.hay.join(" ").toLowerCase();
      });
    }
    if (!st[b.key]) st[b.key] = { part: "all", q: "", shuffle: false, order: null, marksOnly: false, shown: PAGE };
  }

  var $ = function (s) { return document.querySelector(s); };
  var listEl = $("#list"), countEl = $("#count"), moreBtn = $("#more"),
      progEl = $("#prog"), okEl = $("#okChip"), badEl = $("#badChip"), rateEl = $("#rateChip"),
      noteEl = $("#note"), chipsEl = $("#partChips"), heroEl = $("#hero"),
      footEl = $("#foot"), banksEl = $("#banks");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffleArr(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function partLabel(k) {
    for (var i = 0; i < cur.parts.length; i++) if (cur.parts[i].k === k) return cur.parts[i].label;
    return k;
  }

  /* ---------- tabs ---------- */
  function tabsHtml() {
    return PROJECT_BANKS.map(function (b) {
      var on = b.key === cur.key;
      return '<button class="tab" data-bank="' + b.key + '" aria-pressed="' + on + '">' +
        '<span class="tabglyph" aria-hidden="true">' + esc(b.glyph) + '</span>' +
        '<span class="tabname">' + esc(b.tab) + '</span>' +
        '<span class="tabn">' + b.items.length + '</span></button>';
    }).join("");
  }

  /* ---------- hero ---------- */
  function heroHtml() {
    var stats = cur.parts.map(function (p) {
      return '<div class="stat"><b>' + p.n + '</b><span>' + esc(p.label) + '</span></div>';
    }).join("");
    return '<div class="kicker">' + esc(cur.kicker) + '</div>' +
      '<h1>' + esc(cur.h1) + '</h1>' +
      '<p class="en">' + esc(cur.en) + '</p>' +
      '<div class="by">إعداد <b>Mahmoud Saad</b> · ' + cur.items.length + ' سؤال</div>' +
      '<div class="stats">' + stats + '</div>';
  }

  /* ---------- chips ---------- */
  function chipsHtml() {
    var s = st[cur.key];
    var all = '<button class="chip" data-part="all" aria-pressed="' + (s.part === "all") + '">الكل (' + cur.items.length + ')</button>';
    return all + cur.parts.map(function (p) {
      return '<button class="chip" data-part="' + p.k + '" aria-pressed="' + (s.part === p.k) + '">' +
        esc(p.label) + ' (' + p.n + ')</button>';
    }).join("");
  }

  /* ---------- items ---------- */
  function visible() {
    var s = st[cur.key], sv = saved[cur.key];
    var out = cur.items.filter(function (it) {
      if (s.part !== "all" && it.part !== s.part) return false;
      if (s.marksOnly && !sv.marks[it.id]) return false;
      if (s.q && it.hay.indexOf(s.q) === -1) return false;
      return true;
    });
    if (s.shuffle) {
      if (!s.order || s.order.length !== out.length) s.order = shuffleArr(out.slice());
      out = s.order;
    }
    return out;
  }

  function figHtml(it) {
    if (!it.figs) return "";
    return it.figs.map(function (f) {
      return '<a class="figlink" href="' + f + '" target="_blank" rel="noopener">' +
        '<img class="fig" src="' + f + '" alt="معادلات السؤال من الملف الأصلي" loading="lazy"></a>';
    }).join("");
  }
  function optText(it, k) {
    for (var i = 0; i < it.opts.length; i++) if (it.opts[i][0] === k) return it.opts[i][1];
    return "";
  }
  function optsHtml(it) {
    var sv = saved[cur.key], sel = sv.answers[it.id];
    return '<div class="opts">' + it.opts.map(function (o) {
      var cls = "opt";
      if (sel && it.ans) { if (o[0] === it.ans) cls += " correct"; else if (o[0] === sel) cls += " wrong"; }
      return '<button class="' + cls + '" data-act="pick" data-id="' + it.id + '" data-k="' + o[0] + '" aria-pressed="' + (sel === o[0]) + '">' +
        '<span class="k">' + o[0] + '</span><span class="t">' + esc(o[1]) + '</span></button>';
    }).join("") + '</div>';
  }
  function extraHtml(it) {
    var h = "";
    if (it.x) h += '<div class="expl"><span class="lbl">التفسير</span>' + esc(it.x) + '</div>';
    if (it.flag) h += '<div class="flag"><b>⚠ نقطة محتاجة مراجعة</b>' + esc(it.flag) + '</div>';
    return h;
  }
  function srcTag(it) {
    return it.src === "statement" ? '<span class="tag">من نص السؤال</span>' : "";
  }

  function mcqHtml(it) {
    var sv = saved[cur.key], sel = sv.answers[it.id];
    if (!it.ans) {
      /* item kept from a file that has no answer key: record the pick, never grade it */
      return '<p class="qtext">' + esc(it.q) + '</p>' + figHtml(it) + optsHtml(it) +
        (sel ? '<div class="verdict none"><b>اختيارك اتسجل</b> <span class="en">(' + esc(optText(it, sel)) + ')</span> — السؤال ده مفيش ليه مفتاح إجابة في الملف، فمش بيتصحح.</div>' : '');
    }
    var h = '<p class="qtext">' + esc(it.q) + '</p>' + figHtml(it) + optsHtml(it);
    if (sel) {
      var ok = sel === it.ans;
      h += '<div class="verdict ' + (ok ? "ok" : "no") + '">' +
        (ok ? '<b>✓ إجابة صح</b> <span class="en">(' + it.ans + ')</span>'
            : '<b>✗ غلط — الإجابة الصح: ' + it.ans + '</b> <span class="en">(' + esc(optText(it, it.ans)) + ')</span>') +
        '</div>' + extraHtml(it);
    }
    return h;
  }

  function tfHtml(it) {
    var sv = saved[cur.key], a = sv.answers[it.id];
    var h = '<div class="tfrow">';
    ["True", "False"].forEach(function (v) {
      var cls = "tfbtn";
      if (a) { if (v === it.ans) cls += " correct"; else if (v === a) cls += " wrong"; }
      h += '<button class="' + cls + '" data-act="tf" data-id="' + it.id + '" data-v="' + v + '" aria-pressed="' + (a === v) + '">' +
        (v === "True" ? "صح ✓" : "خطأ ✗") + '</button>';
    });
    h += '</div>';
    if (a) {
      var ok = a === it.ans, ar = function (v) { return v === "True" ? "صح" : "خطأ"; };
      h += '<div class="verdict ' + (ok ? "ok" : "no") + '">' +
        (ok ? '<b>✓ إجابة صح</b>' : '<b>✗ الإجابة الصح: ' + ar(it.ans) + '</b><span class="en"> إجابتك: ' + ar(a) + '</span>') +
        '</div>' + extraHtml(it);
    }
    return h;
  }

  function fillHtml(it) {
    var sv = saved[cur.key], open = sv.revealed[it.id], mark = sv.answers[it.id];
    var gap = open ? '<span class="gap filled">' + esc(it.ans) + '</span>' : '<span class="gap">________</span>';
    var h = '<div class="blankfill">' + esc(it.q).replace(/____/g, gap) + '</div>' +
      '<button class="reveal" data-act="reveal" data-id="' + it.id + '" aria-expanded="' + (open ? "true" : "false") + '">' +
      (open ? "إخفاء الإجابة" : "إظهار الإجابة") + '</button>';
    if (open) {
      h += extraHtml(it) +
        '<div class="selfrow">' +
        '<button class="selfbtn yes" data-act="self" data-id="' + it.id + '" data-v="ok" aria-pressed="' + (mark === "ok") + '">✓ عرفتها</button>' +
        '<button class="selfbtn nope" data-act="self" data-id="' + it.id + '" data-v="no" aria-pressed="' + (mark === "no") + '">✗ غلطت فيها</button>' +
        '</div>';
    }
    return h;
  }

  function essayHtml(it) {
    var sv = saved[cur.key], open = sv.revealed[it.id];
    var h = '<p class="qtext">' + esc(it.q) + '</p>' +
      '<button class="reveal" data-act="reveal" data-id="' + it.id + '" aria-expanded="' + (open ? "true" : "false") + '">' +
      (open ? "إخفاء الإجابة" : "إظهار الإجابة") + '</button>';
    if (open) {
      h += '<div class="answerwrap">';
      if (it.ansLines && it.ansLines.length) {
        h += '<div class="answer"><span class="lbl">الإجابة</span>' +
          it.ansLines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join("") + '</div>';
      }
      if (it.imgNote) h += '<p class="imgnote">' + esc(it.imgNote) + '</p>';
      if (it.pages) {
        h += '<div class="pages">' + it.pages.map(function (p) {
          return '<a href="' + p + '" target="_blank" rel="noopener"><img src="' + p + '" alt="صفحة من الملف الأصلي" loading="lazy"></a>';
        }).join("") + '</div>';
      }
      if (it.arNote) h += '<p class="imgnote">النسخة العربية من الإجابة موجودة في صفحات الملف الأصلية اللي تحت.</p>';
      h += '</div>';
    }
    return h;
  }

  /* ---------- problem bank: step-by-step reveal ---------- */
  function arNum(v) {
    return String(v).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }
  function itemById(id) {
    for (var i = 0; i < cur.items.length; i++) if (cur.items[i].id === id) return cur.items[i];
    return null;
  }
  function stepHtml(st, idx) {
    return '<div class="step">' +
      '<span class="sdot" aria-hidden="true">' + arNum(idx + 1) + '</span>' +
      '<div class="sbody">' +
      (st.t ? '<b class="slabel">' + esc(st.t) + '</b>' : '') +
      (st.l || []).map(function (line) { return '<p class="eq">' + line + '</p>'; }).join("") +
      (st.f ? '<a class="figlink" href="' + st.f + '" target="_blank" rel="noopener"><img class="fig" src="' + st.f + '" alt="شكل من خطوات الحل" loading="lazy"></a>' : '') +
      '</div></div>';
  }
  function stepBar(it, open) {
    var total = it.steps.length, h = '<div class="stepbar">';
    if (open < total) {
      h += '<button class="sbtn go" data-act="stepnext" data-id="' + it.id + '">' +
        (open ? 'الخطوة اللي بعدها' : 'ابدأ الحل خطوة بخطوة') + '</button>';
      if (open > 0) h += '<button class="sbtn all" data-act="stepall" data-id="' + it.id + '">كل الحل مرة واحدة</button>';
    }
    if (open > 0) h += '<button class="sbtn reset" data-act="stepreset" data-id="' + it.id + '">من الأول</button>';
    h += '<span class="scount">' + arNum(open) + ' / ' + arNum(total) + ' خطوة</span>';
    return h + '</div>';
  }
  function stepsHtml(it) {
    var sv = saved[cur.key];
    var open = sv.steps[it.id] || 0;
    if (open > it.steps.length) open = it.steps.length;
    var h = '<p class="qtext">' + esc(it.q) + '</p>' + figHtml(it);
    if (it.note) h += '<div class="expl small"><span class="lbl">ملاحظة</span>' + esc(it.note) + '</div>';
    if (it.flag) h += '<div class="flag"><b>⚠ نقطة محتاجة مراجعة</b>' + esc(it.flag) + '</div>';
    h += '<div class="steps">';
    for (var i = 0; i < open; i++) h += stepHtml(it.steps[i], i);
    h += '</div>';
    h += '<div class="sres"' + (open === it.steps.length ? '' : ' hidden') + '>' +
      '<span class="lbl">الإجابة</span><b>' + it.ans + '</b></div>';
    return h + stepBar(it, open);
  }

  function cardHtml(it, i) {
    var sv = saved[cur.key], marked = sv.marks[it.id] ? " marked" : "";
    var head = '<div class="chead">' +
      '<span class="badge ' + it.part + '">' + esc(partLabel(it.part)) + '</span>' +
      '<span class="qn">#' + it.n + '</span>' + srcTag(it) +
      '<button class="star" data-act="mark" data-id="' + it.id + '" aria-pressed="' + (!!sv.marks[it.id]) + '" aria-label="علّم للمراجعة">' +
      (sv.marks[it.id] ? "★" : "☆") + '</button></div>';
    var body;
    var kind = it.kind || it.part;
    if (kind === "mcq") body = mcqHtml(it);
    else if (kind === "tf") body = '<p class="qtext">' + esc(it.q) + '</p>' + tfHtml(it);
    else if (kind === "fill") body = fillHtml(it);
    else if (kind === "steps") body = stepsHtml(it);
    else body = essayHtml(it);
    return '<article class="card' + marked + '" data-id="' + it.id + '" style="--i:' + (i % 12) + '">' + head + body + '</article>';
  }

  function tally() {
    var sv = saved[cur.key], ok = 0, bad = 0, done = 0, total = 0;
    cur.items.forEach(function (it) {
      if (it.part !== "mcq" && it.part !== "tf" && it.part !== "fill" && it.part !== "match") return;
      if (!it.ans) return;   /* no key in the source file: kept as practice, not scored */
      total++;
      var a = sv.answers[it.id];
      if (!a) return;
      done++;
      if (it.part === "fill") { if (a === "ok") ok++; else bad++; }
      else if (a === it.ans) ok++; else bad++;
    });
    return { ok: ok, bad: bad, done: done, total: total };
  }

  function setScore(s) {
    var o = okEl.querySelector("b"), b = badEl.querySelector("b");
    if (o.textContent !== String(s.ok)) { o.textContent = s.ok; okEl.classList.remove("bump"); void okEl.offsetWidth; okEl.classList.add("bump"); }
    if (b.textContent !== String(s.bad)) { b.textContent = s.bad; badEl.classList.remove("bump"); void badEl.offsetWidth; badEl.classList.add("bump"); }
    var rate = rateEl.querySelector("b");
    rate.textContent = s.done ? arNum(Math.round(s.ok / s.done * 100)) + "٪" : "—";
    progEl.style.width = s.total ? Math.round(s.done / s.total * 100) + "%" : "0%";
  }

  /* ---------- step reveal (mutates only the tapped card) ---------- */
  function refreshBar(card, it, open) {
    var bar = card.querySelector(".stepbar");
    if (bar) bar.outerHTML = stepBar(it, open);
  }
  function revealUpTo(card, it, from, to) {
    var box = card.querySelector(".steps");
    var html = "";
    for (var i = from; i < to; i++) html += stepHtml(it.steps[i], i);
    box.insertAdjacentHTML("beforeend", html);
  }
  function advanceStep(btn) {
    var card = btn.closest(".card"), id = btn.getAttribute("data-id"), it = itemById(id);
    if (!card || !it) return;
    var sv = saved[cur.key], open = sv.steps[id] || 0;
    if (open >= it.steps.length) return;
    revealUpTo(card, it, open, open + 1);
    sv.steps[id] = open + 1;
    persist();
    refreshBar(card, it, open + 1);
    if (open + 1 === it.steps.length) {
      var res = card.querySelector(".sres");
      if (res) { res.hidden = false; res.classList.add("pop"); }
    }
  }
  function allSteps(btn) {
    var card = btn.closest(".card"), id = btn.getAttribute("data-id"), it = itemById(id);
    if (!card || !it) return;
    var sv = saved[cur.key], open = sv.steps[id] || 0;
    revealUpTo(card, it, open, it.steps.length);
    sv.steps[id] = it.steps.length;
    persist();
    refreshBar(card, it, it.steps.length);
    var res = card.querySelector(".sres");
    if (res) { res.hidden = false; res.classList.add("pop"); }
  }
  function resetSteps(btn) {
    var card = btn.closest(".card"), id = btn.getAttribute("data-id"), it = itemById(id);
    if (!card || !it) return;
    var sv = saved[cur.key];
    var box = card.querySelector(".steps");
    if (box) box.innerHTML = "";
    sv.steps[id] = 0;
    persist();
    refreshBar(card, it, 0);
    var res = card.querySelector(".sres");
    if (res) { res.hidden = true; res.classList.remove("pop"); }
  }

  function render() {
    var s = st[cur.key];
    var items = visible();
    var slice = items.slice(0, s.shown);
    listEl.innerHTML = slice.length ? slice.map(cardHtml).join("") :
      '<div class="empty">مفيش أسئلة مطابقة للفلتر أو البحث ده.</div>';
    countEl.textContent = items.length ? Math.min(s.shown, items.length) + " من " + items.length + " سؤال" : "";
    moreBtn.hidden = items.length <= s.shown;
    moreBtn.textContent = "عرض " + Math.min(PAGE, Math.max(0, items.length - s.shown)) + " سؤال كمان (" + Math.max(0, items.length - s.shown) + " فاضل)";
    setScore(tally());
  }

  /* ---------- projects home ---------- */
  function projectsHtml() {
    var total = 0;
    PROJECT_BANKS.forEach(function (b) { total += b.items.length; });
     var cards = PROJECT_BANKS.map(function (b) {
           var sub = (b.kicker || "").trim();
           var dt = examLabel(b.exam);
           return '<a class="pcard theme-' + b.theme + '" href="#' + b.key + '"' +
                   (b.exam ? ' data-exam="' + esc(b.exam) + '"' : '') + '>' +
                   '<span class="pglyph" aria-hidden="true">' + esc(b.glyph) + '</span>' +
                   '<span class="prow"><span class="pname">' + esc(b.tab) + '</span>' +
                   (dt ? '<span class="pexam" title="تاريخ الامتحان">' + esc(dt) + '</span>' : '') + '</span>' +
                   (sub ? '<span class="psub">' + esc(sub) + '</span>' : '') +
                   '<span class="pfoot"><span class="pn"><b>' + b.items.length + '</b> سؤال</span>' +
                   '<span class="parrow">افتح &#8592;</span></span></a>';
     }).join("");
      return '<div class="phead"><div class="pk">Projects</div><h1>المشاريع</h1>' +
            '<p>' + PROJECT_BANKS.length + ' بنوك أسئلة، ' + total + ' سؤال. اختار بنك وهتلاقي كل حاجة جواه.</p></div>' +
            '<div class="pgrid">' + cards + '</div>';
  }

  function showHome() {
    homeMode = true;
    document.body.className = "theme-bio";
    document.body.setAttribute("data-bank", "home");
    $("#mark").textContent = "MS";
    $("#brandSub").textContent = "المشاريع";
    var scoreEl = document.querySelector(".score");
    if (scoreEl) scoreEl.style.display = "none";
    banksEl.style.display = "none";
    if (progWrap) progWrap.style.display = "none";
    if (toolsEl) toolsEl.style.display = "none";
    heroEl.style.display = "none";
    listEl.style.display = "none";
    moreBtn.style.display = "none";
    footEl.style.display = "none";
    if (homeBtn) homeBtn.hidden = true;
    projEl.hidden = false;
    projEl.innerHTML = projectsHtml();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderAll() {
    homeMode = false;
    projEl.hidden = true;
    projEl.innerHTML = "";
    banksEl.style.display = "";
    if (progWrap) progWrap.style.display = "";
    if (toolsEl) toolsEl.style.display = "";
    heroEl.style.display = "";
    listEl.style.display = "";
    moreBtn.style.display = "";
    footEl.style.display = "";
    if (homeBtn) { homeBtn.hidden = false; homeBtn.textContent = "المشاريع ←"; }
    var scoreEl = document.querySelector(".score");
    if (scoreEl) scoreEl.style.display = "";
    document.body.className = "theme-" + cur.theme;
    document.body.setAttribute("data-bank", cur.key);
    $("#mark").textContent = cur.glyph;
    $("#brandSub").textContent = cur.tab;
    banksEl.innerHTML = tabsHtml();
    var onTab = banksEl.querySelector('.tab[aria-pressed="true"]');
    function centerTab() {
      if (!onTab || !onTab.offsetWidth) return;
      var target = onTab.offsetLeft - (banksEl.clientWidth - onTab.offsetWidth) / 2;
      if (banksEl.scrollLeft >= 0) { banksEl.scrollLeft = target; }
      else { banksEl.scrollLeft = -target; }
      if (onTab.scrollIntoView) { try { onTab.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {} }
    }
    centerTab();
    setTimeout(centerTab, 60);
    setTimeout(centerTab, 260);
    heroEl.innerHTML = heroHtml();
    chipsEl.innerHTML = chipsHtml();
    noteEl.textContent = cur.note;
    footEl.innerHTML = '<b>Prepared by Mahmoud Saad</b><br>المصدر: <span class="src">' + esc(cur.src) + '</span><br>' +
      'الأسئلة منقولة زي ما هي من ملفات الدكتور، والموقع شغّال أوفلاين بعد أول تحميل.';
    var s = st[cur.key];
    var qBox = $("#q");
    if (qBox && qBox.value !== (s.q || "")) qBox.value = s.q || "";
    $("#shuffle").setAttribute("aria-pressed", String(s.shuffle));
    $("#marksOnly").setAttribute("aria-pressed", String(s.marksOnly));
    render();
  }

  function switchTo(k) {
    if (!byKey[k]) k = BANKS[0].key;
    if (cur && cur.key === k && !homeMode) return;
    cur = byKey[k];
    prepare(cur);
    loadSaved(k);
    if (location.hash.slice(1) !== k) history.replaceState(null, "", "#" + k);
    renderAll();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- events ---------- */
  banksEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-bank]");
    if (b) switchTo(b.getAttribute("data-bank"));
  });

  chipsEl.addEventListener("click", function (e) {
    var c = e.target.closest("[data-part]");
    if (!c) return;
    var s = st[cur.key];
    s.part = c.getAttribute("data-part"); s.shown = PAGE; s.order = null;
    chipsEl.innerHTML = chipsHtml();
    render();
  });

  listEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var id = b.getAttribute("data-id"), act = b.getAttribute("data-act"), sv = saved[cur.key];
    if (act === "mark") {
      if (sv.marks[id]) delete sv.marks[id]; else sv.marks[id] = true;
    } else if (act === "pick") {
      var k = b.getAttribute("data-k");
      if (sv.answers[id] === k) delete sv.answers[id]; else sv.answers[id] = k;
    } else if (act === "tf") {
      var v = b.getAttribute("data-v");
      if (sv.answers[id] === v) delete sv.answers[id]; else sv.answers[id] = v;
    } else if (act === "self") {
      var svv = b.getAttribute("data-v");
      if (sv.answers[id] === svv) delete sv.answers[id]; else sv.answers[id] = svv;
    } else if (act === "reveal") {
      if (sv.revealed[id]) delete sv.revealed[id]; else sv.revealed[id] = true;
    } else if (act === "stepnext") {
      advanceStep(b); return;
    } else if (act === "stepall") {
      allSteps(b); return;
    } else if (act === "stepreset") {
      resetSteps(b); return;
    }
    persist(); render();
  });

  var qEl = $("#q"), tmr = null;
  qEl.addEventListener("input", function () {
    clearTimeout(tmr);
  "use strict";

  var BANKS = window.BANKS || [];
  var PROJECT_BANKS = BANKS.filter(function (b) { return b.key !== "prb"; });

  /* ---------- exam dates: cards and tabs follow exam order ---------- */
  var AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c]; });
  }
  function examLabel(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    if (p.length !== 3) return "";
    var d = parseInt(p[2], 10), m = parseInt(p[1], 10);
    if (!(d > 0 && d < 32 && m > 0 && m < 13)) return "";
    return arNum(d) + " " + AR_MONTHS[m - 1];
  }
  (function orderByExam() {
    var dated = [], undated = [];
    PROJECT_BANKS.forEach(function (b) { (b.exam ? dated : undated).push(b); });
    dated.sort(function (a, b) { return a.exam < b.exam ? -1 : a.exam > b.exam ? 1 : 0; });
    PROJECT_BANKS.length = 0;
    Array.prototype.push.apply(PROJECT_BANKS, undated.concat(dated));
  })();
  var byKey = {};
  BANKS.forEach(function (b) { byKey[b.key] = b; });
  if (byKey.elc) byKey.prb = byKey.elc;   // old problems link opens the merged Electronics bank

  var PAGE = 25;
  var st = {};      // per bank ui state
  var saved = {};   // per bank {answers, marks, revealed}
  var cur = null;
  var homeMode = false;
  var projEl = document.getElementById("projects");
  var homeBtn = document.getElementById("homebtn");
  var toolsEl = document.querySelector(".tools");
  var progWrap = document.querySelector(".progress");

  function storageKey(k) { return k === "bio" ? "bme-qb-v2" : "ms-qb-v3-" + k; }

  function loadSaved(k) {
    if (saved[k]) return saved[k];
    var s = { answers: {}, marks: {}, revealed: {}, steps: {} };
    try {
      var raw = localStorage.getItem(storageKey(k));
      if (raw) {
        var p = JSON.parse(raw);
        s.answers = p.answers || {}; s.marks = p.marks || {}; s.revealed = p.revealed || {};
        s.steps = p.steps || {};
      }
    } catch (e) {}
    saved[k] = s;
    return s;
  }
  function persist() {
    try { localStorage.setItem(storageKey(cur.key), JSON.stringify(saved[cur.key])); } catch (e) {}
  }

  function prepare(b) {
    if (b.items) {
      b.items.forEach(function (it) {
        it.hay = [it.q || "", it.ans || "", it.x || ""];
        if (it.opts) it.opts.forEach(function (o) { it.hay.push(o[1]); });
        if (it.ansLines) it.ansLines.forEach(function (l) { it.hay.push(l); });
        if (it.ans) it.hay.push(it.ans);
        if (it.note) it.hay.push(it.note);
        if (it.steps) it.steps.forEach(function (st) { it.hay.push(st.t || ""); (st.l || []).forEach(function (l) { it.hay.push(l); }); });
        it.hay = it.hay.join(" ").toLowerCase();
      });
    }
    if (!st[b.key]) st[b.key] = { part: "all", q: "", shuffle: false, order: null, marksOnly: false, shown: PAGE };
  }

  var $ = function (s) { return document.querySelector(s); };
  var listEl = $("#list"), countEl = $("#count"), moreBtn = $("#more"),
      progEl = $("#prog"), okEl = $("#okChip"), badEl = $("#badChip"), rateEl = $("#rateChip"),
      noteEl = $("#note"), chipsEl = $("#partChips"), heroEl = $("#hero"),
      footEl = $("#foot"), banksEl = $("#banks");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffleArr(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function partLabel(k) {
    for (var i = 0; i < cur.parts.length; i++) if (cur.parts[i].k === k) return cur.parts[i].label;
    return k;
  }

  /* ---------- tabs ---------- */
  function tabsHtml() {
    return PROJECT_BANKS.map(function (b) {
      var on = b.key === cur.key;
      return '<button class="tab" data-bank="' + b.key + '" aria-pressed="' + on + '">' +
        '<span class="tabglyph" aria-hidden="true">' + esc(b.glyph) + '</span>' +
        '<span class="tabname">' + esc(b.tab) + '</span>' +
        '<span class="tabn">' + b.items.length + '</span></button>';
    }).join("");
  }

  /* ---------- hero ---------- */
  function heroHtml() {
    var stats = cur.parts.map(function (p) {
      return '<div class="stat"><b>' + p.n + '</b><span>' + esc(p.label) + '</span></div>';
    }).join("");
    return '<div class="kicker">' + esc(cur.kicker) + '</div>' +
      '<h1>' + esc(cur.h1) + '</h1>' +
      '<p class="en">' + esc(cur.en) + '</p>' +
      '<div class="by">إعداد <b>Mahmoud Saad</b> · ' + cur.items.length + ' سؤال</div>' +
      '<div class="stats">' + stats + '</div>';
  }

  /* ---------- chips ---------- */
  function chipsHtml() {
    var s = st[cur.key];
    var all = '<button class="chip" data-part="all" aria-pressed="' + (s.part === "all") + '">الكل (' + cur.items.length + ')</button>';
    return all + cur.parts.map(function (p) {
      return '<button class="chip" data-part="' + p.k + '" aria-pressed="' + (s.part === p.k) + '">' +
        esc(p.label) + ' (' + p.n + ')</button>';
    }).join("");
  }

  /* ---------- items ---------- */
  function visible() {
    var s = st[cur.key], sv = saved[cur.key];
    var out = cur.items.filter(function (it) {
      if (s.part !== "all" && it.part !== s.part) return false;
      if (s.marksOnly && !sv.marks[it.id]) return false;
      if (s.q && it.hay.indexOf(s.q) === -1) return false;
      return true;
    });
    if (s.shuffle) {
      if (!s.order || s.order.length !== out.length) s.order = shuffleArr(out.slice());
      out = s.order;
    }
    return out;
  }

  function figHtml(it) {
    if (!it.figs) return "";
    return it.figs.map(function (f) {
      return '<a class="figlink" href="' + f + '" target="_blank" rel="noopener">' +
        '<img class="fig" src="' + f + '" alt="معادلات السؤال من الملف الأصلي" loading="lazy"></a>';
    }).join("");
  }
  function optText(it, k) {
    for (var i = 0; i < it.opts.length; i++) if (it.opts[i][0] === k) return it.opts[i][1];
    return "";
  }
  function optsHtml(it) {
    var sv = saved[cur.key], sel = sv.answers[it.id];
    return '<div class="opts">' + it.opts.map(function (o) {
      var cls = "opt";
      if (sel && it.ans) { if (o[0] === it.ans) cls += " correct"; else if (o[0] === sel) cls += " wrong"; }
      return '<button class="' + cls + '" data-act="pick" data-id="' + it.id + '" data-k="' + o[0] + '" aria-pressed="' + (sel === o[0]) + '">' +
        '<span class="k">' + o[0] + '</span><span class="t">' + esc(o[1]) + '</span></button>';
    }).join("") + '</div>';
  }
  function extraHtml(it) {
    var h = "";
    if (it.x) h += '<div class="expl"><span class="lbl">التفسير</span>' + esc(it.x) + '</div>';
    if (it.flag) h += '<div class="flag"><b>⚠ نقطة محتاجة مراجعة</b>' + esc(it.flag) + '</div>';
    return h;
  }
  function srcTag(it) {
    return it.src === "statement" ? '<span class="tag">من نص السؤال</span>' : "";
  }

  function mcqHtml(it) {
    var sv = saved[cur.key], sel = sv.answers[it.id];
    if (!it.ans) {
      /* item kept from a file that has no answer key: record the pick, never grade it */
      return '<p class="qtext">' + esc(it.q) + '</p>' + figHtml(it) + optsHtml(it) +
        (sel ? '<div class="verdict none"><b>اختيارك اتسجل</b> <span class="en">(' + esc(optText(it, sel)) + ')</span> — السؤال ده مفيش ليه مفتاح إجابة في الملف، فمش بيتصحح.</div>' : '');
    }
    var h = '<p class="qtext">' + esc(it.q) + '</p>' + figHtml(it) + optsHtml(it);
    if (sel) {
      var ok = sel === it.ans;
      h += '<div class="verdict ' + (ok ? "ok" : "no") + '">' +
        (ok ? '<b>✓ إجابة صح</b> <span class="en">(' + it.ans + ')</span>'
            : '<b>✗ غلط — الإجابة الصح: ' + it.ans + '</b> <span class="en">(' + esc(optText(it, it.ans)) + ')</span>') +
        '</div>' + extraHtml(it);
    }
    return h;
  }

  function tfHtml(it) {
    var sv = saved[cur.key], a = sv.answers[it.id];
    var h = '<div class="tfrow">';
    ["True", "False"].forEach(function (v) {
      var cls = "tfbtn";
      if (a) { if (v === it.ans) cls += " correct"; else if (v === a) cls += " wrong"; }
      h += '<button class="' + cls + '" data-act="tf" data-id="' + it.id + '" data-v="' + v + '" aria-pressed="' + (a === v) + '">' +
        (v === "True" ? "صح ✓" : "خطأ ✗") + '</button>';
    });
    h += '</div>';
    if (a) {
      var ok = a === it.ans, ar = function (v) { return v === "True" ? "صح" : "خطأ"; };
      h += '<div class="verdict ' + (ok ? "ok" : "no") + '">' +
        (ok ? '<b>✓ إجابة صح</b>' : '<b>✗ الإجابة الصح: ' + ar(it.ans) + '</b><span class="en"> إجابتك: ' + ar(a) + '</span>') +
        '</div>' + extraHtml(it);
    }
    return h;
  }

  function fillHtml(it) {
    var sv = saved[cur.key], open = sv.revealed[it.id], mark = sv.answers[it.id];
    var gap = open ? '<span class="gap filled">' + esc(it.ans) + '</span>' : '<span class="gap">________</span>';
    var h = '<div class="blankfill">' + esc(it.q).replace(/____/g, gap) + '</div>' +
      '<button class="reveal" data-act="reveal" data-id="' + it.id + '" aria-expanded="' + (open ? "true" : "false") + '">' +
      (open ? "إخفاء الإجابة" : "إظهار الإجابة") + '</button>';
    if (open) {
      h += extraHtml(it) +
        '<div class="selfrow">' +
        '<button class="selfbtn yes" data-act="self" data-id="' + it.id + '" data-v="ok" aria-pressed="' + (mark === "ok") + '">✓ عرفتها</button>' +
        '<button class="selfbtn nope" data-act="self" data-id="' + it.id + '" data-v="no" aria-pressed="' + (mark === "no") + '">✗ غلطت فيها</button>' +
        '</div>';
    }
    return h;
  }

  function essayHtml(it) {
    var sv = saved[cur.key], open = sv.revealed[it.id];
    var h = '<p class="qtext">' + esc(it.q) + '</p>' +
      '<button class="reveal" data-act="reveal" data-id="' + it.id + '" aria-expanded="' + (open ? "true" : "false") + '">' +
      (open ? "إخفاء الإجابة" : "إظهار الإجابة") + '</button>';
    if (open) {
      h += '<div class="answerwrap">';
      if (it.ansLines && it.ansLines.length) {
        h += '<div class="answer"><span class="lbl">الإجابة</span>' +
          it.ansLines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join("") + '</div>';
      }
      if (it.imgNote) h += '<p class="imgnote">' + esc(it.imgNote) + '</p>';
      if (it.pages) {
        h += '<div class="pages">' + it.pages.map(function (p) {
          return '<a href="' + p + '" target="_blank" rel="noopener"><img src="' + p + '" alt="صفحة من الملف الأصلي" loading="lazy"></a>';
        }).join("") + '</div>';
      }
      if (it.arNote) h += '<p class="imgnote">النسخة العربية من الإجابة موجودة في صفحات الملف الأصلية اللي تحت.</p>';
      h += '</div>';
    }
    return h;
  }

  /* ---------- problem bank: step-by-step reveal ---------- */
  function arNum(v) {
    return String(v).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }
  function itemById(id) {
    for (var i = 0; i < cur.items.length; i++) if (cur.items[i].id === id) return cur.items[i];
    return null;
  }
  function stepHtml(st, idx) {
    return '<div class="step">' +
      '<span class="sdot" aria-hidden="true">' + arNum(idx + 1) + '</span>' +
      '<div class="sbody">' +
      (st.t ? '<b class="slabel">' + esc(st.t) + '</b>' : '') +
      (st.l || []).map(function (line) { return '<p class="eq">' + line + '</p>'; }).join("") +
      (st.f ? '<a class="figlink" href="' + st.f + '" target="_blank" rel="noopener"><img class="fig" src="' + st.f + '" alt="شكل من خطوات الحل" loading="lazy"></a>' : '') +
      '</div></div>';
  }
  function stepBar(it, open) {
    var total = it.steps.length, h = '<div class="stepbar">';
    if (open < total) {
      h += '<button class="sbtn go" data-act="stepnext" data-id="' + it.id + '">' +
        (open ? 'الخطوة اللي بعدها' : 'ابدأ الحل خطوة بخطوة') + '</button>';
      if (open > 0) h += '<button class="sbtn all" data-act="stepall" data-id="' + it.id + '">كل الحل مرة واحدة</button>';
    }
    if (open > 0) h += '<button class="sbtn reset" data-act="stepreset" data-id="' + it.id + '">من الأول</button>';
    h += '<span class="scount">' + arNum(open) + ' / ' + arNum(total) + ' خطوة</span>';
    return h + '</div>';
  }
  function stepsHtml(it) {
    var sv = saved[cur.key];
    var open = sv.steps[it.id] || 0;
    if (open > it.steps.length) open = it.steps.length;
    var h = '<p class="qtext">' + esc(it.q) + '</p>' + figHtml(it);
    if (it.note) h += '<div class="expl small"><span class="lbl">ملاحظة</span>' + esc(it.note) + '</div>';
    if (it.flag) h += '<div class="flag"><b>⚠ نقطة محتاجة مراجعة</b>' + esc(it.flag) + '</div>';
    h += '<div class="steps">';
    for (var i = 0; i < open; i++) h += stepHtml(it.steps[i], i);
    h += '</div>';
    h += '<div class="sres"' + (open === it.steps.length ? '' : ' hidden') + '>' +
      '<span class="lbl">الإجابة</span><b>' + it.ans + '</b></div>';
    return h + stepBar(it, open);
  }

  function cardHtml(it, i) {
    var sv = saved[cur.key], marked = sv.marks[it.id] ? " marked" : "";
    var head = '<div class="chead">' +
      '<span class="badge ' + it.part + '">' + esc(partLabel(it.part)) + '</span>' +
      '<span class="qn">#' + it.n + '</span>' + srcTag(it) +
      '<button class="star" data-act="mark" data-id="' + it.id + '" aria-pressed="' + (!!sv.marks[it.id]) + '" aria-label="علّم للمراجعة">' +
      (sv.marks[it.id] ? "★" : "☆") + '</button></div>';
    var body;
    var kind = it.kind || it.part;
    if (kind === "mcq") body = mcqHtml(it);
    else if (kind === "tf") body = '<p class="qtext">' + esc(it.q) + '</p>' + tfHtml(it);
    else if (kind === "fill") body = fillHtml(it);
    else if (kind === "steps") body = stepsHtml(it);
    else body = essayHtml(it);
    return '<article class="card' + marked + '" data-id="' + it.id + '" style="--i:' + (i % 12) + '">' + head + body + '</article>';
  }

  function tally() {
    var sv = saved[cur.key], ok = 0, bad = 0, done = 0, total = 0;
    cur.items.forEach(function (it) {
      if (it.part !== "mcq" && it.part !== "tf" && it.part !== "fill" && it.part !== "match") return;
      if (!it.ans) return;   /* no key in the source file: kept as practice, not scored */
      total++;
      var a = sv.answers[it.id];
      if (!a) return;
      done++;
      if (it.part === "fill") { if (a === "ok") ok++; else bad++; }
      else if (a === it.ans) ok++; else bad++;
    });
    return { ok: ok, bad: bad, done: done, total: total };
  }

  function setScore(s) {
    var o = okEl.querySelector("b"), b = badEl.querySelector("b");
    if (o.textContent !== String(s.ok)) { o.textContent = s.ok; okEl.classList.remove("bump"); void okEl.offsetWidth; okEl.classList.add("bump"); }
    if (b.textContent !== String(s.bad)) { b.textContent = s.bad; badEl.classList.remove("bump"); void badEl.offsetWidth; badEl.classList.add("bump"); }
    if (rateEl) {
      var rate = rateEl.querySelector("b");
      if (rate) rate.textContent = s.done ? arNum(Math.round(s.ok / s.done * 100)) + "٪" : "—";
    }
    progEl.style.width = s.total ? Math.round(s.done / s.total * 100) + "%" : "0%";
  }

  /* ---------- step reveal (mutates only the tapped card) ---------- */
  function refreshBar(card, it, open) {
    var bar = card.querySelector(".stepbar");
    if (bar) bar.outerHTML = stepBar(it, open);
  }
  function revealUpTo(card, it, from, to) {
    var box = card.querySelector(".steps");
    var html = "";
    for (var i = from; i < to; i++) html += stepHtml(it.steps[i], i);
    box.insertAdjacentHTML("beforeend", html);
  }
  function advanceStep(btn) {
    var card = btn.closest(".card"), id = btn.getAttribute("data-id"), it = itemById(id);
    if (!card || !it) return;
    var sv = saved[cur.key], open = sv.steps[id] || 0;
    if (open >= it.steps.length) return;
    revealUpTo(card, it, open, open + 1);
    sv.steps[id] = open + 1;
    persist();
    refreshBar(card, it, open + 1);
    if (open + 1 === it.steps.length) {
      var res = card.querySelector(".sres");
      if (res) { res.hidden = false; res.classList.add("pop"); }
    }
  }
  function allSteps(btn) {
    var card = btn.closest(".card"), id = btn.getAttribute("data-id"), it = itemById(id);
    if (!card || !it) return;
    var sv = saved[cur.key], open = sv.steps[id] || 0;
    revealUpTo(card, it, open, it.steps.length);
    sv.steps[id] = it.steps.length;
    persist();
    refreshBar(card, it, it.steps.length);
    var res = card.querySelector(".sres");
    if (res) { res.hidden = false; res.classList.add("pop"); }
  }
  function resetSteps(btn) {
    var card = btn.closest(".card"), id = btn.getAttribute("data-id"), it = itemById(id);
    if (!card || !it) return;
    var sv = saved[cur.key];
    var box = card.querySelector(".steps");
    if (box) box.innerHTML = "";
    sv.steps[id] = 0;
    persist();
    refreshBar(card, it, 0);
    var res = card.querySelector(".sres");
    if (res) { res.hidden = true; res.classList.remove("pop"); }
  }

  function render() {
    var s = st[cur.key];
    var items = visible();
    var slice = items.slice(0, s.shown);
    listEl.innerHTML = slice.length ? slice.map(cardHtml).join("") :
      '<div class="empty">مفيش أسئلة مطابقة للفلتر أو البحث ده.</div>';
    countEl.textContent = items.length ? Math.min(s.shown, items.length) + " من " + items.length + " سؤال" : "";
    moreBtn.hidden = items.length <= s.shown;
    moreBtn.textContent = "عرض " + Math.min(PAGE, Math.max(0, items.length - s.shown)) + " سؤال كمان (" + Math.max(0, items.length - s.shown) + " فاضل)";
    setScore(tally());
  }

  /* ---------- projects home ---------- */
  function projectsHtml() {
    var total = 0;
    PROJECT_BANKS.forEach(function (b) { total += b.items.length; });
     var cards = PROJECT_BANKS.map(function (b) {
           var sub = (b.kicker || "").trim();
           var dt = examLabel(b.exam);
           return '<a class="pcard theme-' + b.theme + '" href="#' + b.key + '"' +
                   (b.exam ? ' data-exam="' + esc(b.exam) + '"' : '') + '>' +
                   '<span class="pglyph" aria-hidden="true">' + esc(b.glyph) + '</span>' +
                   '<span class="prow"><span class="pname">' + esc(b.tab) + '</span>' +
                   (dt ? '<span class="pexam" title="تاريخ الامتحان">' + esc(dt) + '</span>' : '') + '</span>' +
                   (sub ? '<span class="psub">' + esc(sub) + '</span>' : '') +
                   '<span class="pfoot"><span class="pn"><b>' + b.items.length + '</b> سؤال</span>' +
                   '<span class="parrow">افتح &#8592;</span></span></a>';
     }).join("");
      return '<div class="phead"><div class="pk">Projects</div><h1>المشاريع</h1>' +
            '<p>' + PROJECT_BANKS.length + ' بنوك أسئلة، ' + total + ' سؤال. اختار بنك وهتلاقي كل حاجة جواه.</p></div>' +
            '<div class="pgrid">' + cards + '</div>';
  }

  function showHome() {
    homeMode = true;
    document.body.className = "theme-bio";
    document.body.setAttribute("data-bank", "home");
    $("#mark").textContent = "MS";
    $("#brandSub").textContent = "المشاريع";
    var scoreEl = document.querySelector(".score");
    if (scoreEl) scoreEl.style.display = "none";
    banksEl.style.display = "none";
    if (progWrap) progWrap.style.display = "none";
    if (toolsEl) toolsEl.style.display = "none";
    heroEl.style.display = "none";
    listEl.style.display = "none";
    moreBtn.style.display = "none";
    footEl.style.display = "none";
    if (homeBtn) homeBtn.hidden = true;
    projEl.hidden = false;
    projEl.innerHTML = projectsHtml();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderAll() {
    homeMode = false;
    projEl.hidden = true;
    projEl.innerHTML = "";
    banksEl.style.display = "";
    if (progWrap) progWrap.style.display = "";
    if (toolsEl) toolsEl.style.display = "";
    heroEl.style.display = "";
    listEl.style.display = "";
    moreBtn.style.display = "";
    footEl.style.display = "";
    if (homeBtn) { homeBtn.hidden = false; homeBtn.textContent = "المشاريع ←"; }
    var scoreEl = document.querySelector(".score");
    if (scoreEl) scoreEl.style.display = "";
    document.body.className = "theme-" + cur.theme;
    document.body.setAttribute("data-bank", cur.key);
    $("#mark").textContent = cur.glyph;
    $("#brandSub").textContent = cur.tab;
    banksEl.innerHTML = tabsHtml();
    var onTab = banksEl.querySelector('.tab[aria-pressed="true"]');
    function centerTab() {
      if (!onTab || !onTab.offsetWidth) return;
      var target = onTab.offsetLeft - (banksEl.clientWidth - onTab.offsetWidth) / 2;
      if (banksEl.scrollLeft >= 0) { banksEl.scrollLeft = target; }
      else { banksEl.scrollLeft = -target; }
      if (onTab.scrollIntoView) { try { onTab.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {} }
    }
    centerTab();
    setTimeout(centerTab, 60);
    setTimeout(centerTab, 260);
    heroEl.innerHTML = heroHtml();
    chipsEl.innerHTML = chipsHtml();
    noteEl.textContent = cur.note;
    footEl.innerHTML = '<b>Prepared by Mahmoud Saad</b><br>المصدر: <span class="src">' + esc(cur.src) + '</span><br>' +
      'الأسئلة منقولة زي ما هي من ملفات الدكتور، والموقع شغّال أوفلاين بعد أول تحميل.';
    var s = st[cur.key];
    var qBox = $("#q");
    if (qBox && qBox.value !== (s.q || "")) qBox.value = s.q || "";
    $("#shuffle").setAttribute("aria-pressed", String(s.shuffle));
    $("#marksOnly").setAttribute("aria-pressed", String(s.marksOnly));
    render();
  }

  function switchTo(k) {
    if (!byKey[k]) k = BANKS[0].key;
    if (cur && cur.key === k && !homeMode) return;
    cur = byKey[k];
    prepare(cur);
    loadSaved(k);
    if (location.hash.slice(1) !== k) history.replaceState(null, "", "#" + k);
    renderAll();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- events ---------- */
  banksEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-bank]");
    if (b) switchTo(b.getAttribute("data-bank"));
  });

  chipsEl.addEventListener("click", function (e) {
    var c = e.target.closest("[data-part]");
    if (!c) return;
    var s = st[cur.key];
    s.part = c.getAttribute("data-part"); s.shown = PAGE; s.order = null;
    chipsEl.innerHTML = chipsHtml();
    render();
  });

  listEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var id = b.getAttribute("data-id"), act = b.getAttribute("data-act"), sv = saved[cur.key];
    if (act === "mark") {
      if (sv.marks[id]) delete sv.marks[id]; else sv.marks[id] = true;
    } else if (act === "pick") {
      var k = b.getAttribute("data-k");
      if (sv.answers[id] === k) delete sv.answers[id]; else sv.answers[id] = k;
    } else if (act === "tf") {
      var v = b.getAttribute("data-v");
      if (sv.answers[id] === v) delete sv.answers[id]; else sv.answers[id] = v;
    } else if (act === "self") {
      var svv = b.getAttribute("data-v");
      if (sv.answers[id] === svv) delete sv.answers[id]; else sv.answers[id] = svv;
    } else if (act === "reveal") {
      if (sv.revealed[id]) delete sv.revealed[id]; else sv.revealed[id] = true;
    } else if (act === "stepnext") {
      advanceStep(b); return;
    } else if (act === "stepall") {
      allSteps(b); return;
    } else if (act === "stepreset") {
      resetSteps(b); return;
    }
    persist(); render();
  });

  var qEl = $("#q"), tmr = null;
  qEl.addEventListener("input", function () {
    clearTimeout(tmr);
    tmr = setTimeout(function () {
      st[cur.key].q = qEl.value.trim().toLowerCase();
      st[cur.key].shown = PAGE; render();
    }, 140);
  });

  $("#shuffle").addEventListener("click", function () {
    var s = st[cur.key];
    s.shuffle = !s.shuffle; s.order = null; s.shown = PAGE;
    this.setAttribute("aria-pressed", String(s.shuffle));
    render();
  });
  $("#marksOnly").addEventListener("click", function () {
    var s = st[cur.key];
    s.marksOnly = !s.marksOnly; s.shown = PAGE;
    this.setAttribute("aria-pressed", String(s.marksOnly));
    render();
  });
  moreBtn.addEventListener("click", function () { st[cur.key].shown += PAGE; render(); });
  $("#reset").addEventListener("click", function () {
    if (!confirm("أمسح كل إجاباتك ودرجاتك وعلامات المراجعة في البنك ده؟")) return;
    saved[cur.key] = { answers: {}, marks: {}, revealed: {} };
    persist(); render();
  });

  window.addEventListener("hashchange", function () {
    var k = location.hash.slice(1);
    if (!k || k === "home") { showHome(); return; }
    if (byKey[k] && (!cur || cur.key !== k || homeMode)) switchTo(k);
  });

  if (homeBtn) homeBtn.addEventListener("click", function () { location.hash = "home"; });
  var brandEl = document.querySelector(".brand");
  if (brandEl) brandEl.addEventListener("click", function () { if (!homeMode) location.hash = "home"; });

  /* ---------- boot ---------- */
  if (!BANKS.length) {
    listEl.innerHTML = '<div class="empty">مفيش بيانات.</div>';
    return;
  }
  var initial = location.hash.slice(1);
  if (!initial || initial === "home") {
    showHome();
  } else {
    cur = byKey[initial] || BANKS[0];
    prepare(cur);
    loadSaved(cur.key);
    renderAll();
  }
  document.body.classList.add("ready");
})();
