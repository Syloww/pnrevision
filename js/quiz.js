(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  function letters(index) {
    return "ABCD".charAt(index);
  }

  function passageHtml(question) {
    if (!question.passage || !PN.passages[question.passage]) return "";
    const passage = PN.passages[question.passage];
    return (
      '<blockquote class="passage"><p class="kicker">' + PN.esc(passage.title) +
      "</p><p>" + PN.esc(passage.text) + "</p></blockquote>"
    );
  }

  PN.Quiz = {
    unmount() {},

    mount(container, items, options) {
      const opts = options || {};
      const state = {
        source: items.slice(),
        items: [],
        index: 0,
        locked: false,
        shuffle: Boolean(opts.shuffle)
      };

      function orderItems() {
        state.items = state.shuffle ? PN.shuffle(state.source) : state.source.slice();
        state.index = 0;
        state.locked = false;
      }

      function current() {
        return state.items[state.index];
      }

      function setProgress(done) {
        const total = state.items.length || 1;
        const ratio = Math.round(((state.index + (done ? 1 : 0)) / total) * 100);
        const bar = container.querySelector(".lesson-bar");
        if (!bar) return;
        bar.setAttribute("aria-valuenow", String(ratio));
        const span = bar.querySelector("span");
        if (span) span.style.width = ratio + "%";
      }

      function revealAnswer() {
        if (!window.matchMedia("(max-width: 999px)").matches) return;
        const node = container.querySelector(".choice.is-right") || container.querySelector(".cloze");
        if (!node) return;
        const top = window.scrollY + node.getBoundingClientRect().top - 96;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }

      function showEnd() {
        container.innerHTML =
          '<section class="endcard panel">' +
          "<h2>Exercice terminé</h2>" +
          "<p>Vous pouvez le recommencer avec la même sélection, ou revenir au choix des questions.</p>" +
          '<div class="btn-row">' +
          '<button type="button" class="btn btn-primary" data-restart>Recommencer</button>' +
          '<button type="button" class="btn btn-ghost" data-quit>Changer de sélection</button>' +
          "</div></section>";
        container.querySelector("[data-restart]").addEventListener("click", function () {
          orderItems();
          draw();
        });
        container.querySelector("[data-quit]").addEventListener("click", function () {
          if (typeof opts.onQuit === "function") opts.onQuit();
        });
      }

      function lockChoices(question, picked) {
        state.locked = true;
        const buttons = container.querySelectorAll(".choice");
        buttons.forEach(function (button, index) {
          button.disabled = true;
          if (index === question.answer) button.classList.add("is-right");
          if (index === picked && picked !== question.answer) button.classList.add("is-wrong");
        });
        const ok = picked === question.answer;
        const feedback = container.querySelector(".feedback");
        feedback.hidden = false;
        feedback.className = "feedback is-on " + (ok ? "feedback-ok" : "feedback-bad");
        feedback.innerHTML =
          "<p><strong>" + (ok ? "Bonne réponse." : "Ce n’est pas la bonne réponse.") + "</strong></p>" +
          '<p class="explain">' + PN.esc(question.explanation) + "</p>";
        container.querySelector("[data-next]").hidden = false;
        setProgress(true);
        revealAnswer();
      }

      function draw() {
        const question = current();
        if (!question) {
          showEnd();
          return;
        }
        state.locked = false;
        const meta =
          "Question " + (state.index + 1) + " sur " + state.items.length +
          " · " + PN.themeLabel(question.subject, question.theme) +
          " · " + PN.difficultyLabel(question.difficulty);
        const ratio = state.items.length ? Math.round((state.index / state.items.length) * 100) : 0;

        let body = "";
        if (question.type === "cloze") {
          body =
            '<p class="cloze">' + PN.esc(question.before || "") +
            '<input class="cloze-input" type="text" autocomplete="off" spellcheck="false" aria-label="Réponse" value="">' +
            PN.esc(question.after || "") + "</p>" +
            '<div class="btn-row">' +
            '<button type="button" class="btn btn-primary" data-check>Vérifier</button>' +
            '<button type="button" class="btn btn-ghost" data-reveal>Voir la réponse</button>' +
            "</div>";
        } else {
          const lead = question.type === "correction"
            ? '<p class="faulty"><span class="kicker">Phrase proposée</span> ' + PN.esc(question.faulty) + "</p>"
            : "";
          const choices = question.choices.map(function (choice, index) {
            return (
              '<button type="button" class="choice"><span class="letter">' + letters(index) +
              '</span><span>' + PN.esc(choice) + "</span></button>"
            );
          }).join("");
          body = lead + '<div class="choices">' + choices + "</div>";
        }

        container.innerHTML =
          '<div class="lesson-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + ratio + '" aria-label="Avancement de l’exercice"><span style="width:' + ratio + '%"></span></div>' +
          '<article class="quiz panel is-asking">' +
          '<p class="quiz-meta">' + PN.esc(meta) + "</p>" +
          (opts.title ? '<p class="kicker">' + PN.esc(opts.title) + "</p>" : "") +
          passageHtml(question) +
          "<h2>" + PN.esc(question.prompt) + "</h2>" +
          body +
          '<div class="answer-sheet">' +
          '<div class="feedback" role="status" hidden></div>' +
          '<div class="btn-row"><button type="button" class="btn btn-primary" data-next hidden>Continuer</button></div>' +
          "</div></article>";

        const next = container.querySelector("[data-next]");
        next.addEventListener("click", function () {
          state.index += 1;
          if (state.index >= state.items.length) showEnd();
          else draw();
        });

        if (question.type === "cloze") {
          const input = container.querySelector(".cloze-input");
          input.focus();
          const check = function (reveal) {
            if (state.locked) return;
            const typed = PN.canon(input.value);
            if (!reveal && !typed) {
              input.setAttribute("aria-invalid", "true");
              const feedback = container.querySelector(".feedback");
              feedback.hidden = false;
              feedback.className = "feedback is-on";
              feedback.innerHTML = "<p>Écrivez une réponse, ou affichez la correction.</p>";
              return;
            }
            state.locked = true;
            const accepted = question.answers.map(PN.canon);
            const ok = accepted.indexOf(typed) !== -1;
            input.disabled = true;
            input.classList.add(ok ? "is-right" : "is-wrong");
            container.querySelector("[data-check]").disabled = true;
            container.querySelector("[data-reveal]").disabled = true;
            const feedback = container.querySelector(".feedback");
            feedback.hidden = false;
            feedback.className = "feedback is-on " + (ok ? "feedback-ok" : "feedback-bad");
            const shown = question.answers.join(" · ");
            feedback.innerHTML =
              "<p><strong>" + (ok ? "Bonne réponse." : "Réponse attendue : " + PN.esc(shown) + ".") + "</strong></p>" +
              '<p class="explain">' + PN.esc(question.explanation) + "</p>";
            next.hidden = false;
            setProgress(true);
            revealAnswer();
          };
          container.querySelector("[data-check]").addEventListener("click", function () {
            check(false);
          });
          container.querySelector("[data-reveal]").addEventListener("click", function () {
            check(true);
          });
          input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
              event.preventDefault();
              check(false);
            }
          });
        } else {
          container.querySelectorAll(".choice").forEach(function (button, index) {
            button.addEventListener("click", function () {
              if (state.locked) return;
              lockChoices(question, index);
            });
          });
        }
      }

      orderItems();
      draw();
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
