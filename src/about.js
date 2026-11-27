export default function loadAbout() {
  const content = document.querySelector("#content");

  const heading = document.createElement("h1");
  heading.textContent = "About Us";

  const text = document.createElement("p");
  text.textContent = "Open daily, 10am to 9pm. Visit us in Manila!";

  content.appendChild(heading);
  content.appendChild(text);
}