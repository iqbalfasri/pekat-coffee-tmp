import type { BrewMethodId, BrewStep, Recipe } from "#/lib/types";

let stepCounter = 0;
function step(
  label: string,
  durationSec: number,
  instruction: string,
  targetWaterMl?: number,
): BrewStep {
  stepCounter += 1;
  return {
    id: `seed-step-${stepCounter}`,
    label,
    durationSec,
    instruction,
    targetWaterMl,
  };
}

function totalOf(steps: BrewStep[]): number {
  return steps.reduce((total, item) => total + item.durationSec, 0);
}

export const SEED_RECIPES: Recipe[] = [
  {
    id: "v60-gayo-cerah",
    name: "V60 Gayo Cerah",
    method: "v60",
    description:
      "Seduhan bersih dengan aroma melati dan jeruk manis. Cocok untuk pagi yang tenang.",
    bean: "Gayo Wine Process",
    origin: "Aceh",
    roast: "Medium-Light",
    coffeeG: 18,
    waterMl: 270,
    ratio: 15,
    tempC: 92,
    grind: "Medium-fine",
    totalSec: 165,
    steps: [
      step(
        "Bilas filter",
        15,
        "Bilas paper filter dengan air panas, lalu buang air bilasannya. Hangatkan server.",
      ),
      step(
        "Blooming",
        40,
        "Tuang perlahan melingkar dari tengah hingga kopi terbasahi merata. Tunggu kopi mengembang.",
        50,
      ),
      step(
        "Tuangan pertama",
        30,
        "Tuang dengan gerakan spiral perlahan. Jaga permukaan air tetap stabil.",
        150,
      ),
      step(
        "Tuangan kedua",
        30,
        "Lanjutkan tuangan hingga target akhir. Hindari menuang langsung ke dinding filter.",
        270,
      ),
      step(
        "Drawdown",
        50,
        "Biarkan kopi menetes sampai habis. Angkat dripper, putar server perlahan, lalu sajikan.",
        270,
      ),
    ],
    notes: ["Jeruk", "Melati", "Madu"],
    favorite: true,
  },
  {
    id: "aeropress-manis-cepat",
    name: "AeroPress Manis Cepat",
    method: "aeropress",
    description: "Rasio rapat yang menghasilkan manis karamel dan body lembut dalam dua menit.",
    bean: "Kintamani Natural",
    origin: "Bali",
    roast: "Medium",
    coffeeG: 17,
    waterMl: 221,
    ratio: 13,
    tempC: 88,
    grind: "Fine-medium",
    totalSec: 120,
    steps: [
      step("Siapkan AeroPress", 20, "Bilas filter, pasang chamber, dan panaskan cangkir."),
      step(
        "Tuang & aduk",
        30,
        "Tuang seluruh air, pastikan semua kopi terbasahi. Aduk perlahan 10 detik.",
        221,
      ),
      step("Seduh", 50, "Pasang plunger untuk menahan panas. Diamkan tanpa ditekan.", 221),
      step(
        "Press",
        20,
        "Tekan perlahan dan stabil sampai terdengar desis halus. Jangan dipaksa.",
        221,
      ),
    ],
    notes: ["Karamel", "Apel", "Cokelat"],
    favorite: true,
  },
  {
    id: "french-press-tubuh-tebal",
    name: "French Press Tubuh Tebal",
    method: "french-press",
    description: "Ekstraksi penuh dengan tekstur velvety. Teman baik untuk pagi yang lebih lambat.",
    bean: "Toraja Sapan",
    origin: "Sulawesi",
    roast: "Medium-Dark",
    coffeeG: 30,
    waterMl: 450,
    ratio: 15,
    tempC: 94,
    grind: "Coarse",
    totalSec: 240,
    steps: [
      step("Panaskan alat", 15, "Bilas French Press dengan air panas agar suhu seduhan stabil."),
      step("Masukkan kopi", 15, "Masukkan kopi coarse dan ratakan permukaannya tanpa ditekan."),
      step(
        "Tuang air",
        30,
        "Tuang seluruh air perlahan, pastikan semua kopi terbasahi. Aduk tiga kali.",
        450,
      ),
      step(
        "Seduh",
        180,
        "Pasang tutup dengan plunger di atas. Diamkan, lalu press perlahan saat timer selesai.",
        450,
      ),
    ],
    notes: ["Cokelat hitam", "Rempah", "Velvety"],
    favorite: false,
  },
  {
    id: "moka-pot-pekat",
    name: "Moka Pot Pekat",
    method: "moka-pot",
    description:
      "Shot rumahan yang intens dengan molases dan dark chocolate. Sajikan dengan air panas.",
    bean: "Flores Bajawa",
    origin: "Nusa Tenggara Timur",
    roast: "Medium-Dark",
    coffeeG: 18,
    waterMl: 180,
    ratio: 10,
    tempC: 95,
    grind: "Fine",
    totalSec: 270,
    steps: [
      step("Isi boiler", 30, "Isi boiler dengan air panas hingga di bawah katup pengaman.", 180),
      step(
        "Rakit moka pot",
        45,
        "Pasang funnel, masukkan kopi, dan ratakan tanpa ditekan. Rakit bagian atas dengan rapat.",
      ),
      step(
        "Panaskan",
        150,
        "Letakkan di atas api kecil dengan tutup terbuka. Jaga api tetap rendah.",
      ),
      step(
        "Ekstraksi",
        45,
        "Saat aliran berubah menjadi buih kuning, angkat dari api dan tutup segera.",
        180,
      ),
    ],
    notes: ["Dark chocolate", "Molases", "Intens"],
    favorite: false,
  },
  {
    id: "cold-brew-16-jam",
    name: "Cold Brew 16 Jam",
    method: "cold-brew",
    description: "Manis alami, rendah keasaman, dan segar. Dibuat malam untuk dinikmati besok.",
    bean: "Java Preanger",
    origin: "Jawa Barat",
    roast: "Medium",
    coffeeG: 60,
    waterMl: 600,
    ratio: 10,
    tempC: 20,
    grind: "Coarse",
    totalSec: 58200,
    steps: [
      step(
        "Campur",
        300,
        "Masukkan kopi dan air ke dalam jar. Aduk perlahan sampai semua kopi terbasahi.",
        600,
      ),
      step(
        "Rendam",
        57600,
        "Tutup jar dan simpan di kulkas. Biarkan ekstraksi berjalan perlahan selama 16 jam.",
        600,
      ),
      step(
        "Saring",
        300,
        "Saring dengan filter halus. Simpan konsentrat di kulkas dan encerkan sesuai selera.",
        600,
      ),
    ],
    notes: ["Cokelat", "Teh hitam", "Manis"],
    favorite: true,
  },
  {
    id: "v60-flores-bersih",
    name: "V60 Flores Bersih",
    method: "v60",
    description: "Rasio ringan untuk cangkir yang jernih dengan jeruk segar dan aftertaste teh.",
    bean: "Flores Bajawa",
    origin: "Nusa Tenggara Timur",
    roast: "Light",
    coffeeG: 15,
    waterMl: 240,
    ratio: 16,
    tempC: 93,
    grind: "Medium",
    totalSec: 180,
    steps: [
      step("Bilas filter", 15, "Bilas filter dan hangatkan server."),
      step(
        "Blooming",
        40,
        "Tuang melingkar sampai kopi terbasahi merata, lalu tunggu mengembang.",
        45,
      ),
      step(
        "Tuangan pertama",
        30,
        "Tuang perlahan dengan spiral lembut hingga setengah target.",
        130,
      ),
      step("Tuangan kedua", 35, "Selesaikan tuangan hingga target. Jaga aliran tetap stabil.", 240),
      step("Drawdown", 60, "Tunggu hingga tetesan selesai. Putar server dan sajikan.", 240),
    ],
    notes: ["Jeruk", "Teh hitam", "Bersih"],
    favorite: false,
  },
  {
    id: "aeropress-inverted",
    name: "AeroPress Inverted",
    method: "aeropress",
    description: "Metode inverted untuk kontrol penuh. Manis plum dengan florals yang halus.",
    bean: "Kerinci Honey",
    origin: "Jambi",
    roast: "Medium-Light",
    coffeeG: 18,
    waterMl: 216,
    ratio: 12,
    tempC: 86,
    grind: "Fine",
    totalSec: 150,
    steps: [
      step(
        "Siapkan inverted",
        20,
        "Pasang AeroPress terbalik, bilas filter, dan panaskan cangkir.",
      ),
      step("Tuang air", 25, "Tuang seluruh air dan pastikan kopi terbasahi merata.", 216),
      step("Aduk & seduh", 45, "Aduk 10 detik, lalu diamkan dengan plunger terpasang.", 216),
      step("Balik & press", 45, "Balik ke cangkir, lalu press perlahan dan stabil.", 216),
      step("Sajikan", 15, "Angkat AeroPress, putar cangkir, dan nikmati."),
    ],
    notes: ["Madu", "Plum", "Floral"],
    favorite: false,
  },
  {
    id: "moka-pot-klasik",
    name: "Moka Pot Klasik",
    method: "moka-pot",
    description: "Resep dasar moka pot dengan body penuh dan finish kakao yang panjang.",
    bean: "Java Preanger",
    origin: "Jawa Barat",
    roast: "Medium",
    coffeeG: 20,
    waterMl: 200,
    ratio: 10,
    tempC: 95,
    grind: "Fine",
    totalSec: 300,
    steps: [
      step("Isi boiler", 30, "Isi boiler dengan air panas hingga bawah katup.", 200),
      step(
        "Siapkan kopi",
        45,
        "Masukkan kopi ke funnel dan ratakan tanpa ditekan. Rakit moka pot.",
      ),
      step("Panaskan", 180, "Panaskan di api kecil. Perhatikan aliran kopi pertama."),
      step(
        "Selesaikan",
        45,
        "Angkat saat aliran berbuih. Tuang segera dan encerkan bila perlu.",
        200,
      ),
    ],
    notes: ["Kakao", "Rempah", "Pekat"],
    favorite: false,
  },
];

// Keep every seed recipe internally consistent, even after small copy edits.
for (const recipe of SEED_RECIPES) {
  recipe.totalSec = totalOf(recipe.steps);
  recipe.waterMl = Math.round(recipe.coffeeG * recipe.ratio);
}

export function recipeByMethod(method: BrewMethodId): Recipe {
  return SEED_RECIPES.find((recipe) => recipe.method === method) ?? SEED_RECIPES[0];
}
