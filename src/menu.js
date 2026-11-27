export default function loadMenu() {
  const content = document.querySelector("#content");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";

  const items = ["Chicken Adobo", "Sinigang na Baboy", "Pancit Canton", "Halo-Halo"];
  const list = document.createElement("ul");
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  content.appendChild(heading);
  content.appendChild(list);
}