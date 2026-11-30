/* ===== LabTech: lobby + trilha (usa o motor do script.js) ===== */
(() => {
  const PASS = 70; // % mínima na prova da unidade para liberar a próxima
  const TXT = {
    pt: {
      lbT: "Escolha sua *tecnologia*", lbP: "Treine o que o mercado pede. Cada trilha tem fases: você só avança quando acerta.",
      open: "Abrir trilha", soon: "EM BREVE", on: "DISPONÍVEL", done: "fases concluídas",
      pthT: "Trilha *JavaScript*", unit: "Unidade", exam: "Prova da unidade", start: "COMEÇAR", again: "REFAZER",
      xp: "XP", streak: "dias seguidos", prog: "da trilha", lockMsg: "Conclua a fase anterior para liberar esta.",
      examLock: "Termine todas as fases da unidade para liberar a prova.",
      feats: [["Trilha por fases", "DISPONÍVEL"], ["Docs estilo MDN", "DISPONÍVEL (JS)"], ["Videoaulas", "EM BREVE"], ["Resumos", "EM BREVE"]],
      desc: { js: "Lógica, funções, arrays e assíncrono.", py: "Scripts, listas e automação.", cs: "Orientação a objetos e .NET.", sql: "Consultas, joins e modelagem." },
    },
    en: {
      lbT: "Pick your *technology*", lbP: "Practice what the market asks for. Each path has stages: you only move on when you get it right.",
      open: "Open path", soon: "SOON", on: "AVAILABLE", done: "stages completed",
      pthT: "*JavaScript* Path", unit: "Unit", exam: "Unit exam", start: "START", again: "REDO",
      xp: "XP", streak: "day streak", prog: "of the path", lockMsg: "Finish the previous stage to unlock this one.",
      examLock: "Finish every stage in the unit to unlock the exam.",
      feats: [["Stage-based path", "AVAILABLE"], ["MDN-style docs", "AVAILABLE (JS)"], ["Video lessons", "SOON"], ["Summaries", "SOON"]],
      desc: { js: "Logic, functions, arrays and async.", py: "Scripts, lists and automation.", cs: "Object orientation and .NET.", sql: "Queries, joins and modeling." },
    },
  };
  const TECH = [
    { id: "js", name: "JavaScript", ico: "JS", c: "#f7df1e", live: true },
    { id: "py", name: "Python", ico: "Py", c: "#4b8bbe" },
    { id: "cs", name: "C#", ico: "C#", c: "#a179dc" },
    { id: "sql", name: "SQL / Banco de dados", ico: "DB", c: "#f29111" },
  ];
  const t = () => TXT[S.lang === "pt" ? "pt" : "en"];
  const hlm = (s) => s.replace(/\*(.+?)\*/g, '<span class="hl">$1</span>');
  const $q = (s) => document.querySelector(s);
  const EXMS = () => (S.exam = S.exam || {});

  // ---- estrutura da trilha: unidades -> nós (lições + prova) ----
  function units() {
    const cats = [...new Set(EX.map((e) => e.c))];
    return cats.map((c, i) => {
      const nodes = EX.filter((e) => e.c === c).map((e) => ({ kind: "ex", id: e.id, c, label: L(e).t, key: e.id }));
      if (typeof EXAMS !== "undefined" && EXAMS[c]) nodes.push({ kind: "exam", id: c, c, label: t().exam, key: "exam-" + c });
      return { c, i, nodes };
    });
  }
  const isDone = (n) => (n.kind === "exam" ? (EXMS()[n.c] || 0) >= PASS || !!S.done[n.key] : !!S.done[n.key]);
  function status(all) {
    // linear: tudo antes do primeiro não concluído está liberado; o primeiro é o atual; o resto trava
    let cur = -1;
    all.forEach((n, i) => { if (cur < 0 && !isDone(n)) cur = i; });
    return all.map((n, i) => (isDone(n) ? "done" : i === cur ? "cur" : "lock"));
  }

  // ---- lobby ----
  function renderLobby() {
    const x = t(), all = units().flatMap((u) => u.nodes), d = all.filter(isDone).length;
    $q("#lbT").innerHTML = hlm(x.lbT);
    $q("#lbP").textContent = x.lbP;
    $q("#techs").innerHTML = TECH.map((k) => {
      const pct = k.live && all.length ? Math.round((d / all.length) * 100) : 0;
      const body = `<span class="ico">${k.ico}</span><h3>${k.name}</h3><p>${x.desc[k.id]}</p>` +
        (k.live ? `<div class="bar"><i style="width:${pct}%"></i></div><small>${d}/${all.length} ${x.done}</small><b>${x.open} →</b>` : "");
      const tag = `<span class="tbadge">${k.live ? x.on : x.soon}</span>`;
      return k.live
        ? `<a class="tech on" style="--tc:${k.c}" href="#/path">${tag}${body}</a>`
        : `<div class="tech soon" style="--tc:${k.c}" aria-disabled="true">${tag}${body}</div>`;
    }).join("");
    $q("#feats").innerHTML = x.feats.map(([a, b]) => `<div class="feat"><b>${a}</b><em>${b}</em></div>`).join("");
  }

  // ---- trilha ----
  const OFFS = [0, 46, 76, 46, 0, -46, -76, -46];
  function renderPath() {
    const x = t(), us = units(), all = us.flatMap((u) => u.nodes), st = status(all);
    const d = st.filter((s) => s === "done").length, xp = all.reduce((a, n) => a + (isDone(n) ? (n.kind === "exam" ? 50 : 10) : 0), 0);
    $q("#pthT").innerHTML = hlm(x.pthT);
    $q("#pthStats").innerHTML =
      `<div class="pst">${xp}<small>${x.xp}</small></div><div class="pst">${typeof streak === "function" ? streak() : 0}<small>${x.streak}</small></div>` +
      `<div class="pst">${all.length ? Math.round((d / all.length) * 100) : 0}%<small>${x.prog}</small></div>`;
    let k = 0;
    $q("#pthBox").innerHTML = us.map((u) => {
      const nodes = u.nodes.map((n, j) => {
        const s = st[k++], off = OFFS[j % OFFS.length], ex = n.kind === "exam";
        const ic = s === "lock" ? "🔒" : ex ? "★" : s === "done" ? "✓" : "▶";
        return `<div class="nwrap" style="transform:translateX(${off}px)"><button class="node ${s} ${ex ? "exam" : ""}" data-kind="${n.kind}" data-id="${n.id}" data-c="${n.c}" data-s="${s}" ${s === "cur" ? `data-go="${x.start}"` : ""} aria-label="${n.label}${s === "lock" ? " (bloqueado)" : ""}">${ic}</button><span class="nlbl">${n.label}</span></div>`;
      }).join("");
      return `<div class="unit"><small>${x.unit} ${u.i + 1}</small><h3>${tr(u.c)}</h3></div><div class="nodes">${nodes}</div>`;
    }).join("");
    document.querySelectorAll("#pthBox .node").forEach((b) => (b.onclick = () => openNode(b)));
  }
  function openNode(b) {
    const x = t(), s = b.dataset.s;
    if (s === "lock") {
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      $q("#pthMsg").textContent = b.dataset.kind === "exam" ? x.examLock : x.lockMsg;
      return;
    }
    $q("#pthMsg").textContent = "";
    location.hash = "#/train";
    setTimeout(() => {
      catF = b.dataset.c;
      renderList();
      b.dataset.kind === "exam" ? openExam(b.dataset.c) : openEx(b.dataset.id);
    }, 90);
  }

  function renderAll() { renderLobby(); renderPath(); }
  // ganchos: idioma e progresso (as chamadas internas do script.js resolvem estes nomes em tempo de execução)
  const _al = applyLang; applyLang = function () { _al.apply(this, arguments); renderAll(); };
  const _rp = renderProgress; renderProgress = function () { _rp.apply(this, arguments); renderAll(); };
  addEventListener("hashchange", () => { if (location.hash === "#/path") renderPath(); });
  renderAll();
  if (location.hash === "#/path") renderPath();
})();
