// header
class Header extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <header>
                <a href="/main.html"><img class="banner" src="/images/sprites/banner-cloudy.png" alt="site banner"></a>
            </header>
        `;
    }
}

customElements.define('header-component', Header);
const version = "v5.1";

// footer
class Footer extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <footer>
                <span>LG Productions • ${version}</span><span><a href="/sitemap.html">site map</a></span><span><a href="https://neocities.org/site/lgplayer13" target="_blank">neocities</a></span><span><a href="https://discord.gg/v7NaVBTwnD" target="_blank">discord</a></span>
            </footer>
        `;
    }
}

customElements.define('footer-component', Footer);

if (document.title.includes("Home")) {
    document.querySelector("footer span").innerHTML = "&copy; LG Productions 2026 • " + version;
}

// auto-link art
const art = document.querySelectorAll(".art a");

if (art) {
    for (let i = 0; i < art.length; i++) {
        art[i].href = art[i].children[0].src;
    }
}

// background shapes
let imgs = document.getElementsByClassName('bgimg');

for (let v = 0; v < imgs.length; v++) {
    let thisImg = imgs[v];
    randomTop = getRandomNumber(5, 87);
    randomLeft = getRandomNumber(4, 93);
    
    thisImg.style.top = randomTop + "%";
    thisImg.style.left = randomLeft + "%";
}

function getRandomNumber(min, max) {
    return Math.random() * (max - min) + min;
}