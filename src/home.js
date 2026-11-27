export default function loadHome() {
  const content = document.querySelector("#content");

  const heading = document.createElement("h1");
  heading.textContent = "Bea's Kitchen";

  const tagline = document.createElement("p");
  tagline.textContent = "Cozy Filipino comfort food, made with love.";

  content.appendChild(heading);
  content.appendChild(tagline);
}