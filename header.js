// Automatically detects '/repo-name' on github.io, or '' on localhost
const pathParts = window.location.pathname.split("/").filter(Boolean);

const repoBase = window.location.hostname.endsWith("github.io")
    ? `/${window.location.pathname.split("/").filter(Boolean)[0] || ""}`
    : "/cnf-website-project-main";

function buildHeader() {
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="header">
      <img src="${repoBase}/images/logo.png" alt="CNF Logo">
      <h3>
        <span class="color1">Communities </span>
        <span class="color2">Network </span>
        <span class="color3">Foundation</span>
      </h3>

      <div class="menu">
            <input type="checkbox" id="checkbox1" class="checkbox1">

            <label for="checkbox1">
                <div class="button button1">
                    <span class="bar bar1"></span>
                    <span class="bar bar2"></span>
                    <span class="bar bar3"></span>
                    <!-- Hidden width controller that expands the button layout when open -->
                    <span class="size-lock-track">Questionnaire</span>
                </div>
            </label>

        <ul class="menu-list">
          <li><a href="${repoBase}/index.html">Home</a></li>
          <li><a href="${repoBase}/Donation.html">Donations</a></li>
          <li><a href="${repoBase}/FAQ.html">FAQ</a></li>
          <li><a href="${repoBase}/Newsletter page for CNF Website/mainpage.html">Newsletter</a></li>
          <li><a href="${repoBase}/about.html">About Us</a></li>
          <li><a href="${repoBase}/topic.html">Topics</a></li>
          <li><a href="${repoBase}/events.html">Events</a></li>
          <li><a href="${repoBase}/ai.html">AI</a></li>
          <li><a href="${repoBase}/contact.html">Contact</a></li>
          <li><a href="${repoBase}/questionnaire.html">Questionnaire</a></li>
        </ul>
      </div>
    </div>
    <hr>
  `);

  const menu = document.querySelector(".menu");
  const menuList = document.querySelector(".menu-list");
  const menuToggle = document.querySelector(".menu .button");

  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    menuList.classList.toggle("active");
  });
}

if (document.body) {
  buildHeader();
} else {
  document.addEventListener("DOMContentLoaded", buildHeader);
}
