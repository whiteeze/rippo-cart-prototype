/* Homepage quick car picker */
(function () {
  var brands = window.RIPPO_BRANDS || [];
  var modelsByMark = window.RIPPO_MODELS || {};
  var generations = window.RIPPO_GENERATIONS || {};
  var mark = document.getElementById("home-mark");
  var model = document.getElementById("home-model");
  var generation = document.getElementById("home-generation");
  var modification = document.getElementById("home-modification");
  var popular = document.getElementById("home-popular-brands");

  if (!mark || !model || !generation || !modification) return;

  var POPULAR = [
    "Toyota", "Kia", "Hyundai", "Volkswagen", "BMW", "Mercedes-Benz",
    "Renault", "Nissan", "Skoda", "ВАЗ", "Haval", "Chery"
  ].filter(function (name) { return brands.indexOf(name) !== -1; });

  function resetSelect(el, placeholder, enabled) {
    el.innerHTML = '<option value="">' + placeholder + "</option>";
    el.disabled = !enabled;
    el.value = "";
  }

  function fillOptions(el, items) {
    (items || []).forEach(function (item) {
      var o = document.createElement("option");
      o.value = item;
      o.textContent = item;
      el.appendChild(o);
    });
  }

  brands.forEach(function (b) {
    var opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    mark.appendChild(opt);
  });

  mark.addEventListener("change", function () {
    resetSelect(model, "Модель", !!mark.value);
    resetSelect(generation, "Поколение", false);
    resetSelect(modification, "Модификация", false);
    if (!mark.value) return;
    var list = modelsByMark[mark.value] || [];
    if (!list.length) list = ["Другая модель"];
    fillOptions(model, list);
  });

  model.addEventListener("change", function () {
    resetSelect(generation, "Поколение", !!model.value);
    resetSelect(modification, "Модификация", false);
    if (!model.value) return;
    var key = mark.value + "|" + model.value;
    var gens = generations[key] || [];
    if (!gens.length) gens = ["Все поколения", "Актуальное поколение"];
    fillOptions(generation, gens);
  });

  generation.addEventListener("change", function () {
    resetSelect(modification, "Модификация", !!generation.value);
    if (!generation.value) return;
    fillOptions(modification, ["Седан", "Хэтчбек", "Универсал", "Кроссовер", "Внедорожник", "Другая"]);
  });

  if (popular) {
    POPULAR.forEach(function (name) {
      var a = document.createElement("a");
      a.className = "rp-quickpick__chip";
      a.href = "brand.html?mark=" + encodeURIComponent(name);
      a.textContent = name;
      popular.appendChild(a);
    });
  }
})();
