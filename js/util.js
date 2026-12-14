(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  PN.esc = function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  PN.rich = function rich(value) {
    let text = PN.esc(value);
    text = text.replace(/==([^=][\s\S]*?)==/g, '<mark class="hl">$1</mark>');
    text = text.replace(/\*\*([^*][\s\S]*?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/__([^_][\s\S]*?)__/g, '<span class="u">$1</span>');
    text = text.replace(/`([^`]+)`/g, '<code class="ex">$1</code>');
    return text;
  };

  PN.shuffle = function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  };

  PN.canon = function canon(value) {
    return String(value ?? "")
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/[.。!！?？]+$/u, "")
      .toLocaleLowerCase("fr-FR");
  };

  PN.difficultyLabel = function difficultyLabel(id) {
    if (id === "facile") return "Facile";
    if (id === "moyen") return "Moyen";
    if (id === "difficile") return "Difficile";
    return id;
  };
})(typeof window !== "undefined" ? window : globalThis);
