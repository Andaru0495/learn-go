#!/usr/bin/env node
"use strict";

/*
 * Pemeriksa bank soal. Fokusnya bukan hanya struktur, tetapi juga petunjuk
 * yang membuat jawaban bisa ditebak tanpa memahami materi:
 *   - jawaban benar terlalu sering menjadi opsi terpanjang;
 *   - satu opsi jauh lebih panjang daripada opsi lain;
 *   - pengecoh memakai kata absolut.
 *
 * Jalankan: node tools/check-questions.js [--verbose]
 */

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.join(__dirname, "..");
var FILE = path.join(ROOT, "assets", "questions.js");
var EXPECTED_BANKS = ["g1", "g2", "g3", "g4", "01", "02", "03", "04", "05", "06", "07", "08", "09"];
var PER_BANK = 20;
var MAX_LONGEST_PCT = 35;
var MAX_PAIR_RATIO = 1.25;
var MIN_OPTION_RATIO = 0.6;
var ABSOLUTE = /\b(selalu|tidak pernah|hanya|pasti|mustahil|tidak mungkin|selamanya)\b/i;
var verbose = process.argv.indexOf("--verbose") !== -1;

var sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(FILE, "utf8"), sandbox);
var banks = sandbox.window.PAHAM_BANKS || {};

function strip(html) {
  return html.replace(/<[^>]+>/g, "").trim();
}

var errors = [];
var warnings = [];
var total = 0;
var longest = 0;
var shortest = 0;
var overPair = [];
var shortOption = [];
var absoluteOptions = [];
var seenQuestions = {};

EXPECTED_BANKS.forEach(function (key) {
  var list = banks[key];
  if (!Array.isArray(list)) {
    errors.push("bank " + key + " tidak ditemukan");
    return;
  }
  if (list.length !== PER_BANK) {
    errors.push("bank " + key + " berisi " + list.length + " soal, seharusnya " + PER_BANK);
  }

  list.forEach(function (item, index) {
    var id = key + "#" + (index + 1);
    total += 1;

    if (!item || typeof item.q !== "string" || !strip(item.q)) {
      errors.push(id + ": pertanyaan kosong");
      return;
    }
    if (seenQuestions[item.q]) {
      errors.push(id + ": pertanyaan duplikat dengan " + seenQuestions[item.q]);
    } else {
      seenQuestions[item.q] = id;
    }
    if (!Array.isArray(item.options) || item.options.length !== 4) {
      errors.push(id + ": jumlah opsi bukan 4");
      return;
    }

    var correct = item.options.filter(function (option) { return option.correct; });
    if (correct.length !== 1) {
      errors.push(id + ": jawaban benar ada " + correct.length + ", seharusnya 1");
      return;
    }

    var lengths = [];
    var seenText = {};
    item.options.forEach(function (option, optionIndex) {
      var text = strip(option.text || "");
      if (!text) errors.push(id + " opsi " + (optionIndex + 1) + ": teks kosong");
      if (!option.why || !strip(option.why)) {
        errors.push(id + " opsi " + (optionIndex + 1) + ": alasan kosong");
      }
      if (seenText[text]) {
        errors.push(id + " opsi " + (optionIndex + 1) + ": teks duplikat");
      }
      seenText[text] = true;
      lengths.push(text.length);
      if (!option.correct && ABSOLUTE.test(text)) {
        absoluteOptions.push(id + " opsi " + (optionIndex + 1) + ": " + text);
      }
    });

    var correctLength = strip(correct[0].text).length;
    var wrongLengths = item.options
      .filter(function (option) { return !option.correct; })
      .map(function (option) { return strip(option.text).length; });
    var maxWrong = Math.max.apply(null, wrongLengths);
    var minWrong = Math.min.apply(null, wrongLengths);

    if (correctLength > maxWrong) longest += 1;
    if (correctLength < minWrong) shortest += 1;

    var pairRatio = correctLength / Math.max(1, maxWrong);
    if (pairRatio > MAX_PAIR_RATIO) {
      overPair.push(id + ": benar " + correctLength + ", salah terpanjang " + maxWrong + " (rasio " + pairRatio.toFixed(2) + ")");
    }

    var maxOption = Math.max.apply(null, lengths);
    var minOption = Math.min.apply(null, lengths);
    if (minOption < maxOption * MIN_OPTION_RATIO) {
      shortOption.push(id + ": opsi terpendek " + minOption + ", terpanjang " + maxOption);
    }
  });
});

Object.keys(banks).forEach(function (key) {
  if (EXPECTED_BANKS.indexOf(key) === -1) errors.push("bank tak terduga: " + key);
});

var longestPct = total ? (100 * longest) / total : 0;

console.log("Bank soal: " + Object.keys(banks).sort().join(", "));
console.log("Total soal: " + total);
console.log("Jawaban benar = opsi terpanjang: " + longest + "/" + total + " (" + longestPct.toFixed(1) + "%) [ambang " + MAX_LONGEST_PCT + "%]");
console.log("Jawaban benar = opsi terpendek: " + shortest + "/" + total);
console.log("Soal dengan rasio benar/salah > " + MAX_PAIR_RATIO + ": " + overPair.length);
console.log("Soal dengan opsi < " + (MIN_OPTION_RATIO * 100) + "% opsi terpanjang: " + shortOption.length + " (peringatan)");
console.log("Opsi salah dengan kata absolut: " + absoluteOptions.length + " (peringatan)");

if (longestPct > MAX_LONGEST_PCT || overPair.length > 0) {
  errors.push("bias panjang melewati ambang");
}

if (errors.length) {
  console.error("\nMASALAH:");
  errors.forEach(function (message) { console.error("- " + message); });
}

if (verbose) {
  if (overPair.length) {
    console.error("\nRasio panjang berlebih:");
    overPair.forEach(function (message) { console.error("- " + message); });
  }
  if (shortOption.length) {
    console.log("\nOpsi terlalu pendek:");
    shortOption.forEach(function (message) { console.log("- " + message); });
  }
  if (absoluteOptions.length) {
    console.log("\nKata absolut pada pengecoh:");
    absoluteOptions.forEach(function (message) { console.log("- " + message); });
  }
}

if (errors.length) {
  console.error("\nGAGAL: bank soal perlu diperbaiki.");
  process.exit(1);
}

console.log("\nLULUS: struktur dan bias panjang dalam ambang.");
