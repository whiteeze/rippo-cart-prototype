/* Demo SKU catalog for car-kit: specific cars + default fallback */
window.RIPPO_SKUS = {
  "Ford|Focus|III 2011–2018": [
    {
      id: "front",
      sku: "R-FF3-F",
      title: "Передние проставки",
      axis: "front",
      sale: true,
      photo: "assets/rippo-prostavka-photo.png?v=5",
      photos: [
        "assets/rippo-prostavka-photo.png?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-close.jpg?v=6"
      ],
      description: "Передние проставки для Ford Focus III. Компенсируют просадку пружин и поднимают переднюю ось.",
      fastener: "Болты М10×1.25 удлинённые — 2 шт, шайбы — 2 шт, стопорные гайки — 2 шт.",
      heights: [
        { mm: 20, price: 1730, oldPrice: 2340 },
        { mm: 30, price: 2080, oldPrice: 2450 },
        { mm: 40, price: 2450, oldPrice: 2860 }
      ]
    },
    {
      id: "rear",
      sku: "R-FF3-R",
      title: "Задние проставки",
      axis: "rear",
      sale: true,
      photo: "assets/rippo-prostavka-3d-close.jpg?v=6",
      photos: [
        "assets/rippo-prostavka-3d-close.jpg?v=6",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-kit.jpg?v=5"
      ],
      description: "Задние проставки для Ford Focus III. Подбор высоты независимо от переда.",
      fastener: "Болты М10×1.25 удлинённые — 2 шт, шайбы — 2 шт, стопорные гайки — 2 шт.",
      heights: [
        { mm: 20, price: 1780, oldPrice: 2210 },
        { mm: 30, price: 2210, oldPrice: 2650 },
        { mm: 40, price: 2550, oldPrice: 2980 }
      ]
    },
    {
      id: "extender",
      sku: "R-FF3-E",
      title: "Удлинитель заднего амортизатора",
      axis: "extender",
      sale: true,
      photo: "assets/rippo-prostavka-3d-kit.jpg?v=5",
      photos: [
        "assets/rippo-prostavka-3d-kit.jpg?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-hero-strut-pulled.jpg?v=5"
      ],
      description: "Удлинитель заднего амортизатора для Focus III при подъёме задней оси — сохраняет ход подвески.",
      fastener: "Втулки и крепёж амортизатора в комплекте — 1 набор на сторону (в упаковке на ось).",
      heights: [
        { mm: 20, price: 1650, oldPrice: 1980 },
        { mm: 30, price: 2000, oldPrice: 2350 },
        { mm: 40, price: 2410, oldPrice: 2780 }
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
      sale: true,
      photo: "assets/rippo-prostavka-photo.png?v=5",
      photos: [
        "assets/rippo-prostavka-photo.png?v=5",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-close.jpg?v=6"
      ],
      description: "Передние проставки для " + car + ". Полиуретан СКУ-ПФЛ-100, крепёж в комплекте.",
      fastener: "Болты удлинённые, шайбы и стопорные гайки под вашу модель — в комплекте на ось.",
      heights: [
        { mm: 20, price: 1730, oldPrice: 2340 },
        { mm: 30, price: 2080, oldPrice: 2450 },
        { mm: 40, price: 2450, oldPrice: 2860 }
      ]
    },
    {
      id: "rear",
      sku: "R-GEN-R",
      title: "Задние проставки",
      axis: "rear",
      sale: true,
      photo: "assets/rippo-prostavka-3d-close.jpg?v=6",
      photos: [
        "assets/rippo-prostavka-3d-close.jpg?v=6",
        "assets/rippo-prostavka-3d.jpg?v=5",
        "assets/rippo-prostavka-3d-kit.jpg?v=5"
      ],
      description: "Задние проставки для " + car + ". Высоту выбирайте независимо от переда.",
      fastener: "Болты удлинённые, шайбы и стопорные гайки под вашу модель — в комплекте на ось.",
      heights: [
        { mm: 20, price: 1780, oldPrice: 2210 },
        { mm: 30, price: 2210, oldPrice: 2650 },
        { mm: 40, price: 2550, oldPrice: 2980 }
      ]
    }
  ];
};

window.RIPPO_CLEARANCE = {
  "Ford|Focus": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Ford|Focus|III 2011–2018": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Ford|Focus|II 2005–2011": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Ford|Focus|I 1998–2005": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Ford|Focus|IV 2018–2023": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Toyota|Camry": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Audi|80": "https://rippo.ru/zavodskie-parametry-klirensa",
  "ВАЗ|Vesta": "https://rippo.ru/zavodskie-parametry-klirensa",
  "ВАЗ|Granta": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Chevrolet|Cruze": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Mitsubishi|Outlander": "https://rippo.ru/zavodskie-parametry-klirensa",
  "Subaru|Forester": "https://rippo.ru/zavodskie-parametry-klirensa"
};
