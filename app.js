/* FOUNDRY-BUILT · Word & Character Counter — Foundry Tools
   Hand-written, zero dependencies. Live words/chars/sentences/paragraphs,
   reading & speaking time, keyword density, longest words. */
(function () {
  "use strict";
  const { el } = RW;
  const app = document.getElementById("app");
  const STOP = new Set("the a an and or but of to in on at for with is are was were be been it this that as by from your you i we they he she".split(" "));

  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        el("label.rw-label", null, "Your text"),
        el("textarea", { id: "in", placeholder: "Start typing or paste text…", style: { minHeight: "220px" }, oninput: refresh })),
      el("div.rw-card", { id: "out" }));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    refresh();
  }

  function stat(v, l) { return el("div.rw-stat", null, el("b", null, v), el("span", null, l)); }
  function dur(min) {
    if (min < 1) return Math.max(1, Math.round(min * 60)) + " sec";
    const m = Math.floor(min), s = Math.round((min - m) * 60);
    return s ? `${m}m ${s}s` : `${m} min`;
  }

  function refresh() {
    const t = document.getElementById("in").value;
    const words = t.match(/[A-Za-z0-9'’]+/g) || [];
    const chars = t.length;
    const noSpace = t.replace(/\s/g, "").length;
    const sentences = (t.match(/[^.!?]+[.!?]+/g) || []).filter(s => s.trim()).length || (t.trim() ? 1 : 0);
    const paras = t.split(/\n{2,}|\n/).filter(p => p.trim()).length;
    const readMin = words.length / 225;   // average adult reading speed
    const speakMin = words.length / 130;  // average speaking speed

    const freq = {};
    words.forEach(w => { const k = w.toLowerCase(); if (!STOP.has(k) && k.length > 2) freq[k] = (freq[k] || 0) + 1; });
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);

    document.getElementById("out").replaceChildren(
      el("div.rw-stats", null,
        stat(words.length.toLocaleString(), "Words"),
        stat(chars.toLocaleString(), "Characters"),
        stat(noSpace.toLocaleString(), "No spaces"),
        stat(sentences.toLocaleString(), "Sentences"),
        stat(paras.toLocaleString(), "Paragraphs"),
        stat(dur(readMin), "Reading time"),
        stat(dur(speakMin), "Speaking time")),
      top.length ? el("div", { style: { marginTop: "1rem" } },
        el("label.rw-label", null, "Top keywords"),
        el("div.rw-row", { style: { gap: ".4rem", flexWrap: "wrap" } },
          ...top.map(([w, n]) => el("span.rw-badge", { style: { fontSize: ".78rem" } }, `${w} ·${n}`)))) : "");
  }

  render();
})();
