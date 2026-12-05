/* Demo SKU catalog for car-kit: specific cars + default fallback */
window.RIPPO_SKUS = {
  "Ford|Focus|III 2011–2018": [
    {
      id: "front",
      sku: "R-FF3-F",
      title: "Передние проставки",
      axis: "front",
      photo: "assets/rippo-prostavka-photo.png?v=5",
      photos: [
        "assets/rippo-prostavka-photo.png?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-close.jpg?v=5"
      ],
      description: "Передние проставки для Ford Focus III. Компенсируют просадку пружин и поднимают переднюю ось.",
      fastener: "Болты М10×1.25 удлинённые — 2 шт, шайбы — 2 шт, стопорные гайки — 2 шт.",
      heights: [
        { mm: 20, price: 2090 },
        { mm: 30, price: 2600 },
        { mm: 40, price: 3080 }
      ]
    },
    {
      id: "rear",
      sku: "R-FF3-R",
      title: "Задние проставки",
      axis: "rear",
      photo: "assets/rippo-prostavka-3d-close.jpg?v=5",
      photos: [
        "assets/rippo-prostavka-3d-close.jpg?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-kit.jpg?v=5"
      ],
      description: "Задние проставки для Ford Focus III. Подбор высоты независимо от переда.",
      fastener: "Болты М10×1.25 удлинённые — 2 шт, шайбы — 2 шт, стопорные гайки — 2 шт.",
      heights: [
        { mm: 20, price: 1990 },
        { mm: 30, price: 2400 },
        { mm: 40, price: 2880 }
      ]
    },
    {
      id: "extender",
      sku: "R-FF3-E",
      title: "Удлинитель заднего амортизатора",
      axis: "extender",
      photo: "assets/rippo-prostavka-3d-kit.jpg?v=5",
      photos: [
        "assets/rippo-prostavka-3d-kit.jpg?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-hero-strut-pulled.jpg?v=5"
      ],
      description: "Удлинитель заднего амортизатора для Focus III при подъёме задней оси — сохраняет ход подвески.",
      fastener: "Втулки и крепёж амортизатора в комплекте — 1 набор на сторону (в упаковке на ось).",
      heights: [
        { mm: 20, price: 1490 },
        { mm: 30, price: 1690 },
        { mm: 40, price: 1890 }
      ]
    }
  ]
};

window.RIPPO_SKU_DEFAULT = function (mark, model) {
  var car = [mark, model].filter(Boolean).join(" ");
  return [
    {
      id: "front",
      sku: "R-GEN-F",
      title: "Передние проставки",
      axis: "front",
      photo: "assets/rippo-prostavka-photo.png?v=5",
      photos: [
        "assets/rippo-prostavka-photo.png?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-close.jpg?v=5"
      ],
      description: "Передние проставки для " + car + ". Полиуретан СКУ-ПФЛ-100, крепёж в комплекте.",
      fastener: "Болты удлинённые, шайбы и стопорные гайки под вашу модель — в комплекте на ось.",
      heights: [
        { mm: 20, price: 2090 },
        { mm: 30, price: 2600 },
        { mm: 40, price: 3080 }
      ]
    },
    {
      id: "rear",
      sku: "R-GEN-R",
      title: "Задние проставки",
      axis: "rear",
      photo: "assets/rippo-prostavka-3d-close.jpg?v=5",
      photos: [
        "assets/rippo-prostavka-3d-close.jpg?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-kit.jpg?v=5"
      ],
      description: "Задние проставки для " + car + ". Высоту выбирайте независимо от переда.",
      fastener: "Болты удлинённые, шайбы и стопорные гайки под вашу модель — в комплекте на ось.",
      heights: [
        { mm: 20, price: 1990 },
        { mm: 30, price: 2400 },
        { mm: 40, price: 2880 }
      ]
    }
  ];
};

window.RIPPO_CLEARANCE = {
  "Ford|Focus|III 2011–2018": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Toyota|Camry": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Audi|80": "https://rippo.ru/zavodskie-parametry-klirensa"
};
