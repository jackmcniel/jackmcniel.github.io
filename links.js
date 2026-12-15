// Small helper for links.

// Email: index.qmd stores the two halves of the address separately, so spam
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
