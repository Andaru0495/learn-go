/* Paham Backend Go — interaksi ringan: progres, MCQ, Parsons. */
(function () {
  "use strict";

  var DONE_KEY = "paham-go.done.v1";
  var DONE_ITEMS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "kuis"];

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
      });
    });
  }

  /* ---------- sidebar ---------- */

  function bindMenu() {
    var btn = document.getElementById("menu-btn");
    var sidebar = document.getElementById("sidebar");
    if (!btn || !sidebar) return;

    function setOpen(open) {
      sidebar.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }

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

  function bindMCQ() {
    document.querySelectorAll(".mcq").forEach(function (mcq) {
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

          updateQuizSummary();
        });
      });
    });

    var reset = document.getElementById("quiz-reset");
    if (reset) {
      reset.addEventListener("click", function () {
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
        updateQuizSummary();
      });
    }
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

  document.addEventListener("DOMContentLoaded", function () {
    bindMenu();
    bindDoneToggles();
    bindMCQ();
    bindParsons();
    updateProgress();
    updateQuizSummary();
  });
})();
