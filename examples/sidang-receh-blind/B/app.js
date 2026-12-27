(function () {
  "use strict";

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("sr:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("sr:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pad(n) { return String(n).padStart(2, "0"); }
  function fmt(s) { return pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60); }
  function stampIn(el) { el.classList.remove("is-in"); void el.offsetWidth; el.classList.add("is-in"); el.style.opacity = 1; }

  /* ---- Sealed-verdict countdowns. Deadlines persist so a return visit shows less time left. ---- */
  var clocks = Array.prototype.slice.call(document.querySelectorAll("[data-deadline]"));
  var deadlines = store.get("deadlines", {});
  clocks.forEach(function (el) {
    var id = el.getAttribute("data-deadline");
    if (!deadlines[id] || deadlines[id] < Date.now() - 864e5) {
      deadlines[id] = Date.now() + Number(el.getAttribute("data-offset")) * 1000;
    }
  });
  store.set("deadlines", deadlines);

  function tick() {
    clocks.forEach(function (el) {
      var left = Math.max(0, Math.round((deadlines[el.getAttribute("data-deadline")] - Date.now()) / 1000));
      el.textContent = left ? fmt(left) : "Ready to read";
      el.setAttribute("aria-label", left ? "Verdict unsealed in " + Math.floor(left / 3600) + " hours " + (Math.floor(left / 60) % 60) + " minutes" : "Verdict ready");
    });
  }
  tick();
  setInterval(tick, 1000);

  /* ---- Watch / notify toggles ---- */
  var watched = store.get("watched", {});
  document.querySelectorAll("[data-watch]").forEach(function (btn) {
    var id = btn.getAttribute("data-watch");
    var text = btn.querySelector(".watch__text");
    function render() {
      var on = !!watched[id];
      btn.setAttribute("aria-pressed", String(on));
      text.textContent = on ? "Watching. We'll ping you" : "Tell me the verdict";
    }
    btn.addEventListener("click", function () { watched[id] = !watched[id]; store.set("watched", watched); render(); });
    render();
  });

  /* ---- Hero jury vote ---- */
  var status = document.getElementById("vote-status");
  var voteBtns = document.querySelectorAll(".vote__btn");
  var lines = {
    guilty: "Vote recorded: guilty. You are juror 10 of 12. The tally stays sealed until the clock runs out, so you will have to come back to find out if the others agree.",
    innocent: "Vote recorded: not guilty. You are juror 10 of 12. The tally stays sealed until the clock runs out, so you will have to come back to find out if bakwan counts."
  };
  function setVote(v, announce) {
    voteBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-vote") === v)); });
    if (announce !== false) status.textContent = lines[v];
    else status.textContent = "You voted " + (v === "guilty" ? "guilty" : "not guilty") + ". You can change it until the seal breaks.";
  }
  voteBtns.forEach(function (b) {
    b.addEventListener("click", function () { var v = b.getAttribute("data-vote"); store.set("vote-0417", v); setVote(v); });
  });
  var prior = store.get("vote-0417", null);
  if (prior) setVote(prior, false);

  /* ---- Docket: unseal + filters ---- */
  document.querySelectorAll(".unseal").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".case");
      var verdict = card.querySelector(".case__verdict");
      verdict.hidden = false;
      btn.remove();
      stampIn(verdict.querySelector(".stamp"));
      verdict.setAttribute("tabindex", "-1");
      verdict.setAttribute("role", "status");
      verdict.focus({ preventScroll: true });
    });
  });

  var filters = document.querySelectorAll(".filter");
  var cases = document.querySelectorAll(".case");
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      var want = f.getAttribute("data-filter");
      filters.forEach(function (x) { x.setAttribute("aria-pressed", String(x === f)); });
      cases.forEach(function (c) {
        c.hidden = !(want === "all" || c.getAttribute("data-state") === want || c.classList.contains("case--empty"));
      });
    });
  });

  /* ---- Book of Sentences ---- */
  var book = [
    ["41", "Treat the plaintiff to five gorengan. Watch them eat all five. Count out loud.", "food offences"],
    ["12", "Open every group-chat message for one week with \u201cWith respect, Your Honour.\u201d", "chat crimes"],
    ["7", "Change your profile picture to a photo the plaintiff chooses. Duration: 48 hours. No captions.", "group photo offences"],
    ["58", "Carry the plaintiff\u2019s bag on the next trip to the warung, there and back.", "borrowing, never returning"],
    ["23", "Admit, in the family group, that you were wrong. Stickers are not an admission.", "repeat offenders"],
    ["66", "Send the plaintiff one full chorus of a dangdut song, as a voice note, with feeling.", "chat crimes"],
    ["30", "Order, pay and queue for the next group meal. Nobody helps you. Nobody says thank you.", "money owed"],
    ["19", "Write the plaintiff a formal apology by hand. Minimum fifty words. Signed and photographed.", "something else entirely"],
    ["74", "Return the item, plus one identical item, plus interest in the form of a snack.", "borrowing, never returning"]
  ];
  var idx = 0;
  var no = document.getElementById("statute-no");
  var text = document.getElementById("statute-text");
  var src = document.getElementById("statute-src");
  document.getElementById("draw").addEventListener("click", function () {
    var next;
    do { next = Math.floor(Math.random() * book.length); } while (next === idx);
    idx = next;
    function swap() {
      no.textContent = "\u00a7 " + book[idx][0];
      text.textContent = book[idx][1];
      src.textContent = "Commonly handed down for: " + book[idx][2];
      text.classList.remove("is-out");
    }
    if (reduced) { swap(); return; }
    text.classList.add("is-out");
    setTimeout(swap, 180);
  });

  /* ---- File a case: live preview + validation ---- */
  var form = document.getElementById("file-form");
  var f = {
    plaintiff: document.getElementById("f-plaintiff"),
    defendant: document.getElementById("f-defendant"),
    category: document.getElementById("f-category"),
    charge: document.getElementById("f-charge")
  };
  var p = {
    plaintiff: document.getElementById("p-plaintiff"),
    defendant: document.getElementById("p-defendant"),
    cat: document.getElementById("p-cat"),
    charge: document.getElementById("p-charge"),
    no: document.getElementById("p-no"),
    stamp: document.getElementById("p-stamp")
  };
  var countN = document.getElementById("f-count-n");
  var done = document.getElementById("file-done");
  document.getElementById("p-date").textContent = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  function sync() {
    p.plaintiff.textContent = f.plaintiff.value.trim() || "Plaintiff";
    p.defendant.textContent = f.defendant.value.trim() || "Defendant";
    p.cat.textContent = f.category.value;
    p.charge.textContent = f.charge.value.trim() || "State the offence. The jury is waiting.";
    countN.textContent = f.charge.value.length;
  }
  ["input", "change"].forEach(function (ev) { form.addEventListener(ev, function (e) {
    sync();
    if (e.target.getAttribute("aria-invalid") === "true" && e.target.value.trim()) clearError(e.target);
  }); });

  function showError(input) {
    var err = document.getElementById("e-" + input.name);
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", (input.name === "charge" ? "f-count " : "") + err.id);
    err.hidden = false;
  }
  function clearError(input) {
    var err = document.getElementById("e-" + input.name);
    input.removeAttribute("aria-invalid");
    if (input.name === "charge") input.setAttribute("aria-describedby", "f-count"); else input.removeAttribute("aria-describedby");
    err.hidden = true;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = [f.plaintiff, f.defendant, f.charge].filter(function (i) { return !i.value.trim(); });
    [f.plaintiff, f.defendant, f.charge].forEach(clearError);
    if (bad.length) { bad.forEach(showError); bad[0].focus(); return; }

    var n = 436 + Math.floor(Math.random() * 40);
    var caseNo = "SR-0" + n;
    p.no.textContent = "Case no. " + caseNo;
    stampIn(p.stamp);
    done.textContent = "Filed as " + caseNo + ", " + f.plaintiff.value.trim() + " v. " + f.defendant.value.trim() +
      ". Twelve jurors are being summoned. The verdict stays sealed for 24 hours. Send the link to " +
      f.defendant.value.trim() + " if you want them to have their say. (This is a demo: nothing was sent.)";
  });

  sync();
})();
