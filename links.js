// Two small helpers for links.

// Email: _sidebar.qmd stores the two halves of the address separately, so spam
// bots reading the page never see it whole. This turns the text into a link
// that puts the halves together only when clicked. Without JavaScript it
// stays plain, readable text.
document.querySelectorAll("a[data-user][data-domain]").forEach((link) => {
  link.setAttribute("href", "#email"); // makes it reachable by keyboard
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const address = [link.dataset.user, link.dataset.domain].join("@");
    window.location.href = "mailto:" + address;
  });
});

// Outside links: tell screen readers that the link opens a new tab. The text
// is hidden from view. LinkedIn keeps its own label, which is read instead.
document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  const note = document.createElement("span");
  note.className = "visually-hidden";
  note.textContent = " (opens in new tab)";
  link.append(note);
});
