/*
 * Quiz widget, reused by every lesson (daily quiz, phase entry tests).
 *
 * Usage:
 *   <link rel="stylesheet" href="../assets/quiz.css">
 *   <div id="quiz"></div>
 *   <script src="../assets/quiz.js"></script>
 *   <script>
 *     Quiz.mount("#quiz", {
 *       id: "day01-quiz",                  // localStorage key (progress is resumable)
 *       mode: "daily" | "entry",           // entry → per-group verdict "rút gọn / bình thường / học kỹ"
 *       groups: { A: "1. Basic of OOP" },  // optional: group key → label
 *       questions: [{
 *         group: "A",
 *         q: "HTML of the question",
 *         code: "optional Java code, shown as-is",
 *         options: ["...", "...", "...", "..."],  // first option is the correct one; order is shuffled on screen
 *         explain: "HTML shown after answering",
 *         src: [["JLS §5.1.7", "https://..."]]      // optional citations
 *       }]
 *     });
 *   </script>
 */
(function () {
  const LETTERS = "ABCDEFGH";

  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key) || "null");
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }

  function shuffled(n) {
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function el(tag, attrs, ...children) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "html") e.innerHTML = v;
      else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (const c of children) if (c != null) e.append(c);
    return e;
  }

  function verdict(right, total) {
    const r = total ? right / total : 0;
    if (r >= 0.99) return ["Rút gọn", "fast", "Đã vững: chỉ đọc phần bẫy + làm quiz"];
    if (r >= 0.5) return ["Bình thường", "normal", "Học theo bài, có thể lướt phần cơ bản"];
    return ["Học kỹ", "deep", "Học đầy đủ, xem video bắt buộc"];
  }

  function mount(selector, cfg) {
    const root = typeof selector === "string" ? document.querySelector(selector) : selector;
    const key = "quiz:" + cfg.id;
    const qs = cfg.questions;
    let st = store(key);
    if (!st || st.n !== qs.length) {
      st = { n: qs.length, i: 0, order: qs.map(q => shuffled(q.options.length)), answers: Array(qs.length).fill(null) };
    }
    const save = () => store(key, st);

    root.classList.add("quiz");

    function renderQuestion() {
      root.innerHTML = "";
      const idx = st.i, q = qs[idx], order = st.order[idx], ans = st.answers[idx];
      const done = st.answers.filter(a => a !== null).length;

      root.append(el("div", { class: "quiz-progress" },
        el("span", { text: `Câu ${idx + 1}/${qs.length}` }),
        cfg.groups && q.group ? el("span", { class: "quiz-group", text: cfg.groups[q.group] }) : null,
        el("div", { class: "quiz-bar" }, el("i", { style: `width:${(done / qs.length) * 100}%` }))
      ));
      root.append(el("div", { class: "quiz-q", html: q.q }));
      if (q.code) root.append(el("pre", {}, el("code", { text: q.code })));

      const opts = el("div", { class: "quiz-options", role: "group" });
      order.forEach((optIdx, pos) => {
        const b = el("button", { type: "button", class: "quiz-opt" },
          el("span", { class: "quiz-letter", text: LETTERS[pos] }),
          el("span", { html: q.options[optIdx] }));
        if (ans !== null) {
          b.disabled = true;
          if (optIdx === 0) b.classList.add("right");
          if (ans === optIdx && optIdx !== 0) b.classList.add("wrong");
        } else {
          b.addEventListener("click", () => { st.answers[idx] = optIdx; save(); renderQuestion(); });
        }
        opts.append(b);
      });
      root.append(opts);

      const controls = el("div", { class: "quiz-controls" });
      if (ans === null) {
        controls.append(el("button", { type: "button", class: "quiz-skip", text: "Chưa biết, bỏ qua",
          onclick: () => { st.answers[idx] = -1; save(); renderQuestion(); } }));
      } else {
        const ok = ans === 0;
        const fb = el("div", { class: "quiz-feedback " + (ok ? "ok" : "bad") },
          el("strong", { text: ok ? "Đúng." : ans === -1 ? "Bỏ qua." : "Chưa đúng." }),
          el("span", { html: " " + (q.explain || "") }));
        if (q.src && q.src.length) {
          const s = el("div", { class: "quiz-src" }, "Nguồn: ");
          q.src.forEach(([label, href], i) => {
            if (i) s.append(" · ");
            s.append(el("a", { href, target: "_blank", rel: "noopener", text: label }));
          });
          fb.append(s);
        }
        root.append(fb);
      }
      if (idx > 0) controls.append(el("button", { type: "button", text: "← Câu trước", onclick: () => { st.i--; save(); renderQuestion(); } }));
      if (ans !== null) {
        const last = idx === qs.length - 1;
        controls.append(el("button", { type: "button", class: "primary", text: last ? "Xem kết quả →" : "Câu tiếp →",
          onclick: () => { if (last) renderSummary(); else { st.i++; save(); renderQuestion(); } } }));
      }
      root.append(controls);
    }

    function renderSummary() {
      root.innerHTML = "";
      const right = st.answers.filter(a => a === 0).length;
      root.append(el("h3", { text: `Kết quả: ${right}/${qs.length}` }));

      const lines = [`${cfg.title || cfg.id}: ${right}/${qs.length}`];
      if (cfg.groups) {
        const tbody = el("tbody");
        for (const [g, label] of Object.entries(cfg.groups)) {
          const idxs = qs.map((q, i) => q.group === g ? i : -1).filter(i => i >= 0);
          if (!idxs.length) continue;
          const r = idxs.filter(i => st.answers[i] === 0).length;
          const [v, cls, hint] = verdict(r, idxs.length);
          const tr = el("tr", {},
            el("td", { text: label }),
            el("td", { class: "num", text: `${r}/${idxs.length}` }));
          if (cfg.mode === "entry") tr.append(el("td", {}, el("span", { class: "verdict " + cls, text: v }), el("small", { text: " " + hint })));
          tbody.append(tr);
          lines.push(`- ${label}: ${r}/${idxs.length}` + (cfg.mode === "entry" ? ` → ${v}` : ""));
        }
        const head = el("tr", {}, el("th", { text: "Nhóm" }), el("th", { class: "num", text: "Điểm" }));
        if (cfg.mode === "entry") head.append(el("th", { text: "Đề xuất" }));
        root.append(el("div", { class: "table-wrap" }, el("table", {}, el("thead", {}, head), tbody)));
      }
      const wrongs = qs.map((q, i) => st.answers[i] === 0 ? null : `Câu ${i + 1}` + (q.group && cfg.groups ? ` (${cfg.groups[q.group]})` : "")).filter(Boolean);
      if (wrongs.length) lines.push("Sai/bỏ qua: " + wrongs.join("; "));

      const text = lines.join("\n");
      const ta = el("textarea", { class: "quiz-copy", readonly: "", rows: Math.min(lines.length + 1, 20) });
      ta.value = text;
      root.append(el("p", { html: "Bấm <b>Copy kết quả</b> rồi dán vào chat với agent để cập nhật lộ trình và report." }), ta);
      root.append(el("div", { class: "quiz-controls" },
        el("button", { type: "button", class: "primary", text: "Copy kết quả", onclick: async (e) => {
          try { await navigator.clipboard.writeText(text); e.target.textContent = "Đã copy ✓"; }
          catch (err) { ta.select(); document.execCommand && document.execCommand("copy"); e.target.textContent = "Đã chọn, nhấn ⌘C"; }
        } }),
        el("button", { type: "button", text: "Xem lại từ câu 1", onclick: () => { st.i = 0; save(); renderQuestion(); } }),
        el("button", { type: "button", text: "Làm lại từ đầu", onclick: () => {
          st = { n: qs.length, i: 0, order: qs.map(q => shuffled(q.options.length)), answers: Array(qs.length).fill(null) };
          save(); renderQuestion();
        } })
      ));
      if (cfg.onDone) cfg.onDone({ right, total: qs.length, text });
    }

    if (st.answers.every(a => a !== null)) renderSummary(); else renderQuestion();
  }

  window.Quiz = { mount };
})();
