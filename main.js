const links = document.querySelectorAll(".sidebar a");

links.forEach(link => {
  if (link.href === window.location.href) {
    link.style.background = "#2a3327";
    link.style.borderLeft = "3px solid #8cbf5c";
  }
});