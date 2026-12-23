(function () {
  "use strict";

  // ============================================================
  // Audio Engine — Web Audio + Decoded Keyboard MP3
  // ============================================================
  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  var actx = null;
  var MASTER_VOLUME = 0.8;

  var TYPING_SOUND_URL =
    "https://cdn.jsdelivr.net/gh/mnsbkk/euaa-interpretation-curriculum@main/04_MEDIA_ASSETS/Video_and_Audio/keyboard-typing-sound-effect.mp3";

  var typingBuffer = null;
  var typingLoading = false;
  var TYPING_VOLUME = 0.35;
  var TYPING_SOUND_INTERVAL = 110;
  var TYPING_SOUND_DURATION = 0.14;

  function ensureAudio() {
    if (!actx && AudioCtx) actx = new AudioCtx();
    if (actx && actx.state === "suspended") {
      actx.resume().catch(function () {});
    }
  }

  function loadTypingBuffer(callback) {
    if (typingBuffer) {
      if (callback) callback();
      return;
    }
    if (typingLoading) return;
    typingLoading = true;
    ensureAudio();
    if (!actx) {
      typingLoading = false;
      return;
    }

    fetch(TYPING_SOUND_URL)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      })
      .then(function (buf) { return actx.decodeAudioData(buf); })
      .then(function (decoded) {
        typingBuffer = decoded;
        typingLoading = false;
        if (callback) callback();
      })
      .catch(function (err) {
        typingLoading = false;
        console.warn("Typing MP3 failed to load:", err);
      });
  }

  loadTypingBuffer();

  function tone(freq, duration, type, volume, delay) {
    if (!actx) return;
    var osc = actx.createOscillator();
    var gain = actx.createGain();
    osc.type = type || "sine";
    var t0 = actx.currentTime + (delay || 0);
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime((volume || 0.12) * MASTER_VOLUME, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(actx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function playTypingBuffer() {
    ensureAudio();
    if (!actx) return;
    if (!typingBuffer) {
      // Fallback synthetic click until the MP3 buffer is ready
      tone(720 + Math.random() * 120, 0.025, "square", 0.03);
      return;
    }
    var src = actx.createBufferSource();
    src.buffer = typingBuffer;
    var gain = actx.createGain();
    gain.gain.value = TYPING_VOLUME * MASTER_VOLUME * (0.85 + Math.random() * 0.3);
    src.connect(gain);
    gain.connect(actx.destination);
    src.start(actx.currentTime, 0, TYPING_SOUND_DURATION);
  }

  var sounds = {
    type: function () { playTypingBuffer(); },
    click: function () { ensureAudio(); tone(620, 0.07, "triangle", 0.1); },
    correct: function () {
      ensureAudio();
      tone(523.25, 0.12, "sine", 0.13, 0);
      tone(659.25, 0.12, "sine", 0.13, 0.09);
      tone(783.99, 0.22, "sine", 0.15, 0.18);
    },
    wrong: function () {
      ensureAudio();
      tone(220, 0.16, "sawtooth", 0.09, 0);
      tone(174.61, 0.24, "sawtooth", 0.09, 0.12);
    },
    win: function () {
      ensureAudio();
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach(function (f, i) {
        tone(f, 0.2, "triangle", 0.13, i * 0.11);
      });
    }
  };

  // ============================================================
  // Helpers
  // ============================================================
  function openModal(modalEl, callback) {
    if (typeof require === "undefined") {
      setTimeout(function () { openModal(modalEl, callback); }, 100);
      return;
    }
    require(["theme_boost/index"], function (BootstrapIndex) {
      callback(BootstrapIndex.Modal);
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Parse inline markdown into segments: { text, bold, italic }
  function parseInline(raw) {
    var segs = [];
    var re = /(\*\*\*[\s\S]+?\*\*\*|\*\*[\s\S]+?\*\*|\*[\s\S]+?\*)/g;
    var last = 0;
    var m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) {
        segs.push({ text: raw.slice(last, m.index), bold: false, italic: false });
      }
      var tok = m[0];
      if (tok.slice(0, 3) === "***") {
        segs.push({ text: tok.slice(3, -3), bold: true, italic: true });
      } else if (tok.slice(0, 2) === "**") {
        segs.push({ text: tok.slice(2, -2), bold: true, italic: false });
      } else {
        segs.push({ text: tok.slice(1, -1), bold: false, italic: true });
      }
      last = m.index + tok.length;
    }
    if (last < raw.length) {
      segs.push({ text: raw.slice(last), bold: false, italic: false });
    }
    return segs;
  }

  function formatRich(text) {
    if (!text) return "";
    var segs = parseInline(String(text));
    return segs.map(function (s) {
      var t = escapeHtml(s.text);
      if (s.bold && s.italic) return "<strong><em>" + t + "</em></strong>";
      if (s.bold) return "<strong>" + t + "</strong>";
      if (s.italic) return "<em>" + t + "</em>";
      return t;
    }).join("");
  }

  // ============================================================
  // Typewriter Animation — types plain characters, preserves spaces
  // ============================================================
  var typeTimers = [];

  function clearTypeTimers() {
    typeTimers.forEach(function (t) { clearTimeout(t); });
    typeTimers = [];
  }

  function typewrite(el, rawText, opts) {
    opts = opts || {};
    clearTypeTimers();
    var raw = String(rawText || "");
    var segs = parseInline(raw);
    var speed = opts.speed || 30;
    el.innerHTML = "";

    var si = 0;           // segment index
    var ci = 0;           // char index within segment
    var currentWrap = null;
    var lastSound = 0;

    // Build segments as DOM nodes progressively
    function ensureWrap(seg) {
      if (seg.bold && seg.italic) {
        var w = document.createElement("strong");
        w.appendChild(document.createElement("em"));
        return { outer: w, inner: w.firstChild };
      }
      if (seg.bold) {
        var b = document.createElement("strong");
        return { outer: b, inner: b };
      }
      if (seg.italic) {
        var i = document.createElement("em");
        return { outer: i, inner: i };
      }
      return null;
    }

    loadTypingBuffer(function () {
      var t = setTimeout(step, 60);
      typeTimers.push(t);
    });

    function step() {
      if (si >= segs.length) return;
      var seg = segs[si];
      if (!currentWrap) currentWrap = ensureWrap(seg);

      var ch = seg.text.charAt(ci);
      if (ci === 0 && currentWrap) {
        el.appendChild(currentWrap.outer);
      }
      var target = currentWrap ? currentWrap.inner : el;
      target.appendChild(document.createTextNode(ch));

      if (ch !== " ") {
        var now = Date.now();
        if (now - lastSound >= TYPING_SOUND_INTERVAL) {
          sounds.type();
          lastSound = now;
        }
      }

      ci++;
      if (ci >= seg.text.length) {
        si++;
        ci = 0;
        currentWrap = null;
      }
      if (si < segs.length) {
        var t = setTimeout(step, speed);
        typeTimers.push(t);
      }
    }
  }

  // ============================================================
  // Confetti Animation
  // ============================================================
  function launchConfetti(container) {
    if (!container) return;
    var colors = ["#FCC402", "#1071D8", "#22C55E", "#EF4444", "#8B5CF6", "#F59E0B"];
    var count = 70;
    for (var i = 0; i < count; i++) {
      var piece = document.createElement("span");
      piece.className = "euaa-confetti-piece";
      piece.style.left = (Math.random() * 100) + "%";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = (Math.random() * 0.35) + "s";
      piece.style.animationDuration = (1.4 + Math.random() * 1.2) + "s";
      piece.style.width = (6 + Math.random() * 6) + "px";
      piece.style.height = (8 + Math.random() * 8) + "px";
      piece.style.transform = "rotate(" + (Math.random() * 360) + "deg)";
      container.appendChild(piece);
      (function (p) {
        setTimeout(function () {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 3200);
      })(piece);
    }
  }

  // ============================================================
  // Init Triggers
  // ============================================================
  function initTriggers() {
    var triggers = document.querySelectorAll("[data-euaa-sim]");
    if (!triggers.length) return;

    triggers.forEach(function (el, idx) {
      var source = el.getAttribute("data-sim-source");
      if (!source) return;
      var modalId = "euaaSimModal_" + idx;
      el.innerHTML = buildShell(modalId, source);
    });

    document.querySelectorAll("[data-sim-launch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ensureAudio();
        loadTypingBuffer();
        var modalEl = document.getElementById(btn.getAttribute("data-sim-target"));
        if (!modalEl) return;
        openModal(modalEl, function (Modal) {
          loadAndRender(modalEl, true);
          var modal = Modal.getOrCreateInstance(modalEl);
          modal.show();
        });
      });
    });
  }

  // ============================================================
  // Shell HTML (unchanged)
  // ============================================================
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
          '<div class="modal-content border-0 shadow-lg overflow-hidden" style="position:relative;">' +
            '<div class="euaa-confetti-layer" data-sim="confetti" ' +
              'style="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:60;"></div>' +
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
                  '<p data-sim="context" class="mb-0 small" style="min-height:1.2em;"></p>' +
                '</div>' +
                '<p data-sim="question" class="fw-bold mb-3" style="color:#24234C;"></p>' +
                '<div data-sim="options" class="d-grid gap-2"></div>' +
                '<div style="display:none;" data-sim="feedback" class="mt-3"></div>' +
                '<div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top flex-wrap gap-2">' +
                  '<button class="btn btn-outline-secondary btn-sm" type="button" ' +
                    'data-bs-dismiss="modal">Close</button>' +
                  '<div class="d-flex gap-2">' +
                    '<button class="btn btn-outline-warning btn-sm fw-bold px-3 py-2" ' +
                      'style="display:none;" type="button" data-sim="reset">' +
                      '<i class="fa-solid fa-rotate-left me-1" aria-hidden="true"></i>Reset Quiz</button>' +
                    '<button class="btn btn-primary btn-sm fw-bold px-3 py-2" ' +
                      'style="display:none;" type="button" data-sim="next">Next Scenario →</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</section>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ============================================================
  // Load & Render (unchanged)
  // ============================================================
  var cache = {};

  function loadAndRender(modalEl, freshStart) {
    var modalId = modalEl.id;
    var source = modalEl.getAttribute("data-sim-source");

    if (cache[modalId] && !freshStart) {
      renderScenario(modalEl, buildState(cache[modalId].preparedData));
      return;
    }

    if (cache[modalId]) {
      cache[modalId].preparedData = prepareScenarios(cache[modalId].rawData);
      renderScenario(modalEl, buildState(cache[modalId].preparedData));
      return;
    }

    fetch(source)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        cache[modalId] = {
          rawData: data,
          preparedData: prepareScenarios(data)
        };
        var titleEl = modalEl.querySelector('[data-sim="title"]');
        if (titleEl) titleEl.textContent = data.title || "Challenge";
        renderScenario(modalEl, buildState(cache[modalId].preparedData));
      })
      .catch(function (err) {
        var ctx = modalEl.querySelector('[data-sim="context"]');
        if (ctx) ctx.textContent = "Failed to load scenarios. Check the data-sim-source URL.";
        console.error("Sim load error:", err);
      });
  }

  function prepareScenarios(data) {
    return {
      title: data.title,
      scenarios: (data.scenarios || []).map(function (s) {
        return {
          context: s.context || "",
          question: s.question || "",
          feedback: s.feedback || "",
          options: shuffle(s.options || [])
        };
      })
    };
  }

  function buildState(data) {
    return { index: 0, score: 0, data: data, answered: [] };
  }

  // ============================================================
  // Render Scenario (unchanged)
  // ============================================================
  function renderScenario(modalEl, state) {
    var scenarios = state.data.scenarios || [];
    var total = scenarios.length;
    var s = scenarios[state.index];

    modalEl.querySelector('[data-sim="step"]').textContent =
      "Scenario " + (state.index + 1) + " of " + total;
    modalEl.querySelector('[data-sim="score"]').textContent =
      "Score: " + state.score + "/" + total;

    var ctxEl = modalEl.querySelector('[data-sim="context"]');
    typewrite(ctxEl, s.context || "", { speed: 30 });

    modalEl.querySelector('[data-sim="question"]').innerHTML = formatRich(s.question || "");

    var progress = modalEl.querySelector('[data-sim="progress"]');
    progress.style.width = (state.index / total * 100) + "%";

    var optionsEl = modalEl.querySelector('[data-sim="options"]');
    optionsEl.innerHTML = "";
    var feedbackEl = modalEl.querySelector('[data-sim="feedback"]');
    feedbackEl.style.display = "none";
    feedbackEl.innerHTML = "";
    var nextBtn = modalEl.querySelector('[data-sim="next"]');
    nextBtn.style.display = "none";
    var resetBtn = modalEl.querySelector('[data-sim="reset"]');
    resetBtn.style.display = "none";

    s.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "euaa-sim-option w-100";
      btn.innerHTML = formatRich(opt.text || "");
      btn.addEventListener("click", function () {
        sounds.click();
        handleAnswer(modalEl, state, opt, btn, optionsEl, feedbackEl, nextBtn, resetBtn);
      });
      optionsEl.appendChild(btn);
    });
  }

  // ============================================================
  // Handle Answer (unchanged)
  // ============================================================
  function handleAnswer(modalEl, state, opt, btn, optionsEl, feedbackEl, nextBtn, resetBtn) {
    clearTypeTimers();
    Array.prototype.forEach.call(optionsEl.children, function (b) { b.disabled = true; });

    if (opt.correct) {
      state.score++;
      btn.classList.add("is-correct");
      sounds.correct();
    } else {
      btn.classList.add("is-wrong");
      sounds.wrong();
      Array.prototype.forEach.call(optionsEl.children, function (b) {
        var idx = Array.prototype.indexOf.call(optionsEl.children, b);
        if (state.data.scenarios[state.index].options[idx].correct) {
          b.classList.add("is-correct");
        }
      });
    }

    state.answered.push(opt.correct);

    feedbackEl.style.display = "block";
    feedbackEl.innerHTML = '<p class="mb-0 small"><strong>' +
      (opt.correct ? "Correct." : "Not quite.") + '</strong> ' +
      formatRich(state.data.scenarios[state.index].feedback || "") + '</p>';

    modalEl.querySelector('[data-sim="score"]').textContent =
      "Score: " + state.score + "/" + state.data.scenarios.length;

    var isLast = state.index === state.data.scenarios.length - 1;
    if (isLast) {
      var progress = modalEl.querySelector('[data-sim="progress"]');
      progress.style.width = "100%";
      nextBtn.textContent = "Finish";
      nextBtn.style.display = "inline-block";
      nextBtn.onclick = function () {
        sounds.click();
        finishSimulation(modalEl, state, feedbackEl, nextBtn, resetBtn);
      };
    } else {
      nextBtn.style.display = "inline-block";
      nextBtn.onclick = function () {
        sounds.click();
        state.index++;
        renderScenario(modalEl, state);
      };
    }
  }

  // ============================================================
  // Finish & Celebration (unchanged)
  // ============================================================
  function finishSimulation(modalEl, state, feedbackEl, nextBtn, resetBtn) {
    var total = state.data.scenarios.length;
    var passed = state.score >= Math.ceil(total * 0.6);

    feedbackEl.innerHTML =
      '<div class="text-center py-2">' +
        '<div class="mb-2" style="font-size:2rem;">' + (passed ? "🎉" : "💪") + '</div>' +
        '<p class="mb-1"><strong>' + (passed ? "Congratulations!" : "Good effort!") + '</strong></p>' +
        '<p class="mb-0 small">You scored ' + state.score + ' out of ' + total + '.</p>' +
      '</div>';

    nextBtn.style.display = "none";
    resetBtn.style.display = "inline-block";

    if (passed) {
      sounds.win();
      var confettiLayer = modalEl.querySelector('[data-sim="confetti"]');
      launchConfetti(confettiLayer);
      setTimeout(function () { launchConfetti(confettiLayer); }, 500);
    }

    resetBtn.onclick = function () {
      sounds.click();
      clearTypeTimers();
      if (cache[modalEl.id]) {
        cache[modalEl.id].preparedData = prepareScenarios(cache[modalEl.id].rawData);
        renderScenario(modalEl, buildState(cache[modalEl.id].preparedData));
      } else {
        loadAndRender(modalEl, true);
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTriggers);
  } else {
    initTriggers();
  }
})();
