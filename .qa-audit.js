(() => {
  const W = document.documentElement.clientWidth;
  const out = { overflow: [], clipped: [], contrast: [], overlap: [] };
  const label = (el) =>
    `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.textContent || "").trim().slice(0, 50)}" @${Math.round(el.getBoundingClientRect().top + scrollY)}`;
  const main = document.getElementById("main");
  const all = [...main.querySelectorAll("*")].filter((el) => el.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }));

  const clippedByAncestor = (el) => {
    for (let p = el.parentElement; p && p !== main; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (/(hidden|clip)/.test(o.overflowX) || /(hidden|clip)/.test(o.overflow)) {
        const r = p.getBoundingClientRect();
        if (r.right <= W + 2 && r.left >= -2) return true;
      }
    }
    return false;
  };

  const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.backgroundImage !== "none") return null;
      const c = parse(s.backgroundColor);
      if (c.length >= 3 && (c[3] === undefined || c[3] > 0.85)) return c;
    }
    return [247, 245, 250];
  };

  const texts = [];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const s = getComputedStyle(el);

    if ((r.right > W + 2 || r.left < -2) && !clippedByAncestor(el) && s.position !== "fixed") {
      out.overflow.push(label(el));
    }

    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (ownText) {
      if (/(hidden|clip)/.test(s.overflow) && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 4) && !el.closest(".split-line,.marquee,[aria-hidden]") && s.textOverflow !== "ellipsis") {
        out.clipped.push(label(el));
      }
      if (s.color !== "rgba(0, 0, 0, 0)" && !s.webkitTextFillColor?.includes("0, 0, 0, 0") && !el.closest("[aria-hidden]")) {
        const fg = parse(s.color);
        const bg = bgOf(el);
        if (bg && (fg[3] === undefined || fg[3] > 0.5)) {
          const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
          const ratio = (a + 0.05) / (b + 0.05);
          if (ratio < 1.8) out.contrast.push(`${label(el)} ratio ${ratio.toFixed(2)}`);
        }
      }
      if (!el.closest("[aria-hidden],.marquee")) texts.push([el, r]);
    }
  }

  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const [a, ra] = texts[i];
      const [b, rb] = texts[j];
      if (a.contains(b) || b.contains(a)) continue;
      const x = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const y = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (x > 6 && y > 6 && x * y > 0.25 * Math.min(ra.width * ra.height, rb.width * rb.height)) {
        out.overlap.push(`${label(a)}  <>  ${label(b)}`);
      }
    }
  }
  for (const k in out) out[k] = out[k].slice(0, 12);
  return JSON.stringify(out);
})();
