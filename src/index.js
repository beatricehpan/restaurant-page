import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";

const content = document.querySelector("#content");

function switchTab(loadPage) {
  content.textContent = "";
  loadPage();
}

document.querySelector("#home-btn").addEventListener("click", () => switchTab(loadHome));
document.querySelector("#menu-btn").addEventListener("click", () => switchTab(loadMenu));
document.querySelector("#about-btn").addEventListener("click", () => switchTab(loadAbout));

loadHome();