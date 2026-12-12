(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  const METAL = {
    argent: { fill: "#d5dbe3", edge: "#8b98a8" },
    or: { fill: "#e3c98a", edge: "#a6843c" }
  };

  function metalOf(name) {
    return name === "or" ? METAL.or : METAL.argent;
  }

  function clampCount(value, max) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(max, Math.round(n));
  }

  function diamond(cx, cy, s, m) {
    return (
      '<rect x="' + (cx - s / 2) + '" y="' + (cy - s / 2) + '" width="' + s +
      '" height="' + s + '" transform="rotate(45 ' + cx + " " + cy +
      ')" fill="' + m.fill + '" stroke="' + m.edge + '"/>'
    );
  }

  function lezardeBar(x, y, w, h) {
    let lines = "";
    for (let i = -h; i < w + h; i += 4) {
      lines +=
        '<line x1="' + i + '" y1="' + h + '" x2="' + (i + h) +
        '" y2="0" stroke="#93a2b3" stroke-width="1"/>';
    }
    return (
      '<g transform="translate(' + x + " " + y + ')">' +
      '<rect width="' + w + '" height="' + h + '" rx="1.4" fill="#c5ced8"/>' +
      '<svg x="0" y="0" width="' + w + '" height="' + h + '" overflow="hidden">' +
      lines + "</svg>" +
      '<rect width="' + w + '" height="' + h + '" rx="1.4" fill="none" stroke="#7e8b9c"/>' +
      "</g>"
    );
  }

  function drawLezarde(spec, w, h, mini) {
    const count = clampCount(spec.count, 3);
    if (count === 0) {
      return (
        '<text x="' + w / 2 + '" y="' + (h / 2 + 4) +
        '" text-anchor="middle" fill="#9eb0c4" font-size="' + (mini ? 8 : 11) +
        '" font-family="Liberation Sans, Segoe UI, sans-serif">sans galon</text>'
      );
    }
    const barH = mini ? 7 : 10;
    const gap = mini ? 3 : 4;
    const barW = mini ? 54 : 92;
    const total = count * barH + (count - 1) * gap;
    let y = (h - total) / 2;
    let out = "";
    for (let i = 0; i < count; i += 1) {
      out += lezardeBar(w / 2 - barW / 2, y, barW, barH);
      y += barH + gap;
    }
    return out;
  }

  function drawGalons(spec, w, h, mini) {
    const count = clampCount(spec.count || 1, 4);
    const m = metalOf(spec.metal);
    const barH = spec.redStripe ? (mini ? 8 : 12) : (mini ? 5.5 : 8);
    const gap = mini ? 3 : 4;
    const wide = spec.wideGapBeforeLast ? (mini ? 7 : 11) : gap;
    const barW = mini ? 56 : 100;
    const diamondSize = spec.diamond ? (mini ? 8 : 11) : 0;
    const soutacheBlock = spec.soutache ? (mini ? 7 : 10) : 0;
    let gaps = 0;
    for (let i = 0; i < count - 1; i += 1) {
      gaps += spec.wideGapBeforeLast && i === count - 2 ? wide : gap;
    }
    const total = count * barH + gaps + soutacheBlock + (diamondSize ? diamondSize + 4 : 0);
    let y = Math.max(8, (h - total) / 2);
    let out = "";
    if (spec.topCord) {
      const cord = metalOf(spec.diamond || "or");
      out +=
        '<path d="M10 7 H' + (w - 10) + '" stroke="' + cord.fill +
        '" stroke-width="1.5" fill="none"/>';
    }
    if (spec.diamond) {
      out += diamond(w / 2, y + diamondSize / 2, diamondSize, metalOf(spec.diamond));
      y += diamondSize + 4;
    }
    if (spec.soutache) {
      const sw = barW * 0.78;
      out +=
        '<rect x="' + (w / 2 - sw / 2) + '" y="' + y + '" width="' + sw +
        '" height="' + (mini ? 2 : 2.5) + '" rx="1" fill="' + m.fill + '"/>';
      y += soutacheBlock;
    }
    for (let i = 0; i < count; i += 1) {
      out +=
        '<rect x="' + (w / 2 - barW / 2) + '" y="' + y + '" width="' + barW +
        '" height="' + barH + '" rx="1.2" fill="' + m.fill + '" stroke="' + m.edge + '"/>';
      if (spec.redStripe) {
        out +=
          '<rect x="' + (w / 2 - barW / 2) + '" y="' + (y + barH / 2 - 0.9) +
          '" width="' + barW + '" height="1.8" fill="#d0121e"/>';
      }
      y += barH;
      if (i < count - 1) y += spec.wideGapBeforeLast && i === count - 2 ? wide : gap;
    }
    return out;
  }

  function leaf(x, y, s, m) {
    return (
      '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<path d="M0 14 C-2 8 -8 6 -8 0 C-8 -8 -2 -10 0 -16 C2 -10 8 -8 8 0 C8 6 2 8 0 14 Z" fill="' +
      m.fill + '" stroke="' + m.edge + '" stroke-width="0.8"/>' +
      '<path d="M0 -13 V11" stroke="' + m.edge + '" stroke-width="0.7"/>' +
      "</g>"
    );
  }

  function acorn(x, y, s, m) {
    return (
      '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<ellipse cx="0" cy="3" rx="3.1" ry="4" fill="' + m.fill + '" stroke="' + m.edge + '"/>' +
      '<path d="M-3.2 1 Q0 -2.4 3.2 1" fill="' + m.edge + '"/>' +
      "</g>"
    );
  }

  function drawChene(spec, w, h, mini) {
    const m = metalOf(spec.metal);
    const leaves = clampCount(spec.leaves, 9);
    const acorns = clampCount(spec.acorns, 3);
    const diamonds = clampCount(spec.diamonds, 5);
    const scale = leaves >= 8 ? (mini ? 0.28 : 0.4) : leaves >= 5 ? (mini ? 0.34 : 0.5) : (mini ? 0.42 : 0.62);
    let out = "";
    if (diamonds) {
      const dm = metalOf(spec.diamondMetal || spec.metal);
      const gap = diamonds >= 5 ? (mini ? 9 : 14) : (mini ? 12 : 16);
      const size = diamonds >= 5 ? (mini ? 5 : 8) : (mini ? 6 : 9);
      for (let i = 0; i < diamonds; i += 1) {
        const x = w / 2 + (i - (diamonds - 1) / 2) * gap;
        out += diamond(x, mini ? 12 : 16, size, dm);
      }
    }
    if (leaves) {
      const span = Math.min(w - (mini ? 16 : 24), leaves * (mini ? 9 : 14));
      for (let i = 0; i < leaves; i += 1) {
        const t = leaves === 1 ? 0.5 : i / (leaves - 1);
        const x = w / 2 - span / 2 + span * t;
        const y = (mini ? 30 : 50) - Math.sin(t * Math.PI) * (mini ? 4 : 8);
        out += leaf(x, y, scale, m);
      }
    }
    for (let i = 0; i < acorns; i += 1) {
      const x = w / 2 + (i - (acorns - 1) / 2) * (mini ? 10 : 14);
      out += acorn(x, mini ? 48 : 86, mini ? 0.65 : 0.95, m);
    }
    const bars = clampCount(spec.sideBars, 2);
    if (bars) {
      const bw = mini ? 2 : 3;
      const bh = mini ? 16 : 28;
      const y = mini ? 22 : 38;
      const dx = mini ? 32 : 58;
      out +=
        '<rect x="' + (w / 2 - dx) + '" y="' + y + '" width="' + bw +
        '" height="' + bh + '" rx="1" fill="' + m.fill + '"/>' +
        '<rect x="' + (w / 2 + dx - bw) + '" y="' + y + '" width="' + bw +
        '" height="' + bh + '" rx="1" fill="' + m.fill + '"/>';
    }
    return out;
  }

  function drawAlpha(w, h, mini) {
    const y = h / 2 - 4;
    const width = mini ? 52 : 96;
    const x0 = w / 2 - width / 2;
    let d = "";
    for (let x = 0; x <= width; x += 6) {
      d += "M" + (x0 + x) + " " + (y + 8) + " L" + (x0 + x + 3) + " " + y + " L" + (x0 + x + 6) + " " + (y + 8) + " ";
    }
    return '<path d="' + d + '" fill="none" stroke="#d5dbe3" stroke-width="1.7" stroke-linejoin="round"/>';
  }

  function wrap(inner, mini) {
    const w = mini ? 86 : 148;
    const h = mini ? 64 : 112;
    return (
      '<svg class="insignia" viewBox="0 0 ' + w + " " + h + '" width="' + w +
      '" height="' + h + '" aria-hidden="true">' +
      '<rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) +
      '" rx="' + (mini ? 8 : 12) + '" fill="#0c2340" stroke="rgba(255,255,255,.16)"/>' +
      inner + "</svg>"
    );
  }

  PN.insigniaSvg = function insigniaSvg(spec, variant) {
    const mini = variant === "mini";
    const w = mini ? 86 : 148;
    const h = mini ? 64 : 112;
    const style = spec && spec.style;
    let inner = "";
    if (style === "lezarde") inner = drawLezarde(spec, w, h, mini);
    else if (style === "galons") inner = drawGalons(spec, w, h, mini);
    else if (style === "chene") inner = drawChene(spec, w, h, mini);
    else if (style === "alpha") inner = drawAlpha(w, h, mini);
    return wrap(inner, mini);
  };
})(typeof window !== "undefined" ? window : globalThis);
