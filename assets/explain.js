/*
 * "Giải thích bằng lời của bạn" box (Feynman check), reused by every lesson.
 *
 * Usage:
 *   <div id="explain"></div>
 *   <script src="../assets/explain.js"></script>
 *   <script>
 *     Explain.mount("#explain", {
 *       id: "day01",                       // localStorage key: drafts survive a reload
 *       topic: "Stack & Heap",
 *       prompts: ["Là gì?", "Tại sao cần?", "Bên trong chạy thế nào?", "Khi nào dùng / không dùng?"]
 *     });
 *   </script>
 * The learner writes the answers, copies them, and pastes them into the chat to be reviewed.
 */
(function () {
  function load(key) { try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { return {}; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }

  function mount(selector, cfg) {
    const root = document.querySelector(selector);
    const key = "explain:" + cfg.id;
    const data = load(key);
    root.classList.add("explain");
    root.innerHTML = "";

    const h = document.createElement("div");
    h.className = "explain-topic";
    h.textContent = cfg.topic;
    root.append(h);

    const areas = cfg.prompts.map((p, i) => {
      const label = document.createElement("label");
      label.textContent = p;
      const ta = document.createElement("textarea");
      ta.rows = 2;
      ta.value = data[i] || "";
      ta.addEventListener("input", () => { data[i] = ta.value; save(key, data); });
      label.append(ta);
      root.append(label);
      return ta;
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "primary";
    btn.textContent = "Copy để agent chấm";
    btn.addEventListener("click", async () => {
      const text = `Tự giải thích: ${cfg.topic}\n` + cfg.prompts.map((p, i) => `- ${p} ${areas[i].value.trim() || "(trống)"}`).join("\n");
      try { await navigator.clipboard.writeText(text); btn.textContent = "Đã copy ✓"; }
      catch (e) { btn.textContent = "Copy lỗi, hãy chọn và copy tay"; }
    });
    const row = document.createElement("div");
    row.className = "quiz-controls";
    row.append(btn);
    root.append(row);
  }

  window.Explain = { mount };
})();
