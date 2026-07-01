document.addEventListener("DOMContentLoaded", () => {
  const nav = document.createElement("nav");
  nav.className = "topnav";

 nav.innerHTML = `
  <div class="nav-left">
    <span class="brand">Spearhead 101st</span>
  </div>

  <div class="nav-links">
    <a href="index.html">Home</a>
    <a href="library/index.html">Library</a>
    <a href="events.html">Events</a>
    <a href="training.html">Training</a>
    <a href="roster.html">Roster</a>
    <a href="gallery.html">Gallery</a>

    <a class="discord-btn" href="#" id="discordLogin">
      Discord Login
    </a>
  </div>
`;

  document.body.prepend(nav);

  // Active page highlight
  const links = nav.querySelectorAll("a");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

  discordBtn.addEventListener("click", () => {
  window.location.href = "http://localhost:3000/auth/discord";
});

  discordBtn.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Discord OAuth will be enabled in backend phase.");
  });
});