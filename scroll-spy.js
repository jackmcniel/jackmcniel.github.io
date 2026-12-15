// Scroll-spy: marks the link for the section you're reading.
//
// It sets aria-current="true" on one link at a time. custom.scss makes that
// link accent-colored and semibold, and screen readers announce it as current.
// Adding a section link in index.qmd is enough; nothing here needs to change.

(function () {
  const links = Array.from(document.querySelectorAll(".section-nav a"));
  if (links.length === 0) return; // pages without section links, like cv.qmd

  const sections = links.map((link) =>
    document.getElementById(link.hash.slice(1))
  );

  // Set when a link is clicked, so that link stays marked even if the page is
  // too short to bring its section all the way to the top.
  let clicked = null;

  function currentIndex() {
    if (clicked !== null) return clicked;

    // At the very top the first section is current, even on a tall window that
    // also shows the next one.
    if (window.scrollY <= 0) return 0;

    // At the very bottom the last section is current, however short it is.
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 2) return sections.length - 1;

    // Otherwise it's the last section that starts above an invisible line, 25%
    // of the way down the window. Where the page is too short for the last
    // section to scroll up that far (phones and tablets), the line slides down
    // to 60% as you near the bottom, so later sections still get their turn.
    let line = window.innerHeight * 0.25;
    const lastTop =
      sections[sections.length - 1].getBoundingClientRect().top +
      window.scrollY;
    if (lastTop - maxScroll > line) {
      line += window.innerHeight * 0.35 * (window.scrollY / maxScroll);
    }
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
