// Scroll-spy: marks the link for the section you're reading.
//
// It sets aria-current="true" on one link at a time. custom.scss makes that
// link accent-colored and semibold, and screen readers announce it as current.
// Adding a section link in index.qmd is enough; nothing here needs to change.

(function () {
  const links = Array.from(document.querySelectorAll(".section-nav a"));
  const sections = links.map((link) =>
    document.getElementById(link.hash.slice(1))
  );

  // Set when a link is clicked, so that link stays marked even if the page is
  // too short to bring its section all the way to the top.
  let clicked = null;

  function currentIndex() {
    if (clicked !== null) return clicked;

    // At the very bottom the last section is current, however short it is.
    const page = document.documentElement;
    const atBottom =
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= page.scrollHeight - 2;
    if (atBottom) return sections.length - 1;

    // Otherwise it's the last section that starts above a line 40% of the way
    // down the window.
    const line = window.innerHeight * 0.4;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) index = i;
    });
    return index;
  }

  function update() {
    const current = currentIndex();
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  links.forEach((link, i) => {
    link.addEventListener("click", () => {
      clicked = i;
      update();
    });
  });

  // As soon as the visitor scrolls for themselves, forget the clicked link.
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach((type) => {
    window.addEventListener(type, () => (clicked = null), { passive: true });
  });

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
