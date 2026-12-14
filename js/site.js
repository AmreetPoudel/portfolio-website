// eramritpoudel.com.np: progressive enhancement only.
// The page works fully without this file. No network calls, no storage, no cookies.
(function () {
  "use strict";

  // Local time in Lalitpur, so visitors know when a reply is likely.
  var clock = document.getElementById("clock");
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", hour12: false
    });
    var tick = function () { clock.textContent = fmt.format(new Date()) + " NPT"; };
    tick();
    setInterval(tick, 30000);
  }

  // Mark the section in view in the sticky index.
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }

  // Keyboard navigation, like a pager: 1-8, j/k, g, ?.
  var keys = document.getElementById("keys");
  var lastFocus = null;
  function current() {
    var y = window.scrollY + window.innerHeight * 0.3, idx = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    return idx;
  }
  function go(i) {
    if (i < 0) { window.scrollTo(0, 0); return; }
    var s = sections[Math.min(i, sections.length - 1)];
    if (s) { s.scrollIntoView(); history.replaceState(null, "", "#" + s.id); }
  }
  function toggleKeys(show) {
    if (!keys) return;
    if (show) { lastFocus = document.activeElement; keys.hidden = false; keys.querySelector(".keys-box").setAttribute("tabindex", "-1"); keys.querySelector(".keys-box").focus(); }
    else { keys.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  }
  if (keys) keys.addEventListener("click", function (e) { if (e.target === keys) toggleKeys(false); });

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var k = e.key;
    if (keys && !keys.hidden) { if (k === "Escape" || k === "?") { e.preventDefault(); toggleKeys(false); } return; }
    if (k >= "1" && k <= "8") { e.preventDefault(); go(parseInt(k, 10) - 1); }
    else if (k === "j") { e.preventDefault(); go(current() + 1); }
    else if (k === "k") { e.preventDefault(); go(current() - 1); }
    else if (k === "g") { e.preventDefault(); go(-1); }
    else if (k === "?") { e.preventDefault(); toggleKeys(true); }
  });
})();
