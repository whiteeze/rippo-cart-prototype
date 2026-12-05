/* Homepage quick car picker */
(function () {
  var brands = window.RIPPO_BRANDS || [];
  var modelsByMark = window.RIPPO_MODELS || {};
  var generations = window.RIPPO_GENERATIONS || {};
  var mark = document.getElementById("home-mark");
  var model = document.getElementById("home-model");
  var generation = document.getElementById("home-generation");
  var modification = document.getElementById("home-modification");

  if (!mark || !model || !generation || !modification) return;

  function yearLabel(raw) {
    var m = String(raw || "").match(/(\d{4})\s*[–-]\s*(\d{4}|\d{2})/);
    if (m) {
      var end = m[2].length === 2 ? ("20" + m[2]) : m[2];
      return m[1] + "–" + end;
    }
    m = String(raw || "").match(/(\d{4})/);
    return m ? m[1] : raw;
  }

  function resetSelect(el, placeholder, enabled) {
    el.innerHTML = '<option value="">' + placeholder + "</option>";
    el.disabled = !enabled;
    el.value = "";
  }

  function fillOptions(el, items, labelFn) {
    (items || []).forEach(function (item) {
      var o = document.createElement("option");
      o.value = item;
      o.textContent = labelFn ? labelFn(item) : item;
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
    resetSelect(generation, "Годы", false);
    resetSelect(modification, "Модификация", false);
    if (!mark.value) return;
    var list = modelsByMark[mark.value] || [];
    if (!list.length) list = ["Другая модель"];
    fillOptions(model, list);
  });

  model.addEventListener("change", function () {
    resetSelect(generation, "Годы", !!model.value);
    resetSelect(modification, "Модификация", false);
    if (!model.value) return;
    var key = mark.value + "|" + model.value;
    var gens = generations[key] || [];
    if (!gens.length) gens = ["2015–2023", "2010–2015"];
    fillOptions(generation, gens, yearLabel);
  });

  generation.addEventListener("change", function () {
    resetSelect(modification, "Модификация", !!generation.value);
    if (!generation.value) return;
    fillOptions(modification, ["Седан", "Хэтчбек", "Универсал", "Кроссовер", "Внедорожник", "Другая"]);
  });
})();
