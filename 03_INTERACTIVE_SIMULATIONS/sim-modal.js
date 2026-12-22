(function () {
  "use strict";

  // ---------- Wait for Bootstrap's global `bootstrap` object ----------
  function waitForBootstrap(callback, interval, maxAttempts) {
    interval = interval || 100;
    maxAttempts = maxAttempts || 100; // 10 seconds
    var attempts = 0;

    (function check() {
      if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
        callback();
        return;
      }
      attempts++;
      if (attempts >= maxAttempts) {
        console.error("sim-modal.js: Bootstrap 5 not found after " +
          (maxAttempts * interval / 1000) + "s. Modal cannot open.");
        return;
      }
      setTimeout(check, interval);
    })();
  }

  // ---------- 1. Find all trigger containers on the page ----------
  function initTriggers() {
    var triggers = document.querySelectorAll("[data-euaa-sim]");
    if (!triggers.length) return; // no-op on pages without triggers

    triggers.forEach(function (el, idx) {
      var source = el.getAttribute("data-sim-source");
      if (!source) return;

      var modalId = "euaaSimModal_" + idx;
      el.innerHTML = buildShell(modalId, source);
    });

    document.querySelectorAll("[data-sim-launch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var modalEl = document.getElementById(btn.getAttribute("data-sim-target"));
        if (!modalEl) return;

        // Guard: wait until Bootstrap is ready, then open
        waitForBootstrap(function () {
          loadAndRender(modalEl);
          var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
          modal.show();
        });
      });
    });
  }

  // ---------- 2. HTML shell (launch card + modal skeleton) ----------
  function buildShell(modalId, source) {
    return (
      '<div class="euaa-launch-card p-3 p-md-4 mt-4 d-flex flex-wrap justify-content-between align-items-center gap-3">' +
        '<div class="d-flex align-items-start">' +
          '<i class="fa-solid fa-gamepad text-warning fs-3 mt-1 me-3" aria-hidden="true"></i>' +
          '<div>' +
            '<h4 class="h6 fw-bold mb-1 text-white">Ready to apply what you learned?</h4>' +
            '<p class="mb-0 small text-light opacity-75">Step into a field simulation.</p>' +
          '</div>' +
        '</div>' +
        '<button class="btn euaa-btn-gold" type="button" data-sim-launch ' +
          'data-sim-target="' + modalId + '">' +
          '<i class="fa-solid fa-play me-2" aria-hidden="true"></i>Test Your Knowledge' +
        '</button>' +
      '</div>' +

      '<div id="' + modalId + '" class="modal fade" tabindex="-1" aria-hidden="true" ' +
        'data-sim-source="' + source + '">' +
        '<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">' +
          '<div class="modal-content border-0 shadow-lg overflow-hidden">' +
            '<section class="euaa-sim-box d-flex flex-column" data-sim="root">' +
              '<div class="euaa-sim-header d-flex justify-content-between align-items-center gap-2 flex-shrink-0">' +
                '<div class="d-flex align-items-center">' +
                  '<i class="fa-solid fa-gamepad text-warning fs-5 me-2" aria-hidden="true"></i>' +
                  '<div>' +
                    '<h4 class="h6 fw-bold mb-0 text-white" data-sim="title">Challenge</h4>' +
                    '<small class="text-light opacity-75" data-sim="step"></small>' +
                  '</div>' +
                '</div>' +
                '<div class="d-flex align-items-center gap-2">' +
                  '<span class="euaa-sim-badge" data-sim="score"></span>' +
                  '<button class="btn-close btn-close-white ms-2" type="button" ' +
                    'data-bs-dismiss="modal" aria-label="Close"></button>' +
                '</div>' +
              '</div>' +
              '<div class="progress rounded-0 flex-shrink-0" style="height:6px;">' +
                '<div class="progress-bar bg-warning" style="width:0%;" role="progressbar" ' +
                  'data-sim="progress"></div>' +
              '</div>' +
              '<div class="p-3 p-md-4 flex-grow-1" style="overflow-y:auto;max-height:70vh;">' +
                '<div class="euaa-sim-dialogue mb-3">' +
                  '<div class="small fw-bold text-primary mb-1">' +
                    '<i class="fa-solid fa-headset me-1" aria-hidden="true"></i>' +
                    '<span data-sim="speaker">Scenario Context</span>' +
                  '</div>' +
                  '<p data-sim="context" class="mb-0 small"></p>' +
                '</div>' +
                '<p data-sim="question" class="fw-bold mb-3" style="color:#24234C;"></p>' +
                '<div data-sim="options"></div>' +
                '<div style="display:none;" data-sim="feedback" class="mt-3"></div>' +
                '<div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">' +
                  '<button class="btn btn-outline-secondary btn-sm" type="button" ' +
                    'data-bs-dismiss="modal">Close</button>' +
                  '<button class="btn btn-primary btn-sm fw-bold px-3 py-2" ' +
                    'style="display:none;" type="button" data-sim="next">Next Scenario →</button>' +
                '</div>' +
              '</div>' +
            '</section>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---------- 3. Load JSON on first open, then render ----------
  var loaded = {};

  function loadAndRender(modalEl) {
    var modalId = modalEl.id;
    if (loaded[modalId]) return;
    loaded[modalId] = true;

    var source = modalEl.getAttribute("data-sim-source");
    var state = { index: 0, score: 0, data: null };

    fetch(source)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        state.data = data;
        var titleEl = modalEl.querySelector('[data-sim="title"]');
        if (titleEl) titleEl.textContent = data.title || "Challenge";
        renderScenario(modalEl, state);
      })
      .catch(function (err) {
        var ctx = modalEl.querySelector('[data-sim="context"]');
        if (ctx) ctx.textContent = "Failed to load scenarios. Check the data-sim-source URL.";
        console.error("Sim load error:", err);
      });
  }

  // ---------- 4. Render a single scenario ----------
  function renderScenario(modalEl, state) {
    var scenarios = state.data.scenarios || [];
    var total = scenarios.length;
    var s = scenarios[state.index];

    modalEl.querySelector('[data-sim="step"]').textContent =
      "Scenario " + (state.index + 1) + " of " + total;
    modalEl.querySelector('[data-sim="score"]').textContent =
      "Score: " + state.score + "/" + total;
    modalEl.querySelector('[data-sim="context"]').textContent = s.context || "";
    modalEl.querySelector('[data-sim="question"]').textContent = s.question || "";

    var progress = modalEl.querySelector('[data-sim="progress"]');
    progress.style.width = (state.index / total * 100) + "%";

    var optionsEl = modalEl.querySelector('[data-sim="options"]');
    optionsEl.innerHTML = "";
    var feedbackEl = modalEl.querySelector('[data-sim="feedback"]');
    feedbackEl.style.display = "none";
    feedbackEl.innerHTML = "";

    var nextBtn = modalEl.querySelector('[data-sim="next"]');
    nextBtn.style.display = "none";

    s.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-outline-primary w-100 text-start mb-2";
      btn.textContent = opt.text;
      btn.addEventListener("click", function () {
        handleAnswer(modalEl, state, opt, btn, optionsEl, feedbackEl, nextBtn);
      });
      optionsEl.appendChild(btn);
    });
  }

  // ---------- 5. Handle an answer click ----------
  function handleAnswer(modalEl, state, opt, btn, optionsEl, feedbackEl, nextBtn) {
    Array.prototype.forEach.call(optionsEl.children, function (b) {
      b.disabled = true;
    });

    if (opt.correct) {
      state.score++;
      btn.classList.remove("btn-outline-primary");
      btn.classList.add("btn-success");
    } else {
      btn.classList.remove("btn-outline-primary");
      btn.classList.add("btn-danger");
      Array.prototype.forEach.call(optionsEl.children, function (b) {
        var s = state.data.scenarios[state.index];
        var idx = Array.prototype.indexOf.call(optionsEl.children, b);
        if (s.options[idx].correct) {
          b.classList.remove("btn-outline-primary");
          b.classList.add("btn-success");
        }
      });
    }

    feedbackEl.style.display = "block";
    feedbackEl.innerHTML = '<p class="mb-0 small"><strong>' +
      (opt.correct ? "Correct." : "Not quite.") + '</strong> ' +
      (state.data.scenarios[state.index].feedback || "") + '</p>';

    modalEl.querySelector('[data-sim="score"]').textContent =
      "Score: " + state.score + "/" + state.data.scenarios.length;

    var isLast = state.index === state.data.scenarios.length - 1;
    if (isLast) {
      var progress = modalEl.querySelector('[data-sim="progress"]');
      progress.style.width = "100%";
      nextBtn.textContent = "Finish";
      nextBtn.style.display = "inline-block";
      nextBtn.onclick = function () {
        feedbackEl.innerHTML = '<p class="mb-0"><strong>Simulation complete.</strong> ' +
          'You scored ' + state.score + ' out of ' + state.data.scenarios.length + '.</p>';
        nextBtn.style.display = "none";
      };
    } else {
      nextBtn.style.display = "inline-block";
      nextBtn.onclick = function () {
        state.index++;
        renderScenario(modalEl, state);
      };
    }
  }

  // ---------- 6. Run when DOM ready ----------
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTriggers);
  } else {
    initTriggers();
  }
})();
