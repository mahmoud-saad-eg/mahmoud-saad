(function () {
  "use strict";

  var BANKS = window.BANKS || [];
  var byKey = {};
  BANKS.forEach(function (b) { byKey[b.key] = b; });

  var PAGE = 25;
  var st = {};      // per bank ui state
  var saved = {};   // per bank {answers, marks, revealed}
  var cur = null;

  function storageKey(k) { return k === "bio" ? "bme-qb-v2" : "ms-qb-v3-" + k; }

  function loadSaved(k) {
    if (saved[k]) return saved[k];
    var s = { answers: {}, marks: {}, revealed: {} };
    try {
      var raw = localStorage.getItem(storageKey(k));
      if (raw) {
        var p = JSON.parse(raw);
        s.answers = p.answers || {}; s.marks = p.marks || {}; s.revealed = p.revealed || {};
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
        it.hay = it.hay.join(" ").toLowerCase();
      });
    }
    if (!st[b.key]) st[b.key] = { part: "all", q: "", shuffle: false, order: null, marksOnly: false, shown: PAGE };
  }

  var $ = function (s) { return document.querySelector(s); };
  var listEl = $("#list"), countEl = $("#count"), moreBtn = $("#more"),
      progEl = $("#prog"), okEl = $("#okChip"), badEl = $("#badChip"),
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
    return BANKS.map(function (b) {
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
      if (sel) { if (o[0] === it.ans) cls += " correct"; else if (o[0] === sel) cls += " wrong"; }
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

  function cardHtml(it, i) {
    var sv = saved[cur.key], marked = sv.marks[it.id] ? " marked" : "";
    var head = '<div class="chead">' +
      '<span class="badge ' + it.part + '">' + esc(partLabel(it.part)) + '</span>' +
      '<span class="qn">#' + it.n + '</span>' + srcTag(it) +
      '<button class="star" data-act="mark" data-id="' + it.id + '" aria-pressed="' + (!!sv.marks[it.id]) + '" aria-label="علّم للمراجعة">' +
      (sv.marks[it.id] ? "★" : "☆") + '</button></div>';
    var body;
    if (it.part === "mcq") body = mcqHtml(it);
    else if (it.part === "tf") body = '<p class="qtext">' + esc(it.q) + '</p>' + tfHtml(it);
    else if (it.part === "fill") body = fillHtml(it);
    else body = essayHtml(it);
    return '<article class="card' + marked + '" data-id="' + it.id + '" style="--i:' + (i % 12) + '">' + head + body + '</article>';
  }

  function tally() {
    var sv = saved[cur.key], ok = 0, bad = 0, done = 0, total = 0;
    cur.items.forEach(function (it) {
      if (it.part !== "mcq" && it.part !== "tf" && it.part !== "fill") return;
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
    progEl.style.width = s.total ? Math.round(s.done / s.total * 100) + "%" : "0%";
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

  function renderAll() {
    document.body.className = "theme-" + cur.theme;
    document.body.setAttribute("data-bank", cur.key);
    $("#mark").textContent = cur.glyph;
    $("#brandSub").textContent = cur.tab;
    banksEl.innerHTML = tabsHtml();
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
    if (cur && cur.key === k) return;
    cur = byKey[k];
    prepare(cur);
    loadSaved(k);
    if (location.hash.slice(1) !== k) history.replaceState(null, "", "#" + k);
    var main = document.querySelector("main");
    main.classList.add("swapping");
    setTimeout(function () {
      renderAll();
      main.classList.remove("swapping");
      main.classList.add("swapped");
      setTimeout(function () { main.classList.remove("swapped"); }, 420);
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 120);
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
    if (byKey[k] && (!cur || cur.key !== k)) switchTo(k);
  });

  /* ---------- boot ---------- */
  if (!BANKS.length) {
    listEl.innerHTML = '<div class="empty">مفيش بيانات.</div>';
    return;
  }
  var initial = location.hash.slice(1);
  cur = byKey[initial] || BANKS[0];
  prepare(cur);
  loadSaved(cur.key);
  renderAll();
  document.body.classList.add("ready");
})();
