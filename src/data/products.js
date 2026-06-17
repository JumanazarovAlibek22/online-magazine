// Mahsulotlar ma'lumotlari — Elektronika do'koni
const products = [
  // === SMARTFONLAR ===
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    category: "smartphones",
    brand: "Apple",
    price: 15990000,
    oldPrice: 17500000,
    image: "/images/products/iphone16.jpg",
    description: "Apple iPhone 16 Pro Max — eng kuchli iPhone. A18 Pro chip, 48MP kamera tizimi, titanium korpus va butun kunlik batareya quvvati.",
    specs: {
      "Ekran": "6.9\" Super Retina XDR OLED",
      "Protsessor": "A18 Pro",
      "RAM": "8 GB",
      "Xotira": "256 GB",
      "Kamera": "48 MP + 12 MP + 12 MP",
      "Batareya": "4685 mAh",
      "OS": "iOS 18"
    },
    rating: 4.9,
    reviews: 2847,
    inStock: true,
    featured: true,
    isNew: true
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    category: "smartphones",
    brand: "Samsung",
    price: 14500000,
    oldPrice: 16000000,
    image: "/images/products/s25ultra.jpg",
    description: "Samsung Galaxy S25 Ultra — sun'iy intellekt bilan jihozlangan eng ilg'or Galaxy smartfoni. S Pen, 200MP kamera va Snapdragon 8 Elite.",
    specs: {
      "Ekran": "6.9\" Dynamic AMOLED 2X",
      "Protsessor": "Snapdragon 8 Elite",
      "RAM": "12 GB",
      "Xotira": "256 GB",
      "Kamera": "200 MP + 50 MP + 10 MP + 50 MP",
      "Batareya": "5000 mAh",
      "OS": "Android 15"
    },
    rating: 4.8,
    reviews: 3124,
    inStock: true,
    featured: true,
    isNew: true
  },
  {
    id: 3,
    name: "Xiaomi 15 Pro",
    category: "smartphones",
    brand: "Xiaomi",
    price: 7990000,
    oldPrice: 9200000,
    image: "/images/products/xiaomi15.jpg",
    description: "Xiaomi 15 Pro — Leica kamera tizimi bilan professional darajadagi fotosurat va video. Snapdragon 8 Elite protsessor.",
    specs: {
      "Ekran": "6.73\" LTPO AMOLED",
      "Protsessor": "Snapdragon 8 Elite",
      "RAM": "12 GB",
      "Xotira": "256 GB",
      "Kamera": "50 MP Leica + 50 MP + 50 MP",
      "Batareya": "6100 mAh",
      "OS": "Android 15"
    },
    rating: 4.7,
    reviews: 1856,
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 4,
    name: "Google Pixel 9 Pro",
    category: "smartphones",
    brand: "Google",
    price: 11500000,
    oldPrice: null,
    image: "/images/products/pixel9.jpg",
    description: "Google Pixel 9 Pro — eng yaxshi AI kamera, Tensor G4 chip va 7 yillik yangilanishlar.",
    specs: {
      "Ekran": "6.3\" Super Actua LTPO OLED",
      "Protsessor": "Google Tensor G4",
      "RAM": "16 GB",
      "Xotira": "128 GB",
      "Kamera": "50 MP + 48 MP + 48 MP",
      "Batareya": "4700 mAh",
      "OS": "Android 15"
    },
    rating: 4.6,
    reviews: 987,
    inStock: true,
    featured: false,
    isNew: false
  },

  // === NOUTBUKLAR ===
  {
    id: 5,
    name: "MacBook Pro 16\" M4 Pro",
    category: "laptops",
    brand: "Apple",
    price: 32000000,
    oldPrice: 35000000,
    image: "/images/products/macbook.jpg",
    description: "MacBook Pro 16 dyuym — M4 Pro chip bilan professional darajadagi ish uchun. 24 soatgacha batareya, Liquid Retina XDR displey.",
    specs: {
      "Ekran": "16.2\" Liquid Retina XDR",
      "Protsessor": "Apple M4 Pro (14-core CPU)",
      "RAM": "24 GB",
      "Xotira": "512 GB SSD",
      "GPU": "20-core GPU",
      "Batareya": "24 soat",
      "Og'irlik": "2.14 kg"
    },
    rating: 4.9,
    reviews: 1567,
    inStock: true,
    featured: true,
    isNew: true
  },
  {
    id: 6,
    name: "ASUS ROG Strix G16",
    category: "laptops",
    brand: "ASUS",
    price: 18500000,
    oldPrice: 21000000,
    image: "/images/products/rogstrix.jpg",
    description: "ASUS ROG Strix G16 — o'yin uchun mo'ljallangan noutbuk. RTX 4070 grafik kartasi va 240Hz displey.",
    specs: {
      "Ekran": "16\" IPS 240Hz QHD",
      "Protsessor": "Intel Core i9-14900HX",
      "RAM": "32 GB DDR5",
      "Xotira": "1 TB SSD",
      "GPU": "NVIDIA RTX 4070 8GB",
      "Batareya": "90Wh",
      "Og'irlik": "2.5 kg"
    },
    rating: 4.7,
    reviews: 892,
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 7,
    name: "Lenovo ThinkPad X1 Carbon",
    category: "laptops",
    brand: "Lenovo",
    price: 16900000,
    oldPrice: null,
    image: "/images/products/thinkpad.jpg",
    description: "Lenovo ThinkPad X1 Carbon Gen 12 — biznes noutbuklarning eng yaxshisi. Engil, mustahkam va ishonchli.",
    specs: {
      "Ekran": "14\" 2.8K OLED",
      "Protsessor": "Intel Core Ultra 7 155H",
      "RAM": "32 GB LPDDR5x",
      "Xotira": "512 GB SSD",
      "GPU": "Intel Arc iGPU",
      "Batareya": "57Wh",
      "Og'irlik": "1.09 kg"
    },
    rating: 4.6,
    reviews: 634,
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 8,
    name: "HP Pavilion 15",
    category: "laptops",
    brand: "HP",
    price: 6500000,
    oldPrice: 7200000,
    image: "/images/products/hp_pavilion.jpg",
    description: "HP Pavilion 15 — kundalik ishlar va o'qish uchun ideal noutbuk. Arzon narxda sifatli qurilma.",
    specs: {
      "Ekran": "15.6\" IPS FHD",
      "Protsessor": "AMD Ryzen 7 7730U",
      "RAM": "16 GB DDR4",
      "Xotira": "512 GB SSD",
      "GPU": "AMD Radeon",
      "Batareya": "41Wh",
      "Og'irlik": "1.75 kg"
    },
    rating: 4.4,
    reviews: 1245,
    inStock: true,
    featured: false,
    isNew: false
  },

  // === QULOQCHINLAR ===
  {
    id: 9,
    name: "AirPods Pro 2",
    category: "headphones",
    brand: "Apple",
    price: 3200000,
    oldPrice: 3800000,
    image: "/images/products/airpods.jpg",
    description: "AirPods Pro 2 — eng yaxshi shovqinni bekor qilish texnologiyasi va adaptive audio bilan.",
    specs: {
      "Turi": "In-ear, simsiz",
      "Chip": "Apple H2",
      "ANC": "Faol shovqin bekor qilish",
      "Batareya": "6 soat (30 soat keys bilan)",
      "Ulanish": "Bluetooth 5.3",
      "Suv himoyasi": "IP54"
    },
    rating: 4.8,
    reviews: 5621,
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 10,
    name: "Sony WH-1000XM5",
    category: "headphones",
    brand: "Sony",
    price: 4500000,
    oldPrice: null,
    image: "/images/products/sony_wh.jpg",
    description: "Sony WH-1000XM5 — industriyadagi eng yaxshi shovqinni bekor qiluvchi quloqchin. 30 soat batareya.",
    specs: {
      "Turi": "Over-ear, simsiz",
      "Drayver": "30mm",
      "ANC": "Faol shovqin bekor qilish",
      "Batareya": "30 soat",
      "Ulanish": "Bluetooth 5.2, 3.5mm",
      "Og'irlik": "250g"
    },
    rating: 4.7,
    reviews: 3456,
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 11,
    name: "Samsung Galaxy Buds3 Pro",
    category: "headphones",
    brand: "Samsung",
    price: 2800000,
    oldPrice: 3200000,
    image: "/images/products/buds3.jpg",
    description: "Galaxy Buds3 Pro — yangi dizayn, 360 Audio va AI shovqin bekor qilish.",
    specs: {
      "Turi": "In-ear, simsiz",
      "Drayver": "10.5mm + 6.1mm",
      "ANC": "Faol shovqin bekor qilish",
      "Batareya": "7 soat (30 soat keys bilan)",
      "Ulanish": "Bluetooth 5.4",
      "Suv himoyasi": "IP57"
    },
    rating: 4.5,
    reviews: 1234,
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 12,
    name: "JBL Tune 770NC",
    category: "headphones",
    brand: "JBL",
    price: 850000,
    oldPrice: 1100000,
    image: "/images/products/jbl_tune.jpg",
    description: "JBL Tune 770NC — JBL Pure Bass ovozi va ANC bilan arzon narxda mukammal quloqchin.",
    specs: {
      "Turi": "Over-ear, simsiz",
      "Drayver": "40mm",
      "ANC": "Faol shovqin bekor qilish",
      "Batareya": "44 soat",
      "Ulanish": "Bluetooth 5.3",
      "Og'irlik": "228g"
    },
    rating: 4.4,
    reviews: 2789,
    inStock: true,
    featured: false,
    isNew: false
  },

  // === PLANSHETLAR ===
  {
    id: 13,
    name: "iPad Pro 13\" M4",
    category: "tablets",
    brand: "Apple",
    price: 16500000,
    oldPrice: 18000000,
    image: "/images/products/ipad_pro.jpg",
    description: "iPad Pro M4 — eng yupqa Apple qurilmasi. Tandem OLED displey va M4 chip bilan kreativlik uchun yaratilgan.",
    specs: {
      "Ekran": "13\" Ultra Retina XDR OLED",
      "Protsessor": "Apple M4",
      "RAM": "8 GB",
      "Xotira": "256 GB",
      "Kamera": "12 MP + LiDAR",
      "Batareya": "10 soat",
      "Og'irlik": "579g"
    },
    rating: 4.9,
    reviews: 876,
    inStock: true,
    featured: true,
    isNew: true
  },
  {
    id: 14,
    name: "Samsung Galaxy Tab S10 Ultra",
    category: "tablets",
    brand: "Samsung",
    price: 14200000,
    oldPrice: null,
    image: "/images/products/tab_s10.jpg",
    description: "Galaxy Tab S10 Ultra — katta 14.6 dyuymli AMOLED displey va S Pen bilan eng yaxshi Android planshet.",
    specs: {
      "Ekran": "14.6\" Dynamic AMOLED 2X",
      "Protsessor": "MediaTek Dimensity 9300+",
      "RAM": "12 GB",
      "Xotira": "256 GB",
      "Kamera": "13 MP + 8 MP",
      "Batareya": "11200 mAh",
      "Og'irlik": "718g"
    },
    rating: 4.6,
    reviews: 543,
    inStock: true,
    featured: false,
    isNew: false
  },

  // === SMART SOATLAR ===
  {
    id: 15,
    name: "Apple Watch Ultra 2",
    category: "watches",
    brand: "Apple",
    price: 10900000,
    oldPrice: 12000000,
    image: "/images/products/apple_watch.jpg",
    description: "Apple Watch Ultra 2 — eng kuchli va bardoshli Apple soati. Sho'ng'in, alpinizm va triathlon uchun yaratilgan.",
    specs: {
      "Ekran": "49mm Always-On Retina LTPO OLED",
      "Chip": "Apple S9 SiP",
      "Suv himoyasi": "WR100, EN13319",
      "Batareya": "36 soat (72 soat kam quvvat rejimida)",
      "Sensorlar": "GPS L1+L5, Chuqurlik o'lchagich, Harorat",
      "Material": "Titanium"
    },
    rating: 4.8,
    reviews: 2134,
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 16,
    name: "Samsung Galaxy Watch 7",
    category: "watches",
    brand: "Samsung",
    price: 4200000,
    oldPrice: 4800000,
    image: "/images/products/galaxy_watch.jpg",
    description: "Galaxy Watch 7 — salomatlik monitoringi va fitness kuzatuvi uchun zamonaviy smart soat.",
    specs: {
      "Ekran": "1.5\" Super AMOLED",
      "Protsessor": "Exynos W1000",
      "Suv himoyasi": "5ATM, IP68",
      "Batareya": "425 mAh",
      "Sensorlar": "BioActive, GPS, NFC",
      "OS": "Wear OS 5"
    },
    rating: 4.5,
    reviews: 1567,
    inStock: true,
    featured: false,
    isNew: true
  },

  // === AKSESSUARLAR ===
  {
    id: 17,
    name: "Apple MagSafe quvvatlash moslamasi",
    category: "accessories",
    brand: "Apple",
    price: 650000,
    oldPrice: null,
    image: "/images/products/magsafe.jpg",
    description: "MagSafe simsiz quvvatlash moslamasi — iPhone uchun eng qulay va tez simsiz quvvatlash.",
    specs: {
      "Turi": "Simsiz quvvatlash",
      "Quvvat": "15W",
      "Moslik": "iPhone 12 va undan keyingi",
      "Kabel uzunligi": "1m",
      "Ulagich": "USB-C"
    },
    rating: 4.6,
    reviews: 3456,
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 18,
    name: "Anker PowerCore 26800mAh",
    category: "accessories",
    brand: "Anker",
    price: 450000,
    oldPrice: 580000,
    image: "/images/products/powerbank.jpg",
    description: "Anker PowerCore 26800 — katta sig'imli tashqi batareya. Bir vaqtda 3 ta qurilmani quvvatlaydi.",
    specs: {
      "Sig'im": "26800 mAh",
      "Chiqish": "3x USB-A (3A)",
      "Kirish": "Micro-USB + USB-C",
      "Quvvat": "18W",
      "Og'irlik": "495g"
    },
    rating: 4.7,
    reviews: 7891,
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 19,
    name: "Logitech MX Master 3S",
    category: "accessories",
    brand: "Logitech",
    price: 1200000,
    oldPrice: null,
    image: "/images/products/mouse.jpg",
    description: "Logitech MX Master 3S — professional ishlar uchun eng yaxshi sichqoncha. Magnit rul va ergonomik dizayn.",
    specs: {
      "Turi": "Simsiz sichqoncha",
      "Sensor": "8000 DPI Darkfield",
      "Ulanish": "Bluetooth, USB-C dongle",
      "Batareya": "70 kun",
      "Tugmalar": "7 ta",
      "Moslik": "Windows, macOS, Linux"
    },
    rating: 4.8,
    reviews: 4523,
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 20,
    name: "Samsung 980 PRO SSD 2TB",
    category: "accessories",
    brand: "Samsung",
    price: 2900000,
    oldPrice: 3500000,
    image: "/images/products/ssd.jpg",
    description: "Samsung 980 PRO — NVMe M.2 SSD. O'qish tezligi 7000 MB/s gacha.",
    specs: {
      "Sig'im": "2 TB",
      "Interfeys": "PCIe 4.0 NVMe M.2",
      "O'qish tezligi": "7000 MB/s",
      "Yozish tezligi": "5100 MB/s",
      "Form faktor": "M.2 2280"
    },
    rating: 4.9,
    reviews: 3234,
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 21,
    name: "Xiaomi Mi TV 55\" QLED",
    category: "accessories",
    brand: "Xiaomi",
    price: 5200000,
    oldPrice: 6500000,
    image: "/images/products/tv.jpg",
    description: "Xiaomi Mi TV 55 dyuym QLED — 4K rasm sifati, Dolby Vision va Google TV platformasi.",
    specs: {
      "Ekran": "55\" QLED 4K",
      "Rezolitsiya": "3840x2160",
      "HDR": "Dolby Vision, HDR10+",
      "Ovoz": "Dolby Atmos, 30W",
      "OS": "Google TV",
      "Portlar": "3x HDMI, 2x USB"
    },
    rating: 4.5,
    reviews: 2345,
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 22,
    name: "DJI Mini 4 Pro Dron",
    category: "accessories",
    brand: "DJI",
    price: 9800000,
    oldPrice: null,
    image: "/images/products/dron.jpg",
    description: "DJI Mini 4 Pro — 249g og'irlikda professional darajadagi dron. 4K/60fps video va 34 daqiqa parvoz vaqti.",
    specs: {
      "Og'irlik": "249g",
      "Kamera": "1/1.3\" CMOS, 48MP",
      "Video": "4K/60fps HDR",
      "Parvoz vaqti": "34 daqiqa",
      "Masofa": "20 km",
      "Sensorlar": "To'rt tomonlama to'sqinliklarni aniqlash"
    },
    rating: 4.8,
    reviews: 1678,
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 23,
    name: "PlayStation 5 Slim",
    category: "accessories",
    brand: "Sony",
    price: 7200000,
    oldPrice: 8500000,
    image: "/images/products/ps5.jpg",
    description: "PlayStation 5 Slim — yangi kompakt dizaynda keyingi avlod o'yin konsoli. 1TB SSD va DualSense kontroler.",
    specs: {
      "Protsessor": "AMD Zen 2, 8 yadro",
      "GPU": "AMD RDNA 2, 10.28 TFLOPS",
      "RAM": "16 GB GDDR6",
      "Xotira": "1 TB SSD",
      "Rezolitsiya": "4K @ 120Hz",
      "Disk": "Ultra HD Blu-ray"
    },
    rating: 4.9,
    reviews: 5678,
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 24,
    name: "Marshall Stanmore III",
    category: "accessories",
    brand: "Marshall",
    price: 5500000,
    oldPrice: null,
    image: "/images/products/marshall.jpg",
    description: "Marshall Stanmore III — ikonik rok'n'roll dizaynidagi kuchli Bluetooth kalonka. Planar Wave Technology.",
    specs: {
      "Turi": "Bluetooth kalonka",
      "Quvvat": "80W",
      "Chastota": "45 Hz - 20000 Hz",
      "Ulanish": "Bluetooth 5.2, 3.5mm, RCA",
      "O'lchamlari": "350 x 195 x 185 mm",
      "Og'irlik": "4.65 kg"
    },
    rating: 4.7,
    reviews: 1234,
    inStock: true,
    featured: false,
    isNew: false
  }
];

// Kategoriyalar
export const categories = [
  { id: "smartphones", name: "Smartfonlar", icon: "📱", count: 4 },
  { id: "laptops", name: "Noutbuklar", icon: "💻", count: 4 },
  { id: "headphones", name: "Quloqchinlar", icon: "🎧", count: 4 },
  { id: "tablets", name: "Planshetlar", icon: "📱", count: 2 },
  { id: "watches", name: "Smart soatlar", icon: "⌚", count: 2 },
  { id: "accessories", name: "Aksessuarlar", icon: "🔌", count: 8 }
];

// Brendlar
export const brands = [
  "Apple", "Samsung", "Xiaomi", "Google", "ASUS", "Lenovo", "HP",
  "Sony", "JBL", "Anker", "Logitech", "DJI", "Marshall"
];

// Narxni formatlash
export const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
};

export default products;
