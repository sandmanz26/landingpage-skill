(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("sr:" + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("sr:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* Toast */
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 3200);
  }

  /* Countdowns: deadlines persist per visitor so a return visit shows the same clock */
  var verdicts = {
    "0398": "GUILTY. Sentence: orders their own plate next time and shares half.",
    "0402": "GUILTY. Sentence: must reply within 10 minutes for a week.",
    "0405": "GUILTY. Sentence: pays it back in cash, in coins.",
    "0407": "GUILTY. Sentence: buys a family-size bottle and labels it with your name.",
    "0412": "GUILTY. Sentence: buys the next ten fritters.",
    "0416": "GUILTY. Sentence: owes Rara a whole martabak, delivered."
  };
  var deadlines = store.get("deadlines") || {};
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-countdown]"));
  nodes.forEach(function (n) {
    var id = n.getAttribute("data-countdown");
    if (!deadlines[id] || deadlines[id] < Date.now() - 864e5) {
      deadlines[id] = Date.now() + parseFloat(n.getAttribute("data-hours")) * 36e5;
    }
  });
  store.set("deadlines", deadlines);

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var now = Date.now();
    nodes.forEach(function (n) {
      if (n.dataset.done) return;
      var id = n.getAttribute("data-countdown");
      var left = Math.max(0, deadlines[id] - now);
      if (left === 0) {
        n.dataset.done = "1";
        var line = n.parentNode;
        line.classList.add("is-closed");
        line.innerHTML = "Verdict: <b>" + (verdicts[id] || "Read in court.") + "</b>";
        var follow = line.parentNode.querySelector(".follow");
        if (follow) follow.hidden = true;
        return;
      }
      var s = Math.floor(left / 1000);
      n.textContent = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s % 3600 / 60)) + ":" + pad(s % 60);
    });
  }
  tick();
  setInterval(tick, 1000);

  /* Live juror count wiggle */
  var live = document.getElementById("liveCount");
  var count = 1284;
  setInterval(function () {
    count = Math.max(900, count + Math.round((Math.random() - 0.45) * 12));
    live.textContent = count.toLocaleString("en-US");
  }, 2500);

  /* Be the jury */
  var sentences = [
    "Owes Rara a whole martabak, delivered warm.",
    "Must announce \"unattended food is NOT community food\" in the group chat.",
    "Washes everyone's plates at the next hangout.",
    "Gets the smallest slice for the next three gatherings."
  ];
  var voteBox = document.getElementById("voteBox");
  var voteResult = document.getElementById("voteResult");
  var saved = store.get("vote0416");
  function showResult(choice) {
    var base = 68;
    var guilty = choice === "guilty" ? base + 1 : base - 1;
    voteBox.hidden = true;
    voteResult.hidden = false;
    document.getElementById("leadSentence").textContent = sentences[Math.floor(Math.random() * sentences.length)];
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.getElementById("guiltyBar").style.width = guilty + "%";
        document.getElementById("guiltyPct").textContent = "Guilty " + guilty + "%";
        document.getElementById("freePct").textContent = "Not guilty " + (100 - guilty) + "%";
      });
    });
  }
  if (saved) showResult(saved);
  Array.prototype.forEach.call(document.querySelectorAll("[data-vote]"), function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-vote");
      store.set("vote0416", v);
      showResult(v);
      toast(v === "guilty" ? "Vote recorded: guilty. Bayu is sweating." : "Vote recorded: not guilty. Bayu thanks you.");
    });
  });
  document.getElementById("remindBtn").addEventListener("click", function (e) {
    e.currentTarget.textContent = "We'll ping you at the verdict";
    e.currentTarget.disabled = true;
    toast("Reminder set for case #0416.");
  });

  /* Follow buttons */
  var followed = store.get("followed") || {};
  Array.prototype.forEach.call(document.querySelectorAll(".follow"), function (b) {
    var id = b.parentNode.querySelector("[data-countdown]").getAttribute("data-countdown");
    function paint() {
      var on = !!followed[id];
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "Following \u2713" : "Follow case";
    }
    paint();
    b.addEventListener("click", function () {
      followed[id] = !followed[id];
      store.set("followed", followed);
      paint();
      if (followed[id]) toast("Following case #" + id + ". We'll tell you the verdict.");
    });
  });

  /* Sentence generator */
  var pool = [
    "Must say \"I am a fritter thief\" before every message for 24 hours.",
    "Buys the next round of iced tea for the whole table.",
    "Profile picture becomes the stolen snack for three days.",
    "Has to sing one full chorus at the next karaoke, song chosen by the victim.",
    "Holds the umbrella for the plaintiff on the next rainy day.",
    "Carries everyone's bags at the next mall trip.",
    "Must text \"you were right\" to the plaintiff every morning for a week.",
    "Pays for the parking. All of it. For a month.",
    "Wears a paper crown of shame in the next group photo.",
    "Has to ask the warung owner for extra sambal for everyone, politely.",
    "Writes a 50-word formal apology, read aloud in the group voice note."
  ];
  var out = document.getElementById("sentenceOut");
  var last = -1;
  document.getElementById("sentenceBtn").addEventListener("click", function () {
    var i;
    do { i = Math.floor(Math.random() * pool.length); } while (i === last);
    last = i;
    out.classList.remove("is-new");
    void out.offsetWidth;
    out.textContent = pool[i];
    out.classList.add("is-new");
  });

  /* File a case */
  var form = document.getElementById("fileForm");
  var msg = document.getElementById("fileMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = form.crime.value.trim();
    if (v.length < 8) {
      msg.textContent = "The court needs a little more detail than that.";
      form.crime.focus();
      return;
    }
    var no = String(417 + Math.floor(Math.random() * 80)).padStart(4, "0");
    msg.textContent = "Case #" + no + " filed. The jury is being seated. Verdict in 24 hours.";
    form.reset();
  });

  /* Reveal on scroll */
  var rev = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    rev.forEach(function (el) { io.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
