// 1. Capture the script's location immediately while it loads
const scriptUrl = new URL(document.currentScript.src);

// 2. Get the root directory (adjust '../' if your JS file is inside a /js/ folder)
const rootPath = new URL('../', scriptUrl).href; 

document.addEventListener("DOMContentLoaded", () => {
      document.body.insertAdjacentHTML('afterbegin', `
        <div class="header">
            <img src="${rootPath}images/logo.png">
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
                        <span class="size-lock-track">Mailing-list</span>
                    </div>
                </label>

                <ul class="menu-list">
                <li><a href="${rootPath}index.html">Home</a></li>
                <li><a href="${rootPath}finance.html">Finance</a></li>
                <li><a href="${rootPath}survey.html">Survey</a></li>
                <li><a href="${rootPath}template.html">Templates</a></li>
                <li><a href="${rootPath}Mailing list for CNF Website/form.html">Mailing-list</a></li>
                <li><a href="${rootPath}about.html">About Us</a></li>
                <li><a href="${rootPath}topic.html">Topics</a></li>
                <li><a href="${rootPath}events.html">Events</a></li>
                </ul>
            </div>
        </div>
        <hr>
    `);

        const menu = document.querySelector(".menu");
        const menuList = document.querySelector(".menu-list");
        const menuToggle = document.querySelector(".menu .button");

        menuToggle.addEventListener("click", function () {
            menu.classList.toggle("active");
            menuList.classList.toggle("active");
        });
});
