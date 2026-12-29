const $ = (q) => document.querySelector(q);
const slides = [
  ["fashion", "Стиль<br>города", "Смотреть магазины", "Мода"],
  ["food", "Время<br>для десерта", "Выбрать кафе", "Еда"],
  ["film", "Вечер<br>в кино", "Выбрать досуг", "Досуг"],
];
let current = 0,
  group = "Все",
  limit = 8;
const search = $("input");
const day = new Date().getDay();
$("#hours").textContent =
  "◷  " +
  (day === 0 ? "11:00–21:00" : day === 6 ? "10:00–23:00" : "10:00–22:00");
function show(i) {
  current = (i + slides.length) % slides.length;
  const [image, title, label, category] = slides[current];
  $("#copy").innerHTML =
    '<img src="' +
    image +
    '.webp" alt=""><div><b>MEGA MILKY WAY</b><h1>' +
    title +
    '</h1><a href="#stores" data-group="' +
    category +
    '">' +
    label +
    "　↗</a></div>";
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
  $("#filters").innerHTML = categories
    .map(
      (c) =>
        '<button data-group="' +
        c +
        '" aria-pressed="' +
        (group === c) +
        '">' +
        c +
        "</button>",
    )
    .join("");
  const matches = places.filter(
    ([name, type]) =>
      (group === "Все" || group === type) &&
      name.toLowerCase().includes(search.value.toLowerCase().trim()),
  );
  $("#grid").replaceChildren();
  matches.slice(0, limit).forEach(([name, type, img, description]) => {
    const card = document.createElement("button");
    const photo = '<img loading="lazy" src="' + img + '.jpg" alt="">';
    card.innerHTML = photo + "<strong>" + name + " ↗</strong>" + type;
    card.onclick = () => {
      $("article").innerHTML =
        photo + "<h2>" + name + "</h2>" + type + "<p>" + description + "</p>";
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
