/* ==========================================================================
   AUTO IMPORT KZ — Reference Constants, Tariff Tables, Catalog, News & FAQ
   ========================================================================== */

window.CUSTOMS_DATA = {
  constants: {
    MRP: 3932,
    CLEARANCE_MRP: 5,
    UTIL_BASE_MRP: 500,
    PRIMARY_REG_MRP: 1.4,
    DEFAULT_EUR_RATE: 520,
    EUR_TO_USD_FACTOR: 1.08,
    DEFAULT_RATES: {
      EUR: 520,
      USD: 480,
      KZT: 1,
      RUB: 5.2,
      JPY: 3.2,
      KRW: 0.36,
      CNY: 66
    },
    CURRENCY_ORDER: ["EUR", "USD", "KZT", "RUB", "JPY", "KRW", "CNY"]
  },

  tariffTables: {
    newCars: [
      { labelRu: "до 8 500 €", labelKk: "8 500 € дейін", maxEur: 8500, pct: 54, minEurPerCc: 2.5 },
      { labelRu: "8 501 – 16 700 €", labelKk: "8 501 – 16 700 €", maxEur: 16700, pct: 48, minEurPerCc: 3.5 },
      { labelRu: "16 701 – 42 300 €", labelKk: "16 701 – 42 300 €", maxEur: 42300, pct: 48, minEurPerCc: 5.5 },
      { labelRu: "42 301 – 84 500 €", labelKk: "42 301 – 84 500 €", maxEur: 84500, pct: 48, minEurPerCc: 7.5 },
      { labelRu: "84 501 – 169 000 €", labelKk: "84 501 – 169 000 €", maxEur: 169000, pct: 48, minEurPerCc: 15.0 },
      { labelRu: "свыше 169 000 €", labelKk: "169 000 € жоғары", maxEur: Infinity, pct: 48, minEurPerCc: 20.0 }
    ],
    used3to5: [
      { labelRu: "до 1 000", labelKk: "1 000 дейін", maxCc: 1000, rate: 1.5 },
      { labelRu: "1 001 – 1 500", labelKk: "1 001 – 1 500", maxCc: 1500, rate: 1.7 },
      { labelRu: "1 501 – 1 800", labelKk: "1 501 – 1 800", maxCc: 1800, rate: 2.5 },
      { labelRu: "1 801 – 2 300", labelKk: "1 801 – 2 300", maxCc: 2300, rate: 2.7 },
      { labelRu: "2 301 – 3 000", labelKk: "2 301 – 3 000", maxCc: 3000, rate: 3.0 },
      { labelRu: "свыше 3 000", labelKk: "3 000 жоғары", maxCc: Infinity, rate: 3.6 }
    ],
    usedOver5: [
      { labelRu: "до 1 000", labelKk: "1 000 дейін", maxCc: 1000, rate: 3.0 },
      { labelRu: "1 001 – 1 500", labelKk: "1 001 – 1 500", maxCc: 1500, rate: 3.2 },
      { labelRu: "1 501 – 1 800", labelKk: "1 501 – 1 800", maxCc: 1800, rate: 3.5 },
      { labelRu: "1 801 – 2 300", labelKk: "1 801 – 2 300", maxCc: 2300, rate: 4.8 },
      { labelRu: "2 301 – 3 000", labelKk: "2 301 – 3 000", maxCc: 3000, rate: 5.0 },
      { labelRu: "свыше 3 000", labelKk: "3 000 жоғары", maxCc: Infinity, rate: 5.7 }
    ],
    utilization: [
      {
        catRu: "Электромобили (любой мощности)",
        catKk: "Электромобильдер (кез келген қуат)",
        ageRu: "Любой возраст",
        ageKk: "Кез келген жас",
        k: 0.14
      },
      {
        catRu: "ДВС / Гибрид до 2 000 см³",
        catKk: "ІЖҚ / Гибрид 2 000 см³ дейін",
        ageRu: "До 3 лет",
        ageKk: "3 жылға дейін",
        k: 0.14
      },
      {
        catRu: "ДВС / Гибрид 2 001 – 3 000 см³",
        catKk: "ІЖҚ / Гибрид 2 001 – 3 000 см³",
        ageRu: "До 3 лет",
        ageKk: "3 жылға дейін",
        k: 0.20
      },
      {
        catRu: "ДВС / Гибрид свыше 3 000 см³",
        catKk: "ІЖҚ / Гибрид 3 000 см³ жоғары",
        ageRu: "До 3 лет",
        ageKk: "3 жылға дейін",
        k: 0.30
      },
      {
        catRu: "ДВС / Гибрид до 2 000 см³",
        catKk: "ІЖҚ / Гибрид 2 000 см³ дейін",
        ageRu: "Старше 3 лет",
        ageKk: "3 жылдан асқан",
        k: 0.25
      },
      {
        catRu: "ДВС / Гибрид 2 001 – 3 000 см³",
        catKk: "ІЖҚ / Гибрид 2 001 – 3 000 см³",
        ageRu: "Старше 3 лет",
        ageKk: "3 жылдан асқан",
        k: 0.35
      },
      {
        catRu: "ДВС / Гибрид свыше 3 000 см³",
        catKk: "ІЖҚ / Гибрид 3 000 см³ жоғары",
        ageRu: "Старше 3 лет",
        ageKk: "3 жылдан асқан",
        k: 0.50
      }
    ]
  },

  presets: [
    { labelRu: "Toyota Camry 2.5 (4 г.)", labelKk: "Toyota Camry 2.5 (4 ж.)", price: 16000, currency: "EUR", engine: "petrol", cc: 2494, age: 4 },
    { labelRu: "Hyundai Tucson 2.0 (2 г.)", labelKk: "Hyundai Tucson 2.0 (2 ж.)", price: 20000, currency: "EUR", engine: "petrol", cc: 1999, age: 2 },
    { labelRu: "Zeekr 001 EV (2 г.)", labelKk: "Zeekr 001 EV (2 ж.)", price: 35000, currency: "EUR", engine: "electric", cc: 0, age: 2 },
    { labelRu: "Li Auto L7 Hybrid (2 г.)", labelKk: "Li Auto L7 Hybrid (2 ж.)", price: 38000, currency: "EUR", engine: "hybrid", cc: 1496, hybridIceCc: 1496, age: 2 },
    { labelRu: "Lexus RX 350 (7 л.)", labelKk: "Lexus RX 350 (7 ж.)", price: 24000, currency: "EUR", engine: "petrol", cc: 3456, age: 7 }
  ],

  catalog: [
    { id: "toyota-camry-25", brand: "Toyota", model: "Camry XV70 2.5", body: "sedan", engine: "petrol", cc: 2494, power: 200, age: 4, priceEur: 16000, image: "img/cars/toyota-camry-25.jpg", photoCredit: "Wikimedia Commons · Corsadent56709 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Toyota_XV70_Camry_in_Central,_Hong_Kong_(Front).jpg" },
    { id: "toyota-camry-hybrid", brand: "Toyota", model: "Camry Hybrid 2.5", body: "sedan", engine: "hybrid", cc: 2487, hybridIceCc: 2487, power: 218, age: 3, priceEur: 19500, image: "img/cars/toyota-camry-hybrid.jpg", photoCredit: "Wikimedia Commons · Matti Blume (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Toyota_Camry_Hybrid,_Ribnitz-Damgarten_(LRM_20200504_165212).jpg" },
    { id: "toyota-rav4-20", brand: "Toyota", model: "RAV4 2.0 AWD", body: "suv", engine: "petrol", cc: 1987, power: 171, age: 4, priceEur: 18500, image: "img/cars/toyota-rav4-20.jpg", photoCredit: "Wikimedia Commons · Alexander-93 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Toyota_RAV4_Plug-in_Hybrid_GR_Sport_IMG_9891.jpg" },
    { id: "toyota-lc-prado-27", brand: "Toyota", model: "Land Cruiser Prado 2.7", body: "suv", engine: "petrol", cc: 2694, power: 163, age: 5, priceEur: 28000, image: "img/cars/toyota-lc-prado-27.jpg", photoCredit: "Wikimedia Commons · Self-Proclaimed-Car-Enthusiast (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2013-2017_Toyota_Land_Cruiser_Prado_(front).jpg" },
    { id: "toyota-lc300-35", brand: "Toyota", model: "Land Cruiser 300 3.5T", body: "suv", engine: "petrol", cc: 3445, power: 415, age: 2, priceEur: 74000, image: "img/cars/toyota-lc300-35.jpg", photoCredit: "Wikimedia Commons · Авто Плюс Новости (CC BY 3.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2021_Toyota_Land_Cruiser_300_(Russia)_front_view.jpg" },
    { id: "toyota-corolla-18h", brand: "Toyota", model: "Corolla 1.8 Hybrid", body: "sedan", engine: "hybrid", cc: 1798, hybridIceCc: 1798, power: 122, age: 4, priceEur: 12500, image: "img/cars/toyota-corolla-18h.jpg", photoCredit: "Wikimedia Commons · LuvsMG481 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2021_Toyota_Corolla_Ascent_Sport_Hybrid_front.jpg" },
    { id: "toyota-hilux-28d", brand: "Toyota", model: "Hilux 2.8D", body: "pickup", engine: "diesel", cc: 2755, power: 204, age: 4, priceEur: 27500, image: "img/cars/toyota-hilux-28d.jpg", photoCredit: "Wikimedia Commons · Ethan Llamas (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2020_Toyota_Hilux_E_(front_left_side_view).jpg" },
    { id: "toyota-alphard-25h", brand: "Toyota", model: "Alphard 2.5 Hybrid", body: "van", engine: "hybrid", cc: 2494, hybridIceCc: 2494, power: 250, age: 3, priceEur: 42000, image: "img/cars/toyota-alphard-25h.jpg", photoCredit: "Wikimedia Commons · Dinkun Chen (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:TOYOTA_ALPHARD_HYBRID_(AH30)_China_(front).jpg" },

    { id: "lexus-es250", brand: "Lexus", model: "ES 250", body: "sedan", engine: "petrol", cc: 2487, power: 200, age: 4, priceEur: 24500, image: "img/cars/lexus-es250.jpg", photoCredit: "Wikimedia Commons · 玄史生 (CC0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Lexus_ES_(XZ10)_BGV-8966_on_Xinsheng_South_Road_20200809.jpg" },
    { id: "lexus-rx350", brand: "Lexus", model: "RX 350", body: "suv", engine: "petrol", cc: 3456, power: 300, age: 6, priceEur: 26000, image: "img/cars/lexus-rx350.jpg", photoCredit: "Wikimedia Commons · Ethan Llamas (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2018_Lexus_RX_350_F_Sport_in_Sonic_Titanium,_front_left.jpg" },
    { id: "lexus-nx350h", brand: "Lexus", model: "NX 350h", body: "suv", engine: "hybrid", cc: 2487, hybridIceCc: 2487, power: 243, age: 2, priceEur: 36000, image: "img/cars/lexus-nx350h.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Lexus_NX_350h_F_SPORT_2WD_(6AA-AAZH20-AWXLB(F))_front.jpg" },
    { id: "lexus-lx600", brand: "Lexus", model: "LX 600", body: "suv", engine: "petrol", cc: 3445, power: 415, age: 2, priceEur: 96000, image: "img/cars/lexus-lx600.jpg", photoCredit: "Wikimedia Commons · Charles from Port Chester, New York (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Lexus_LX_600_(2024)_(53626699069).jpg" },

    { id: "hyundai-elantra-16", brand: "Hyundai", model: "Elantra 1.6", body: "sedan", engine: "petrol", cc: 1598, power: 128, age: 4, priceEur: 11800, image: "img/cars/hyundai-elantra-16.jpg", photoCredit: "Wikimedia Commons · User 3204 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2020_Beijing-Hyundai_Elantra_(front).jpg" },
    { id: "hyundai-sonata-20", brand: "Hyundai", model: "Sonata 2.0", body: "sedan", engine: "petrol", cc: 1999, power: 150, age: 4, priceEur: 14200, image: "img/cars/hyundai-sonata-20.jpg", photoCredit: "Wikimedia Commons · Mr.choppers (CC BY-SA 3.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2020_Hyundai_Sonata_SEL_(Quartz_White),_front_right.jpg" },
    { id: "hyundai-tucson-20", brand: "Hyundai", model: "Tucson 2.0", body: "suv", engine: "petrol", cc: 1999, power: 150, age: 3, priceEur: 19200, image: "img/cars/hyundai-tucson-20.jpg", photoCredit: "Wikimedia Commons · Charles (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2025_Hyundai_Tucson_XRT_(United_States)_front_view.jpg" },
    { id: "hyundai-santafe-22d", brand: "Hyundai", model: "Santa Fe 2.2 CRDi", body: "suv", engine: "diesel", cc: 2151, power: 202, age: 4, priceEur: 22000, image: "img/cars/hyundai-santafe-22d.jpg", photoCredit: "Wikimedia Commons · Kevauto (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2022_Hyundai_Santa_Fe_(facelift),_front_4.23.22.jpg" },
    { id: "hyundai-palisade-22d", brand: "Hyundai", model: "Palisade 2.2D", body: "suv", engine: "diesel", cc: 2199, power: 200, age: 4, priceEur: 28500, image: "img/cars/hyundai-palisade-22d.jpg", photoCredit: "Wikimedia Commons · Benespit (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Hyundai_Palisade_in_white,_front_left.jpg" },
    { id: "hyundai-staria-22d", brand: "Hyundai", model: "Staria 2.2 CRDi", body: "van", engine: "diesel", cc: 2199, power: 177, age: 3, priceEur: 26000, image: "img/cars/hyundai-staria-22d.jpg", photoCredit: "Wikimedia Commons · LuvsMG481 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2024_Hyundai_Staria_Plus_2.2_Turbo_Diesel_front.jpg" },

    { id: "kia-k5-20", brand: "Kia", model: "K5 2.0", body: "sedan", engine: "petrol", cc: 1999, power: 150, age: 4, priceEur: 14800, image: "img/cars/kia-k5-20.jpg", photoCredit: "Wikimedia Commons · Throwawayacc222 (CC0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2021_Kia_K5_white_front.jpg" },
    { id: "kia-sportage-20", brand: "Kia", model: "Sportage 2.0", body: "suv", engine: "petrol", cc: 1999, power: 150, age: 3, priceEur: 18900, image: "img/cars/kia-sportage-20.jpg", photoCredit: "Wikimedia Commons · Benespit (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2023_Kia_Sportage_(NQ5)_in_White,_front_left.jpg" },
    { id: "kia-sorento-22d", brand: "Kia", model: "Sorento 2.2 CRDi", body: "suv", engine: "diesel", cc: 2151, power: 202, age: 4, priceEur: 23500, image: "img/cars/kia-sorento-22d.jpg", photoCredit: "Wikimedia Commons · Deathpallie325 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2024_Kia_Sorento_front_view.jpg" },
    { id: "kia-carnival-22d", brand: "Kia", model: "Carnival 2.2D", body: "van", engine: "diesel", cc: 2151, power: 202, age: 4, priceEur: 25500, image: "img/cars/kia-carnival-22d.jpg", photoCredit: "Wikimedia Commons · Ki hoon (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:20201013_Kia_Carnival_Front_Side.jpg" },

    { id: "bmw-320i", brand: "BMW", model: "320i G20", body: "sedan", engine: "petrol", cc: 1998, power: 184, age: 4, priceEur: 24000, image: "img/cars/bmw-320i.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:BMW_320i_M_Sport_(G20)_front.jpg" },
    { id: "bmw-520d", brand: "BMW", model: "520d G30", body: "sedan", engine: "diesel", cc: 1995, power: 190, age: 5, priceEur: 25000, image: "img/cars/bmw-520d.jpg", photoCredit: "Wikimedia Commons · Charles from Port Chester, New York (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:BMW_5-Series_(G30)_520d_(2020)_(53327095400).jpg" },
    { id: "bmw-x5-30d", brand: "BMW", model: "X5 xDrive30d", body: "suv", engine: "diesel", cc: 2993, power: 286, age: 4, priceEur: 49000, image: "img/cars/bmw-x5-30d.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:BMW_X5_M_Competition_(G05)_front.jpg" },
    { id: "bmw-m5-f90", brand: "BMW", model: "M5 Competition F90", body: "sedan", engine: "petrol", cc: 4395, power: 625, age: 4, priceEur: 68000, image: "img/cars/bmw-m5-f90.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:BMW_M5_Competition_(F90)_front.jpg" },

    { id: "mb-e200", brand: "Mercedes-Benz", model: "E 200 W213", body: "sedan", engine: "petrol", cc: 1991, power: 197, age: 4, priceEur: 28500, image: "img/cars/mb-e200.jpg", photoCredit: "Wikimedia Commons · LuvsMG481 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2021_Mercedes-Benz_E_200_front.jpg" },
    { id: "mb-gle350d", brand: "Mercedes-Benz", model: "GLE 350 d", body: "suv", engine: "diesel", cc: 2925, power: 272, age: 4, priceEur: 52000, image: "img/cars/mb-gle350d.jpg", photoCredit: "Wikimedia Commons · Charles from Port Chester, New York (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_GLE-Klasse_(V167)_GLE_300_d_4MATIC_(2021)_(53327035420).jpg" },
    { id: "mb-g63", brand: "Mercedes-Benz", model: "AMG G 63", body: "suv", engine: "petrol", cc: 3982, power: 585, age: 2, priceEur: 175000, image: "img/cars/mb-g63.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_G_63_AMG_6%C3%976_(W463)_front.JPG" },

    { id: "audi-a6-40", brand: "Audi", model: "A6 40 TFSI", body: "sedan", engine: "petrol", cc: 1984, power: 204, age: 4, priceEur: 27500, image: "img/cars/audi-a6-40.jpg", photoCredit: "Wikimedia Commons · Aciarium (CC BY 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:DSC06243_Audi_A6,_Bundespolizei_%C3%96sterreich,_Front_Left,_2023-10.jpg" },
    { id: "audi-q7-45tdi", brand: "Audi", model: "Q7 45 TDI", body: "suv", engine: "diesel", cc: 2967, power: 231, age: 4, priceEur: 46000, image: "img/cars/audi-q7-45tdi.jpg", photoCredit: "Wikimedia Commons · Kevauto (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2020_Audi_Q7_(facelift),_front_10.15.20.jpg" },
    { id: "audi-a4-avant", brand: "Audi", model: "A4 Avant 35 TDI", body: "wagon", engine: "diesel", cc: 1968, power: 163, age: 4, priceEur: 22500, image: "img/cars/audi-a4-avant.jpg", photoCredit: "Wikimedia Commons · Alexander Migl (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Audi_A4_Avant_B9_IMG_1968.jpg" },

    { id: "porsche-cayenne", brand: "Porsche", model: "Cayenne 3.0", body: "suv", engine: "petrol", cc: 2995, power: 340, age: 4, priceEur: 58000, image: "img/cars/porsche-cayenne.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Porsche_Cayenne_GTS_(PO536)_front.jpg" },
    { id: "porsche-911", brand: "Porsche", model: "911 Carrera 3.0", body: "coupe", engine: "petrol", cc: 2981, power: 385, age: 3, priceEur: 112000, image: "img/cars/porsche-911.jpg", photoCredit: "Wikimedia Commons · Vauxford (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2020_Porsche_911_Carrera_S_Automatic_Convertible_3.0_Front.jpg" },

    { id: "tesla-model3", brand: "Tesla", model: "Model 3 Long Range", body: "sedan", engine: "electric", cc: 0, power: 351, age: 3, priceEur: 24500, image: "img/cars/tesla-model3.jpg", photoCredit: "Wikimedia Commons · Alexander-93 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Tesla_Model_3_(2023)_IMG_9488_(cropped).jpg" },
    { id: "tesla-modely", brand: "Tesla", model: "Model Y Performance", body: "suv", engine: "electric", cc: 0, power: 456, age: 2, priceEur: 33000, image: "img/cars/tesla-modely.jpg", photoCredit: "Wikimedia Commons · Dllu (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Tesla_Model_Y_Standard_front_view_dllu.jpg" },

    { id: "byd-song-plus", brand: "BYD", model: "Song Plus EV", body: "suv", engine: "electric", cc: 0, power: 204, age: 1, priceEur: 19800, image: "img/cars/byd-song-plus.jpg", photoCredit: "Wikimedia Commons · Kevauto (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2023_BYD_Song_Plus_EV,_front_8.17.23.jpg" },
    { id: "byd-han-ev", brand: "BYD", model: "Han EV AWD", body: "sedan", engine: "electric", cc: 0, power: 517, age: 2, priceEur: 27500, image: "img/cars/byd-han-ev.jpg", photoCredit: "Wikimedia Commons · bfishadow (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:BYD_Han_EV_front_quarter.jpg" },
    { id: "zeekr-001", brand: "Zeekr", model: "001 You 100 kWh", body: "hatchback", engine: "electric", cc: 0, power: 544, age: 2, priceEur: 35000, image: "img/cars/zeekr-001.jpg", photoCredit: "Wikimedia Commons · Matti Blume (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Mobileye_Zeekr_001,_IAA_Summit_2023,_Munich_(P1120233-RR).jpg" },
    { id: "zeekr-009", brand: "Zeekr", model: "009 WE", body: "van", engine: "electric", cc: 0, power: 544, age: 1, priceEur: 54000, image: "img/cars/zeekr-009.jpg", photoCredit: "Wikimedia Commons · michel (CC BY 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Zeekr_009_purple_front.jpg" },

    { id: "liauto-l7", brand: "Li Auto", model: "L7 Max (EREV)", body: "suv", engine: "hybrid", cc: 1496, hybridIceCc: 1496, power: 449, age: 2, priceEur: 38000, image: "img/cars/liauto-l7.jpg", photoCredit: "Wikimedia Commons · JustAnotherCarDesigner (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Li_Auto_L7_005.jpg" },
    { id: "liauto-l9", brand: "Li Auto", model: "L9 Ultra (EREV)", body: "suv", engine: "hybrid", cc: 1496, hybridIceCc: 1496, power: 449, age: 1, priceEur: 49500, image: "img/cars/liauto-l9.jpg", photoCredit: "Wikimedia Commons · Matti Blume (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Li_L9,_Almaty_(P1180247).jpg" },

    { id: "geely-monjaro", brand: "Geely", model: "Monjaro 2.0T AWD", body: "suv", engine: "petrol", cc: 1969, power: 238, age: 2, priceEur: 23500, image: "img/cars/geely-monjaro.jpg", photoCredit: "Wikimedia Commons · User 3204 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2021_Geely_Xingyue_L_(front).jpg" },
    { id: "chery-tiggo8", brand: "Chery", model: "Tiggo 8 Pro Max 2.0T", body: "suv", engine: "petrol", cc: 1998, power: 197, age: 2, priceEur: 18500, image: "img/cars/chery-tiggo8.jpg", photoCredit: "Wikimedia Commons · Anhuicarspotter (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Chery_Tiggo_8_Pro,_front_20221028.jpg" },
    { id: "haval-dargo", brand: "Haval", model: "Dargo 2.0T AWD", body: "suv", engine: "petrol", cc: 1998, power: 192, age: 2, priceEur: 19200, image: "img/cars/haval-dargo.jpg", photoCredit: "Wikimedia Commons · Throwawayacc222 (CC0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2025_Haval_Dargo_Premium_4WD_black_front.jpg" },

    { id: "honda-crv-15", brand: "Honda", model: "CR-V 1.5 Turbo", body: "suv", engine: "petrol", cc: 1498, power: 193, age: 4, priceEur: 19000, image: "img/cars/honda-crv-15.jpg", photoCredit: "Wikimedia Commons · Dinkun Chen (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:HONDA_CR-V_PHEV_FIFTH_GENERATION_China.jpg" },
    { id: "nissan-xtrail", brand: "Nissan", model: "X-Trail 2.5", body: "suv", engine: "petrol", cc: 2488, power: 181, age: 4, priceEur: 17500, image: "img/cars/nissan-xtrail.jpg", photoCredit: "Wikimedia Commons · Tokumeigakarinoaoshima (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Nissan_X-TRAIL_20X_(DBA-T32)_front.jpg" },
    { id: "mazda-cx5", brand: "Mazda", model: "CX-5 2.5 AWD", body: "suv", engine: "petrol", cc: 2488, power: 194, age: 4, priceEur: 18200, image: "img/cars/mazda-cx5.jpg", photoCredit: "Wikimedia Commons · ShangTW (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2022_Mazda_CX-5_2.0_front.jpg" },
    { id: "subaru-outback", brand: "Subaru", model: "Outback 2.5", body: "wagon", engine: "petrol", cc: 2498, power: 188, age: 4, priceEur: 20500, image: "img/cars/subaru-outback.jpg", photoCredit: "Wikimedia Commons · Kevauto (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2020_Subaru_Outback_AWD,_front.jpg" },
    { id: "mitsubishi-outlander", brand: "Mitsubishi", model: "Outlander 2.5", body: "suv", engine: "petrol", cc: 2488, power: 184, age: 3, priceEur: 21000, image: "img/cars/mitsubishi-outlander.jpg", photoCredit: "Wikimedia Commons · 先従隗始 (CC0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Mitsubishi_5LA-GN0W_Outlander_P_(HASEPRO_MIRABEAU_GN%E7%B3%BB_%E3%82%A2%E3%82%A6%E3%83%88%E3%83%A9%E3%83%B3%E3%83%80%E3%83%BC_PHEV)_(Ent_No.11901)_(24021012280).jpg" },
    { id: "vw-golf-14", brand: "Volkswagen", model: "Golf VIII 1.4 TSI", body: "hatchback", engine: "petrol", cc: 1395, power: 150, age: 4, priceEur: 16200, image: "img/cars/vw-golf-14.jpg", photoCredit: "Wikimedia Commons · Alexander-93 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Volkswagen_Golf_VIII_R_333_Limited_Edition_IMG_9486.jpg" },
    { id: "ford-f150", brand: "Ford", model: "F-150 3.5 EcoBoost", body: "pickup", engine: "petrol", cc: 3496, power: 400, age: 4, priceEur: 39000, image: "img/cars/ford-f150.jpg", photoCredit: "Wikimedia Commons · Deathpallie325 (CC BY 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2024_Ford_F-150_Lariat_front_view.jpg" },
    { id: "chevrolet-malibu", brand: "Chevrolet", model: "Malibu 1.5T", body: "sedan", engine: "petrol", cc: 1490, power: 160, age: 4, priceEur: 12200, image: "img/cars/chevrolet-malibu.jpg", photoCredit: "Wikimedia Commons · Kevauto (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2019_Chevrolet_Malibu_(facelift)_LT,_front_10.19.19.jpg" },
    { id: "genesis-gv80", brand: "Genesis", model: "GV80 2.5T AWD", body: "suv", engine: "petrol", cc: 2497, power: 304, age: 4, priceEur: 36500, image: "img/cars/genesis-gv80.jpg", photoCredit: "Wikimedia Commons · CChanSonichu (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:2021_Genesis_GV80_(front).jpg" },
    { id: "landrover-rr", brand: "Land Rover", model: "Range Rover 3.0D", body: "suv", engine: "diesel", cc: 2997, power: 300, age: 3, priceEur: 94000, image: "img/cars/landrover-rr.jpg", photoCredit: "Wikimedia Commons · Aos.1905 (CC BY-SA 4.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Land_Rover_Range_Rover_(L460)_(front_three-quarter_view)_at_Grand_Green_Osaka.jpg" },
    { id: "cadillac-escalade", brand: "Cadillac", model: "Escalade 6.2", body: "suv", engine: "petrol", cc: 6162, power: 420, age: 3, priceEur: 79000, image: "img/cars/cadillac-escalade.jpg", photoCredit: "Wikimedia Commons · Charles from Port Chester, New York (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Cadillac_Escalade_Sport_Platinum_(2022)_(53490052764).jpg" },
    { id: "infiniti-qx60", brand: "Infiniti", model: "QX60 3.5", body: "suv", engine: "petrol", cc: 3498, power: 295, age: 4, priceEur: 31500, image: "img/cars/infiniti-qx60.jpg", photoCredit: "Wikimedia Commons · Charles from Port Chester, New York (CC BY 2.0)", photoUrl: "https://commons.wikimedia.org/wiki/File:Infiniti_QX60_AWD_(2024)_(53627036723).jpg" }
  ],

  news: [
    {
      dateRu: "28 сентября 2026 г.",
      dateKk: "28 қыркүйек 2026 ж.",
      important: true,
      source: "Kolesa.kz",
      url: "https://kolesa.kz/content/news/ogranichenie-vvoza-avto-dlya-fizlits-v-kazahstane-ofitsialnoe-razyasnenie-vlastej",
      titleRu: "Ограничение ввоза авто для физлиц: Евро-5 и возраст до 5 лет",
      titleKk: "Жеке тұлғалар үшін авто әкелу шектеуі: Еуро-5 және 5 жылға дейін",
      summaryRu: "Оформление ЭПТС и СБКТС для физических лиц допускается для легковых автомобилей возрастом не старше 5 лет, соответствующих стандарту не ниже Евро-5 (не более одного автомобиля в год на одно лицо).",
      summaryKk: "Жеке тұлғалар үшін ЭПТС және СБКТС рәсімдеу жасы 5 жылдан аспайтын, кемінде Еуро-5 стандартына сәйкес келетін жеңіл автокөліктерге рұқсат етіледі (бір адамға жылына бір көліктен артық емес)."
    },
    {
      dateRu: "22 сентября 2026 г.",
      dateKk: "22 қыркүйек 2026 ж.",
      important: true,
      source: "Tengrinews.kz",
      url: "https://tengrinews.kz/autonews/novyie-pravila-rastamojka-utilsbor-teper-vvozit-avtomobili-610667",
      titleRu: "Утильсбор: сертификат об уплате — до выпуска авто в свободное обращение",
      titleKk: "Утильалым: төлем сертификаты көлікті еркін айналымға шығарғанға дейін талап етіледі",
      summaryRu: "Согласно Постановлению Правительства РК от 10.09.2026 № 808, подтверждение уплаты утилизационного сбора требуется предъявлять до завершения таможенного выпуска автомобиля.",
      summaryKk: "ҚР Үкіметінің 10.09.2026 ж. № 808 қаулысына сәйкес, кәдеге жарату алымының төленгенін растайтын сертификат көлікті кедендік шығару аяқталғанға дейін ұсынылуы тиіс."
    },
    {
      dateRu: "1 января 2026 г.",
      dateKk: "1 қаңтар 2026 ж.",
      important: true,
      source: "Finance.kz",
      url: "https://finance.kz/articles/vvoz-elektromobilej-kazakhstan-2026-nalogi-poshliny",
      titleRu: "Изменение льготного режима ввоза электромобилей с 2026 года",
      titleKk: "2026 жылдан бастап электромобильдерді әкелу жеңілдік режимінің өзгеруі",
      summaryRu: "По истечении квот ЕАЭС применяются стандартные условия: 15% таможенная пошлина + НДС либо ставка ВТО 0% с уплатой НДС и ограничением на перепродажу и вывоз в страны ЕАЭС.",
      summaryKk: "ЕАЭО квоталары аяқталғаннан кейін стандартты талаптар қолданылады: 15% кедендік баж + ҚҚС немесе ҚҚС төлей отырып 0% ДСҰ мөлшерлемесі (ЕАЭО елдеріне шығаруға шектеумен)."
    },
    {
      dateRu: "1 января 2026 г.",
      dateKk: "1 қаңтар 2026 ж.",
      important: false,
      source: "Tengrinews.kz",
      url: "https://tengrinews.kz/autonews/novyie-pravila-rastamojka-utilsbor-teper-vvozit-avtomobili-610667",
      titleRu: "Повышение ставки НДС в Казахстане до 16%",
      titleKk: "Қазақстанда ҚҚС мөлшерлемесінің 16%-ға дейін өсуі",
      summaryRu: "При коммерческом ввозе начисляются сбор, ввозная пошлина, НДС 16% и акциз (при объёме свыше 3 000 см³). При ввозе физлицами по единой ставке ЕАЭС налоги включены в единый платёж.",
      summaryKk: "Коммерциялық импорт кезінде алым, әкелу бажы, 16% ҚҚС және акциз (3 000 см³ жоғары болса) есептеледі. Жеке тұлғалар үшін ЕАЭО бірыңғай мөлшерлемесінде салықтар бірыңғай төлемге кіреді."
    },
    {
      dateRu: "15 июля 2025 г.",
      dateKk: "15 шілде 2025 ж.",
      important: false,
      source: "MyBuh.kz",
      url: "https://mybuh.kz/news/uplata-nds-na-import-metodom-zacheta-budet-prodlena-na-2025-god",
      titleRu: "НДС на импорт методом зачёта действовал до 1 января 2026 года",
      titleKk: "Импортқа ҚҚС-ты есепке жатқызу әдісімен төлеу 2026 жылғы 1 қаңтарға дейін ұзартылды",
      summaryRu: "Действие статей 427 и 428 Налогового кодекса РК по уплате НДС методом зачёта для установленного перечня импортируемых товаров было продлено на 2025 год.",
      summaryKk: "Импортталатын тауарлардың белгіленген тізбесі үшін ҚҚС-ты есепке жатқызу әдісімен төлеу жөніндегі ҚР Салық кодексінің 427 және 428-баптарының қолданылуы 2025 жылға ұзартылды."
    }
  ],

  faq: [
    {
      qRu: "Какие ставки таможенных пошлин действуют при импорте авто физлицами в РК?",
      qKk: "Жеке тұлғалар ҚР-ға автокөлік импорттағанда қандай кедендік баж мөлшерлемелері қолданылады?",
      aRu: "При ввозе легкового автомобиля физическим лицом для личного пользования применяются единые ставки таможенных пошлин ЕАЭС (Решение Совета ЕЭК № 107). Для новых авто до 3 лет ставка зависит от стоимости (48–54% с минимальным порогом в €/см³), для авто 3–5 лет — от 1.5 до 3.6 €/см³, для авто старше 5 лет — от 3.0 до 5.7 €/см³.",
      aKk: "Жеке тұлға жеке пайдалану үшін жеңіл автокөлік әкелген кезде ЕАЭО бірыңғай кедендік баж мөлшерлемелері (ЕЭК Кеңесінің № 107 шешімі) қолданылады. 3 жылға дейінгі жаңа көліктер үшін мөлшерлеме құнына байланысты (48–54%, €/см³ ең төменгі шегімен), 3–5 жылдық көліктерге 1.5-тен 3.6 €/см³ дейін, 5 жылдан асқан көліктерге 3.0-ден 5.7 €/см³ дейін."
    },
    {
      qRu: "Что такое «возраст автомобиля» и как он определяется?",
      qKk: "«Автокөліктің жасы» дегеніміз не және ол қалай анықталады?",
      aRu: "Возраст определяется с даты производства автомобиля (а не первой регистрации или ввоза). Учитывается количество полных лет, прошедших с даты выпуска. От возраста напрямую зависят сетка таможенной пошлины и коэффициент утилизационного сбора.",
      aKk: "Жасы автокөліктің алғашқы тіркелген немесе әкелінген күнімен емес, өндірілген күнімен анықталады. Шығарылған күннен бастап өткен толық жылдар саны ескеріледі. Кедендік баж кестесі мен кәдеге жарату алымының коэффициенті тікелей жасына байланысты."
    },
    {
      qRu: "Какие платежи включает расчёт в калькуляторе?",
      qKk: "Калькулятордағы есептеу қандай төлемдерді қамтиды?",
      aRu: "Калькулятор рассчитывает четыре обязательных платежа: единую таможенную пошлину ЕАЭС, сбор за таможенное оформление (5 МРП), утилизационный сбор (500 МРП × коэффициент) и сбор за первичную регистрацию ТС (1.4 МРП). Дополнительно на практике могут потребоваться СБКТС, кнопка ЭРА-ГЛОНАСС, страховка и услуги брокера.",
      aKk: "Калькулятор төрт міндетті төлемді есептейді: ЕАЭО бірыңғай кедендік бажы, кедендік рәсімдеу алымы (5 АЕК), кәдеге жарату алымы (500 АЕК × коэффициент) және КҚ бастапқы тіркеу алымы (1.4 АЕК). Іс жүзінде қосымша СБКТС, ЭРА-ГЛОНАСС, сақтандыру және брокер қызметтері қажет болуы мүмкін."
    },
    {
      qRu: "Нужно ли отдельно платить НДС и акциз при расчёте по единой ставке?",
      qKk: "Бірыңғай мөлшерлеме бойынша есептегенде ҚҚС пен акцизді бөлек төлеу керек пе?",
      aRu: "При ввозе автомобиля физическим лицом для личного пользования по единым ставкам ЕАЭС (Решение № 107) таможенная пошлина, акциз и НДС уже включены в единый платёж. При коммерческом ввозе или растаможке по ставкам ВТО/ЕТТ НДС и акциз начисляются отдельно.",
      aKk: "Жеке тұлға жеке пайдалану үшін ЕАЭО бірыңғай мөлшерлемелері (№ 107 шешім) бойынша көлік әкелгенде кедендік баж, акциз және ҚҚС бірыңғай төлемнің ішіне кіреді. Коммерциялық импорт немесе ДСҰ/БКТ мөлшерлемелері бойынша ресімдеу кезінде ҚҚС пен акциз бөлек есептеледі."
    },
    {
      qRu: "Какая стоимость используется для расчёта — цена покупки или рыночная?",
      qKk: "Есептеу үшін қай құн қолданылады — сатып алу бағасы ма әлде нарықтық баға ма?",
      aRu: "По умолчанию используется таможенная стоимость — фактически уплаченная цена по инвойсу и договору купли-продажи. Однако таможенный орган вправе скорректировать стоимость по справочникам, если заявленная цена существенно ниже рыночной.",
      aKk: "Әдепкі бойынша кедендік құн — инвойс пен сатып алу-сату шарты бойынша нақты төленген баға қолданылады. Алайда мәлімделген баға нарықтық бағадан айтарлықтай төмен болса, кеден органы анықтамалықтар бойынша құнды түзетуге құқылы."
    },
    {
      qRu: "Какой курс валюты использовать для расчёта?",
      qKk: "Есептеу үшін қандай валюта бағамын қолдану керек?",
      aRu: "Таможенная пошлина номинирована в евро, а сборы и утильсбор — в тенге. Официально применяется курс Национального банка РК на день регистрации таможенной декларации. В калькуляторе вы можете вручную ввести актуальный курс любой из 7 валют.",
      aKk: "Кедендік баж еурода, ал алымдар мен утильалым теңгеде белгіленген. Ресми түрде кедендік декларация тіркелген күнгі ҚР Ұлттық банкінің бағамы қолданылады. Калькуляторда 7 валютаның кез келгенінің өзекті бағамын қолмен енгізуге болады."
    },
    {
      qRu: "Как рассчитываются пошлины для электромобилей и гибридов?",
      qKk: "Электромобильдер мен гибридтер үшін баж қалай есептеледі?",
      aRu: "В базовой модели калькулятора 2025 года для электромобилей применяется льготная ставка пошлины 0%, при этом уплачиваются сбор за оформление, первичная регистрация и утильсбор (k = 0.14). Для гибридных автомобилей расчёт пошлины и утильсбора ведётся по объёму двигателя внутреннего сгорания (ДВС). Актуальные квоты на электромобили в 2026 году уточняйте в таможенных органах.",
      aKk: "Калькулятордың 2025 жылғы базалық моделінде электромобильдерге 0% жеңілдікті баж қолданылады, бірақ рәсімдеу алымы, бастапқы тіркеу және утильалым (k = 0.14) төленеді. Гибридті көліктер үшін баж бен утильалым іштен жану қозғалтқышының (ІЖҚ) көлемі бойынша есептеледі. 2026 жылғы электромобиль квоталарын кеден органдарынан нақтылаңыз."
    },
    {
      qRu: "Что такое СБКТС и обязательно ли оно?",
      qKk: "СБКТС дегеніміз не және ол міндетті ме?",
      aRu: "СБКТС — свидетельство о безопасности конструкции транспортного средства. Документ обязателен для постановки на учёт в РК единичных транспортных средств, ввезённых из-за рубежа, и оформляется в аккредитованных испытательных лабораториях.",
      aKk: "СБКТС — көлік құралы конструкциясының қауіпсіздігі туралы куәлік. Бұл құжат шетелден әкелінген жекелеген көлік құралдарын ҚР-да есепке қою үшін міндетті және аккредиттелген сынақ зертханаларында рәсімделеді."
    },
    {
      qRu: "Можно ли временно ввезти автомобиль без растаможки?",
      qKk: "Автокөлікті кедендік тазартусыз уақытша әкелуге бола ма?",
      aRu: "Иностранные граждане вправе временно ввезти личный автомобиль на срок до 1 года без уплаты пошлин (без права передачи и отчуждения). Для постоянного использования и постановки на казахстанский учёт необходимо пройти полную таможенную очистку.",
      aKk: "Шетел азаматтары жеке автокөлікті баж төлемей 1 жылға дейін уақытша әкелуге құқылы (басқа тұлғаға беру және сату құқығынсыз). Тұрақты пайдалану және қазақстандық есепке қою үшін толық кедендік тазартудан өту қажет."
    },
    {
      qRu: "Насколько точен расчёт калькулятора?",
      qKk: "Калькулятордың есебі қаншалықты дәл?",
      aRu: "Калькулятор воспроизводит формулы Решения Совета ЕЭК № 107 и ставки МРП 2025 года и даёт точный ориентир. Итоговая сумма при оформлении может отличаться из-за курса Нацбанка на дату подачи декларации, корректировки таможенной стоимости и изменений в законодательстве.",
      aKk: "Калькулятор ЕЭК Кеңесінің № 107 шешіміндегі формулалар мен 2025 жылғы АЕК мөлшерлемелерін дәл қолданады. Рәсімдеу кезіндегі түпкілікті сома декларация тапсырылған күнгі Ұлттық банк бағамына, кедендік құнды түзетуге және заңнамадағы өзгерістерге байланысты өзгеше болуы мүмкін."
    }
  ]
};
