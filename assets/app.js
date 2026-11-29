/* Paham Backend Go — interaksi ringan: progres, MCQ, Parsons. */
(function () {
  "use strict";

  var DONE_KEY = "paham-go.done.v1";
  var DONE_ITEMS = ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "g10", "g11", "01", "02", "03", "04", "05", "06", "07", "08", "09", "kuis"];

  function readDone() {
    try {
      var raw = window.localStorage.getItem(DONE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function writeDone(done) {
    try {
      window.localStorage.setItem(DONE_KEY, JSON.stringify(done));
    } catch (err) {
      /* mode file:// atau private bisa menolak; progres cukup di memori. */
    }
  }

  var done = readDone();

  /* ---------- denyut dekoratif ---------- */

  function pulse() {
    var mark = document.querySelector(".brand-mark");
    var bar = document.querySelector(".progress");
    var targets = [mark, bar];
    for (var i = 0; i < targets.length; i += 1) {
      var el = targets[i];
      if (!el) continue;
      el.classList.remove("is-pulse");
      /* memaksa reflow supaya animasi bisa diputar ulang */
      void el.offsetWidth;
      el.classList.add("is-pulse");
      window.setTimeout(function (node) {
        return function () { node.classList.remove("is-pulse"); };
      }(el), 700);
    }
  }

  function updateProgress() {
    var count = 0;
    DONE_ITEMS.forEach(function (id) {
      if (done[id]) count++;
    });

    var bar = document.getElementById("progress-bar");
    var text = document.getElementById("progress-text");
    if (bar) bar.style.width = Math.round((count / DONE_ITEMS.length) * 100) + "%";
    if (text) text.textContent = count + " dari " + DONE_ITEMS.length + " bagian selesai";

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.classList.toggle("done", Boolean(done[link.getAttribute("data-nav")]));
    });
  }

  function bindDoneToggles() {
    document.querySelectorAll("input[data-done]").forEach(function (box) {
      var id = box.getAttribute("data-done");
      box.checked = Boolean(done[id]);
      var label = box.closest(".done-toggle");
      if (label) label.classList.toggle("is-done", box.checked);

      box.addEventListener("change", function () {
        done[id] = box.checked;
        writeDone(done);
        document.querySelectorAll('input[data-done="' + id + '"]').forEach(function (other) {
          other.checked = box.checked;
          var wrap = other.closest(".done-toggle");
          if (wrap) wrap.classList.toggle("is-done", box.checked);
        });
        updateProgress();
        pulse();
      });
    });
  }

  /* ---------- sidebar ---------- */

  function bindMenu() {
    var btn = document.getElementById("menu-btn");
    var sidebar = document.getElementById("sidebar");
    if (!btn || !sidebar) return;

    var scrim = document.createElement("div");
    scrim.className = "sidebar-scrim";
    scrim.hidden = true;
    document.body.appendChild(scrim);

    function setOpen(open) {
      sidebar.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      scrim.hidden = !open;
    }

    scrim.addEventListener("click", function () { setOpen(false); });

    btn.addEventListener("click", function () {
      setOpen(!sidebar.classList.contains("open"));
    });

    sidebar.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!sidebar.classList.contains("open")) return;
      if (sidebar.contains(event.target) || btn.contains(event.target)) return;
      setOpen(false);
    });
  }

  /* ---------- MCQ ---------- */

  function updateQuizSummary() {
    var quiz = document.getElementById("quiz");
    if (!quiz) return;

    var all = quiz.querySelectorAll(".mcq");
    var answered = quiz.querySelectorAll('.mcq[data-answered="true"]');
    var correct = quiz.querySelectorAll('.mcq[data-correct="true"]');

    var answeredEl = document.getElementById("quiz-answered");
    var correctEl = document.getElementById("quiz-correct");
    var totalEl = document.getElementById("quiz-total");
    if (totalEl) totalEl.textContent = String(all.length);
    if (answeredEl) answeredEl.textContent = String(answered.length);
    if (correctEl) correctEl.textContent = String(correct.length);

    var note = document.getElementById("quiz-note");
    if (note && answered.length === all.length && all.length > 0) {
      var pct = Math.round((correct.length / all.length) * 100);
      var message = "Semua terjawab. Skor " + correct.length + "/" + all.length + " (" + pct + "%).";
      if (pct === 100) message += " Mantap — coba jelaskan ulang tiap jawaban tanpa melihat.";
      else if (pct >= 70) message += " Sudah kuat; ulangi bagian yang salah besok, bukan hari ini.";
      else message += " Baca ulang halaman terkait, lalu kerjakan kuis lagi tanpa melihat catatan.";
      note.textContent = message;
    } else if (note) {
      note.textContent = "";
    }
  }

  function shuffle(list) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function sample(list, count) {
    return shuffle(list).slice(0, count);
  }

  function bankSize(key) {
    var banks = window.PAHAM_BANKS || {};
    if (key === "all") {
      return Object.keys(banks).reduce(function (total, name) {
        return total + banks[name].length;
      }, 0);
    }
    return (banks[key] || []).length;
  }

  function renderBankQuiz(container) {
    var key = container.getAttribute("data-quiz-bank");
    var banks = window.PAHAM_BANKS || {};
    var pool = key === "all"
      ? Object.keys(banks).reduce(function (all, name) {
          return all.concat(banks[name]);
        }, [])
      : (banks[key] || []);
    if (!pool.length) return;

    var requested = parseInt(container.getAttribute("data-quiz-count"), 10) || 5;
    var picked = sample(pool, Math.min(requested, pool.length));

    container.textContent = "";

    picked.forEach(function (item, index) {
      var mcq = document.createElement("div");
      mcq.className = "mcq";
      mcq.setAttribute("data-question", key + "-" + index);

      var question = document.createElement("p");
      question.className = "mcq-q";

      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = "Soal " + (index + 1);
      question.appendChild(tag);

      var text = document.createElement("span");
      text.innerHTML = item.q;
      question.appendChild(text);

      var options = document.createElement("div");
      options.className = "options";

      shuffle(item.options).forEach(function (opt, optIndex) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "option";
        button.setAttribute("data-correct", opt.correct ? "true" : "false");
        button.setAttribute("data-why", opt.why);

        var letter = document.createElement("span");
        letter.className = "letter";
        letter.textContent = "ABCD".charAt(optIndex);
        button.appendChild(letter);

        var label = document.createElement("span");
        label.innerHTML = opt.text;
        button.appendChild(label);

        options.appendChild(button);
      });

      var feedback = document.createElement("p");
      feedback.className = "feedback";
      feedback.setAttribute("aria-live", "polite");

      mcq.appendChild(question);
      mcq.appendChild(options);
      mcq.appendChild(feedback);
      container.appendChild(mcq);
    });
  }

  function renderBankQuizzes() {
    document.querySelectorAll("[data-quiz-bank]").forEach(function (container) {
      renderBankQuiz(container);
      if (!container.querySelector(".mcq")) return;
      if (container.id === "quiz") return;

      var tools = document.createElement("p");
      tools.className = "quiz-reroll";

      var button = document.createElement("button");
      button.type = "button";
      button.className = "btn";
      button.textContent = "Ganti soal";
      button.addEventListener("click", function () {
        renderBankQuiz(container);
        bindMCQ(container);
      });

      var note = document.createElement("span");
      note.className = "small";
      note.textContent = " Soal dipilih acak dari bank " + bankSize(container.getAttribute("data-quiz-bank")) + " soal. Muat ulang untuk set lain.";

      tools.appendChild(button);
      tools.appendChild(note);
      container.parentNode.insertBefore(tools, container.nextSibling);
    });
  }

  function bindMCQ(root) {
    (root || document).querySelectorAll(".mcq").forEach(function (mcq) {
      var options = mcq.querySelectorAll(".option");
      var feedback = mcq.querySelector(".feedback");

      options.forEach(function (option) {
        option.addEventListener("click", function () {
          if (mcq.getAttribute("data-answered") === "true") return;

          var correct = option.getAttribute("data-correct") === "true";
          var why = option.getAttribute("data-why") || "";
          mcq.setAttribute("data-answered", "true");
          mcq.setAttribute("data-correct", correct ? "true" : "false");

          options.forEach(function (other) {
            other.disabled = true;
            if (other.getAttribute("data-correct") === "true") {
              other.classList.add("is-correct");
            } else if (other === option) {
              other.classList.add("is-wrong");
            } else {
              other.classList.add("is-dim");
            }
          });

          if (feedback) {
            feedback.classList.add("show", correct ? "ok" : "no");
            feedback.textContent = (correct ? "Benar. " : "Belum tepat. ") + why;
          }

          pulse();
          updateQuizSummary();
        });
      });
    });
  }

  function bindQuizReset() {
    var reset = document.getElementById("quiz-reset");
    if (!reset) return;

    reset.addEventListener("click", function () {
      var quiz = document.getElementById("quiz");
      if (quiz && quiz.hasAttribute("data-quiz-bank")) {
        renderBankQuiz(quiz);
        bindMCQ(quiz);
      } else {
        document.querySelectorAll("#quiz .mcq").forEach(function (mcq) {
          mcq.removeAttribute("data-answered");
          mcq.removeAttribute("data-correct");
          mcq.querySelectorAll(".option").forEach(function (option) {
            option.disabled = false;
            option.classList.remove("is-correct", "is-wrong", "is-dim");
          });
          var feedback = mcq.querySelector(".feedback");
          if (feedback) {
            feedback.classList.remove("show", "ok", "no");
            feedback.textContent = "";
          }
        });
      }
      updateQuizSummary();
    });
  }

  /* ---------- Parsons ---------- */

  function bindParsons() {
    document.querySelectorAll(".parsons").forEach(function (box) {
      var list = box.querySelector(".parsons-list");
      if (!list) return;

      list.querySelectorAll("li").forEach(function (item) {
        if (!item.querySelector(".p-text")) {
          var span = document.createElement("span");
          span.className = "p-text";
          while (item.firstChild) span.appendChild(item.firstChild);
          item.appendChild(span);
        }

        var move = document.createElement("span");
        move.className = "p-move";
        move.innerHTML =
          '<button type="button" data-dir="up" aria-label="Naikkan baris">↑</button>' +
          '<button type="button" data-dir="down" aria-label="Turunkan baris">↓</button>';
        item.appendChild(move);
      });

      list.addEventListener("click", function (event) {
        var btn = event.target.closest("button[data-dir]");
        if (!btn) return;
        var item = btn.closest("li");
        if (!item) return;

        if (btn.getAttribute("data-dir") === "up" && item.previousElementSibling) {
          list.insertBefore(item, item.previousElementSibling);
        } else if (btn.getAttribute("data-dir") === "down" && item.nextElementSibling) {
          list.insertBefore(item.nextElementSibling, item);
        }
      });

      var check = box.querySelector(".check");
      var feedback = box.querySelector(".feedback");
      if (check) {
        check.addEventListener("click", function () {
          var expected = (box.getAttribute("data-order") || "").split(",");
          var actual = Array.prototype.map.call(list.children, function (li) {
            return li.getAttribute("data-step");
          });
          var allOk = true;

          Array.prototype.forEach.call(list.children, function (li, index) {
            var ok = li.getAttribute("data-step") === expected[index];
            li.classList.toggle("is-ok", ok);
            li.classList.toggle("is-bad", !ok);
            if (!ok) allOk = false;
          });

          if (feedback) {
            feedback.classList.add("show", allOk ? "ok" : "no");
            feedback.textContent = allOk
              ? "Urutan benar. Perhatikan alasan tiap langkah, bukan hafal urutannya."
              : "Belum tepat. Baris hijau sudah di posisi benar; pindahkan yang merah.";
          }
        });
      }
    });
  }

  /* ---------- hiasan interaktif: hamparan titik hero ---------- */

  function initHeroDots() {
    var content = document.querySelector(".content");
    if (!content || !window.requestAnimationFrame) return;

    var reduce = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

    var canvas = document.createElement("canvas");
    canvas.className = "hero-dots";
    canvas.setAttribute("aria-hidden", "true");
    content.insertBefore(canvas, content.firstChild);

    var ctx = canvas.getContext("2d");
    if (!ctx) { content.removeChild(canvas); return; }

    var GAP = 26;
    var RADIUS = 116;
    var dots = [];
    var width = 0;
    var height = 0;
    var dpr = 1;
    var pointerX = -9999;
    var pointerY = -9999;
    var camX = 0;
    var camY = 0;
    var targetCamX = 0;
    var targetCamY = 0;
    var ripple = { x: 0, y: 0, start: 0, active: false };
    var frame = null;

    function heroHeight() {
      var anchor = content.querySelector(".lead") || content.querySelector("h1");
      if (!anchor) return Math.min(360, content.clientHeight);
      var aRect = anchor.getBoundingClientRect();
      var cRect = content.getBoundingClientRect();
      var bottom = aRect.bottom - cRect.top + 30;
      return Math.max(200, Math.min(bottom, 560));
    }

    function clock() {
      return window.performance && window.performance.now
        ? window.performance.now()
        : Date.now();
    }

    function build() {
      width = content.clientWidth;
      height = heroHeight();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.height = height + "px";
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      var index = 0;
      for (var y = GAP; y < height; y += GAP) {
        for (var x = GAP; x < width; x += GAP) {
          index += 1;
          /* kedalaman deterministik 0.35–1.15: titik dekat lebih besar dan bergeser lebih jauh */
          var depth = 0.35 + (((x * 13 + y * 7 + index * 17) % 80) / 100);
          dots.push({ bx: x, by: y, x: x, y: y, tx: x, ty: y, z: depth });
        }
      }
    }

    function rippleAmount() {
      if (!ripple.active) return 0;
      var amount = 1 - (clock() - ripple.start) / 650;
      if (amount <= 0) { ripple.active = false; return 0; }
      return amount;
    }

    function target() {
      camX += (targetCamX - camX) * 0.09;
      camY += (targetCamY - camY) * 0.09;

      var ripplePower = rippleAmount();
      var reach = RADIUS * 1.8;

      for (var i = 0; i < dots.length; i += 1) {
        var d = dots[i];
        var baseX = d.bx + camX * 18 * d.z;
        var baseY = d.by + camY * 14 * d.z;
        var tx = baseX;
        var ty = baseY;

        var dx = baseX - pointerX;
        var dy = baseY - pointerY;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < RADIUS) {
          var t = 1 - dist / RADIUS;
          var push = t * t * 12;
          tx += (dist ? dx / dist : 0) * push;
          ty += (dist ? dy / dist : 0) * push;
        }

        if (ripplePower > 0) {
          var rx = baseX - ripple.x;
          var ry = baseY - ripple.y;
          var rd = Math.sqrt(rx * rx + ry * ry);
          if (rd < reach && rd > 0.1) {
            var rt = 1 - rd / reach;
            tx += (rx / rd) * rt * 24 * ripplePower;
            ty += (ry / rd) * rt * 24 * ripplePower;
          }
        }

        d.tx = tx;
        d.ty = ty;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      var ripplePower = rippleAmount();
      var reach = RADIUS * 1.8;

      for (var i = 0; i < dots.length; i += 1) {
        var d = dots[i];
        d.x += (d.tx - d.x) * 0.15;
        d.y += (d.ty - d.y) * 0.15;

        var dx = d.x - pointerX;
        var dy = d.y - pointerY;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var near = dist < RADIUS ? 1 - dist / RADIUS : 0;

        var rippleNear = 0;
        if (ripplePower > 0) {
          var rx = d.x - ripple.x;
          var ry = d.y - ripple.y;
          var rd = Math.sqrt(rx * rx + ry * ry);
          if (rd < reach) rippleNear = (1 - rd / reach) * ripplePower;
        }

        var glow = Math.max(near, rippleNear);
        ctx.beginPath();
        ctx.arc(d.x, d.y, 0.8 + d.z * 0.9 + glow * 1.0, 0, Math.PI * 2);
        ctx.fillStyle = glow > 0.02
          ? "rgba(29,78,137," + (0.12 + glow * 0.34).toFixed(3) + ")"
          : "rgba(92,99,109," + (0.13 + d.z * 0.10).toFixed(3) + ")";
        ctx.fill();
      }
    }

    function settling() {
      if (Math.abs(targetCamX - camX) > 0.005 ||
          Math.abs(targetCamY - camY) > 0.005) return true;
      if (ripple.active) return true;
      for (var i = 0; i < dots.length; i += 1) {
        if (Math.abs(dots[i].tx - dots[i].x) > 0.25 ||
            Math.abs(dots[i].ty - dots[i].y) > 0.25) return true;
      }
      return false;
    }

    function tick() {
      frame = null;
      target();
      draw();
      if (settling()) frame = window.requestAnimationFrame(tick);
    }

    function kick() {
      if (frame === null) frame = window.requestAnimationFrame(tick);
    }

    function setPointer(event) {
      var rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      targetCamX = Math.max(-1, Math.min(1, (pointerX / Math.max(1, width) - 0.5) * 2));
      targetCamY = Math.max(-1, Math.min(1, (pointerY / Math.max(1, height) - 0.5) * 2));
      kick();
    }

    function resetPointer() {
      pointerX = -9999;
      pointerY = -9999;
      targetCamX = 0;
      targetCamY = 0;
      kick();
    }

    build();
    target();
    draw();

    if (!reduce) {
      /* pointer events mencakup mouse, pena, dan sentuhan (drag di mobile) */
      content.addEventListener("pointermove", setPointer);
      content.addEventListener("pointerdown", function (event) {
        setPointer(event);
        ripple.x = pointerX;
        ripple.y = pointerY;
        ripple.start = clock();
        ripple.active = true;
        kick();
      });
      content.addEventListener("pointerleave", resetPointer);
      content.addEventListener("pointercancel", resetPointer);
      window.addEventListener("blur", resetPointer);
    }

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        build();
        resetPointer();
        draw();
      }, 150);
    });
  }

  /* ---------- latihan gaya LeetCode ---------- */

  function bindLabs() {
    document.querySelectorAll("[data-lab]").forEach(function (lab) {
      var id = lab.getAttribute("data-lab") || "lab";
      var editor = lab.querySelector(".lab-editor");
      var answer = lab.querySelector(".lab-answer");
      var reveal = lab.querySelector("[data-lab-reveal]");
      var reset = lab.querySelector("[data-lab-reset]");
      var key = "paham-go.lab." + id;

      if (editor) {
        try {
          var saved = window.localStorage.getItem(key);
          if (saved) editor.value = saved;
        } catch (err) { /* abaikan */ }

        editor.addEventListener("input", function () {
          try { window.localStorage.setItem(key, editor.value); } catch (err) { /* abaikan */ }
        });
      }

      if (reveal && answer) {
        reveal.setAttribute("aria-expanded", "false");
        reveal.addEventListener("click", function () {
          var hidden = answer.hasAttribute("hidden");
          if (hidden) {
            answer.removeAttribute("hidden");
            reveal.textContent = "Sembunyikan jawaban";
            reveal.setAttribute("aria-expanded", "true");
          } else {
            answer.setAttribute("hidden", "");
            reveal.textContent = "Lihat jawaban";
            reveal.setAttribute("aria-expanded", "false");
          }
        });
      }

      if (reset && editor) {
        reset.addEventListener("click", function () {
          editor.value = "";
          try { window.localStorage.removeItem(key); } catch (err) { /* abaikan */ }
          editor.focus();
        });
      }
    });
  }

  /* ---------- transisi antar-halaman ---------- */

  function bindPageTransitions() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var leaving = false;
    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var link = event.target.closest ? event.target.closest("a[href]") : null;
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;
      if (link.hasAttribute("data-no-transition")) return;

      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;

      var url;
      try { url = new URL(href, window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (url.pathname.slice(-5) !== ".html") return;

      event.preventDefault();
      if (leaving) return;
      leaving = true;
      document.documentElement.classList.add("is-leaving");
      window.setTimeout(function () { window.location.href = url.href; }, 160);
    });

    window.addEventListener("pageshow", function (event) {
      if (event.persisted) {
        document.documentElement.classList.remove("is-leaving");
        leaving = false;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindMenu();
    bindDoneToggles();
    renderBankQuizzes();
    bindMCQ();
    bindQuizReset();
    bindParsons();
    bindLabs();
    bindPageTransitions();
    initHeroDots();
    updateProgress();
    updateQuizSummary();
  });
})();
