const $ = (q) => document.querySelector(q);
const slides = [
  ["fashion", "Стиль\nгорода", "Смотреть магазины", "Мода"],
  ["food", "Время\nдля десерта", "Выбрать кафе", "Еда"],
  ["film", "Вечер\nв кино", "Выбрать досуг", "Досуг"],
];
let current = 0,
  group = "Все",
  limit = 8;
const search = $("input");
const day = new Date().getDay();
$("#hours").textContent =
  "◷  " +
  (day === 0 ? "11:00–21:00" : day === 6 ? "10:00–23:00" : "10:00–22:00");
function element(tag, text = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function photo(file) {
  const image = document.createElement("img");
  image.alt = "";
  image.src = file;
  return image;
}

function show(i) {
  current = (i + slides.length) % slides.length;
  const [image, title, label, category] = slides[current];
  const copy = element("div");
  const link = element("a", label + "　↗");
  link.href = "#stores";
  link.dataset.group = category;
  copy.append(element("b", "MEGA MILKY WAY"), element("h1", title), link);
  $("#copy").replaceChildren(photo(image + ".webp"), copy);
  $("#count").textContent = "0" + (current + 1) + "　/　03";
}
show(0);
document
  .querySelectorAll(".controls button")
  .forEach(
    (button, i) => (button.onclick = () => show(current + (i ? 1 : -1))),
  );
const categories = ["Все", ...new Set(places.map((p) => p[1]))];
function render() {
  const filters = categories.map(category => {
    const button = element("button", category);
    button.dataset.group = category;
    button.setAttribute("aria-pressed", String(category === group));
    return button;
  });
  $("#filters").replaceChildren(...filters);
  const matches = places.filter(
    ([name, type]) =>
      (group === "Все" || group === type) &&
      name.toLowerCase().includes(search.value.toLowerCase().trim()),
  );
  $("#grid").replaceChildren();
  matches.slice(0, limit).forEach(([name, type, img, description]) => {
    const card = document.createElement("button");
    const thumbnail = photo(img + ".jpg");
    thumbnail.loading = "lazy";
    card.append(thumbnail, element("strong", name + " ↗"), type);
    card.onclick = () => {
      $("article").replaceChildren(
        photo(img + ".jpg"),
        element("h2", name),
        type,
        element("p", description)
      );
      $("dialog").showModal();
    };
    $("#grid").append(card);
  });
  if (!matches.length)
    $("#grid").textContent = "Ничего не найдено. Попробуйте другое название.";
  $("#more").hidden = matches.length <= limit;
}
$("dialog button").onclick = () => $("dialog").close();
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-group]");
  if (!target) return;
  group = target.dataset.group;
  search.value = "";
  limit = 8;
  render();
  if (target.matches("button"))
    $("#filters [aria-pressed=true]").focus({ preventScroll: true });
});
$("#find").onclick = () => {
  group = "Все";
  search.value = "";
  render();
  location.hash = "stores";
  search.focus({ preventScroll: true });
};
search.oninput = () => {
  limit = 8;
  render();
};
$("#more").onclick = () => {
  limit += 8;
  render();
};
render();
