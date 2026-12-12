(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  PN.Cards = {
    _onKey: null,

    unmount() {
      if (this._onKey) {
        window.removeEventListener("keydown", this._onKey);
        this._onKey = null;
      }
    },

    mount(container, cards) {
      this.unmount();
      const state = {
        items: cards.slice(),
        index: 0,
        flipped: false
      };

      const onKey = function (event) {
        const target = event.target;
        if (!container.isConnected) return;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        } else if (event.key === " " || event.key === "Enter") {
          if (target && target.closest && target.closest("button, a, input, select")) return;
          event.preventDefault();
          flip();
        }
      };
      this._onKey = onKey;
      window.addEventListener("keydown", onKey);

      function step(delta) {
        const next = state.index + delta;
        if (next < 0 || next >= state.items.length) return;
        state.index = next;
        state.flipped = false;
        paint(delta > 0 ? "next" : "prev");
      }

      function flip() {
        state.flipped = !state.flipped;
        const inner = container.querySelector(".flash-inner");
        if (!inner) {
          paint("in");
          return;
        }
        inner.classList.toggle("is-flipped", state.flipped);
        inner.setAttribute("aria-pressed", state.flipped ? "true" : "false");
        const front = inner.querySelector(".face-front");
        const back = inner.querySelector(".face-back");
        if (front) front.setAttribute("aria-hidden", state.flipped ? "true" : "false");
        if (back) back.setAttribute("aria-hidden", state.flipped ? "false" : "true");
      }

      function paint(motion) {
        const card = state.items[state.index];
        const sceneClass = motion === "next" ? " from-right" : motion === "prev" ? " from-left" : " from-in";
        container.innerHTML =
          '<div class="flash-layout">' +
          '<p class="quiz-meta">Carte ' + (state.index + 1) + " sur " + state.items.length +
          (card.tag ? " · " + PN.esc(card.tag) : "") + "</p>" +
          '<div class="flash-scene' + sceneClass + '">' +
          '<div class="flash-inner" role="button" tabindex="0" aria-pressed="false" aria-label="Retourner la carte">' +
          '<div class="face face-front">' +
          '<p class="kicker">Recto</p><p class="flash-text">' + PN.esc(card.front) + "</p>" +
          '<p class="flash-hint">Cliquer, ou barre d’espace, pour retourner</p></div>' +
          '<div class="face face-back" aria-hidden="true">' +
          '<p class="kicker">Verso</p><p class="flash-text">' + PN.esc(card.back) + "</p>" +
          '<p class="explain">' + PN.esc(card.explain) + "</p></div>" +
          "</div></div>" +
          '<div class="flash-nav">' +
          '<button type="button" class="btn btn-ghost" data-prev' + (state.index === 0 ? " disabled" : "") + ">Précédente</button>" +
          '<button type="button" class="btn btn-ghost" data-mix>Mélanger</button>' +
          '<button type="button" class="btn btn-primary" data-next' +
          (state.index === state.items.length - 1 ? " disabled" : "") + ">Suivante</button>" +
          "</div></div>";

        container.querySelector(".flash-inner").addEventListener("click", flip);
        container.querySelector("[data-prev]").addEventListener("click", function () {
          step(-1);
        });
        container.querySelector("[data-next]").addEventListener("click", function () {
          step(1);
        });
        container.querySelector("[data-mix]").addEventListener("click", function () {
          state.items = PN.shuffle(state.items);
          state.index = 0;
          state.flipped = false;
          paint("in");
        });
      }

      paint("in");
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
