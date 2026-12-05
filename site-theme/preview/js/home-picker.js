/* Homepage quick car picker — generation options as year ranges (like rippo.ru) */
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
    var text = String(raw || "");
    var m = text.match(/(\d{4})\s*[–\-—]\s*(\d{4}|\d{2})/);
    if (m) {
      var end = m[2].length === 2 ? ("20" + m[2]) : m[2];
      return m[1] + "–" + end;
    }
    m = text.match(/(19|20)\d{2}/);
    return m ? m[0] : "";
  }

  function toYearOptions(rawList) {
    var out = [];
    var seen = {};
    (rawList || []).forEach(function (raw) {
      var label = yearLabel(raw);
      if (!label || seen[label]) return;
      seen[label] = true;
      out.push({ value: raw, label: label });
    });
    if (!out.length) {
      ["2005–2010", "2010–2015", "2015–2020", "2020–2025"].forEach(function (y) {
        out.push({ value: y, label: y });
      });
    }
    return out;
  }

  function resetSelect(el, placeholder, enabled) {
    el.innerHTML = '<option value="">' + placeholder + "</option>";
    el.disabled = !enabled;
    el.value = "";
  }

  function fillPlain(el, items) {
    (items || []).forEach(function (item) {
      var o = document.createElement("option");
      o.value = item;
      o.textContent = item;
      el.appendChild(o);
    });
  }

  function fillYears(el, rawList) {
    toYearOptions(rawList).forEach(function (item) {
      var o = document.createElement("option");
      o.value = item.value;
      o.textContent = item.label;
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
    fillPlain(model, list);
  });

  model.addEventListener("change", function () {
    resetSelect(generation, "Поколение", !!model.value);
    resetSelect(modification, "Модификация", false);
    if (!model.value) return;
    var key = mark.value + "|" + model.value;
    fillYears(generation, generations[key] || []);
  });

  generation.addEventListener("change", function () {
    resetSelect(modification, "Модификация", !!generation.value);
    if (!generation.value) return;
    fillPlain(modification, ["Седан", "Хэтчбек", "Универсал", "Кроссовер", "Внедорожник", "Другая"]);
  });
})();
