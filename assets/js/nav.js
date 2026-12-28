// Collapsible top menu for narrow screens (the width is set in main.scss: .nav-toggle).
// The button is a disclosure: it toggles aria-expanded, and the menu closes on
// Escape, on a click outside it, or when the screen gets wide again.
(function () {
  var button = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!button || !nav) return;

  var narrow = window.matchMedia("(max-width: 720px)");
  button.hidden = false;   // CSS (.has-nav-toggle, set in <head>) shows it only on narrow screens

  function setOpen(open) {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }
  function isOpen() { return button.getAttribute("aria-expanded") === "true"; }

  button.addEventListener("click", function () { setOpen(!isOpen()); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { setOpen(false); button.focus(); }
  });

  document.addEventListener("click", function (e) {
    if (isOpen() && !nav.contains(e.target) && !button.contains(e.target)) setOpen(false);
  });

  // Close when keyboard focus leaves the menu (e.g. Tab past the last link).
  nav.addEventListener("focusout", function (e) {
    if (narrow.matches && isOpen() && e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== button) setOpen(false);
  });

  narrow.addEventListener("change", function () { if (!narrow.matches) setOpen(false); });
})();
