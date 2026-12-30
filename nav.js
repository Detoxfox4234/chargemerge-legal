/* Mobiles Menü (Hamburger) für alle Seiten.
   Ohne JavaScript bleiben die Navigationslinks einfach sichtbar. */
(() => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("hauptmenue");
  if (!toggle || !menu) return;

  document.documentElement.classList.add("has-nav-toggle");
  toggle.hidden = false;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
})();

/* Direkt verlinkte Hilfefrage (z. B. hilfe.html#rechnung-nicht-erkannt) gleich aufklappen. */
(() => {
  const openLinkedQuestion = () => {
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target || target.tagName !== "DETAILS") return;
    target.open = true;
    target.scrollIntoView({ behavior: "instant" });
  };
  window.addEventListener("hashchange", openLinkedQuestion);
  openLinkedQuestion();
})();
