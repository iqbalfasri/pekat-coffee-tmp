export interface BrewStep {
  label: string;
  durationSec: number;
  instruction: string;
  waterMl?: number;
}

export interface Recipe {
  id: string;
  name: string;
  icon: string;
  description: string;
  difficulty: "Pemula" | "Menengah" | "Lanjutan";
  ratio: string;
  coffeeG: number;
  waterMl: number;
  tempC: string;
  grind: string;
  totalTime: string;
  totalSec: number;
  steps: BrewStep[];
}

export const RECIPES: Recipe[] = [
  {
    id: "v60",
    name: "V60 Pour Over",
    icon: "☕",
    description: "Seduhan bersih dan aromatik dengan teknik tuang melingkar.",
    difficulty: "Menengah",
    ratio: "1:15",
    coffeeG: 15,
    waterMl: 250,
    tempC: "92°C",
    grind: "Medium-fine (seperti gula pasir)",
    totalTime: "3:00",
    totalSec: 180,
    steps: [
      {
        label: "Bilas filter",
        durationSec: 15,
        instruction:
          "Bilas paper filter dengan 50ml air panas, buang air bilasan. Hangatkan dripper & server.",
        waterMl: 0,
      },
      {
        label: "Blooming",
        durationSec: 45,
        instruction:
          "Tuang 50ml air melingkar dari tengah. Aduk ringan. Diamkan 45 detik hingga kopi mengembang.",
        waterMl: 50,
      },
      {
        label: "Tuangan 1",
        durationSec: 30,
        instruction:
          "Tuang hingga 150ml total dengan gerakan spiral perlahan. Jaga ketinggian air.",
        waterMl: 100,
      },
      {
        label: "Tuangan 2",
        durationSec: 30,
        instruction: "Tuang hingga 250ml total. Biarkan menetes.",
        waterMl: 100,
      },
      {
        label: "Drawdown",
        durationSec: 60,
        instruction: "Tunggu tetesan habis (±1 menit). Angkat dripper, aduk server, sajikan.",
        waterMl: 0,
      },
    ],
  },
  {
    id: "french-press",
    name: "French Press",
    icon: "🫖",
    description: "Body tebal dan bold, cocok untuk santai pagi.",
    difficulty: "Pemula",
    ratio: "1:12",
    coffeeG: 30,
    waterMl: 360,
    tempC: "96°C",
    grind: "Coarse (seperti garam laut)",
    totalTime: "4:00",
    totalSec: 240,
    steps: [
      {
        label: "Masukkan kopi",
        durationSec: 15,
        instruction: "Masukkan 30g kopi coarse ke French press yang sudah dihangatkan.",
        waterMl: 0,
      },
      {
        label: "Tuang air",
        durationSec: 15,
        instruction: "Tuang 360ml air 96°C, pastikan semua kopi terbasahi. Aduk 3x.",
        waterMl: 360,
      },
      {
        label: "Seduh",
        durationSec: 210,
        instruction: "Pasang tutup (plunger di atas, jangan tekan). Tunggu 3,5 menit.",
        waterMl: 0,
      },
    ],
  },
  {
    id: "aeropress",
    name: "Aeropress",
    icon: "💉",
    description: "Cepat, bersih, dan fleksibel — favorit untuk eksperimen.",
    difficulty: "Pemula",
    ratio: "1:13",
    coffeeG: 17,
    waterMl: 220,
    tempC: "85°C",
    grind: "Fine-medium (seperti gula halus)",
    totalTime: "2:00",
    totalSec: 130,
    steps: [
      {
        label: "Setup inverted",
        durationSec: 20,
        instruction: "Pasang metode inverted. Masukkan 17g kopi + 220ml air 85°C.",
        waterMl: 220,
      },
      {
        label: "Aduk & seduh",
        durationSec: 60,
        instruction: "Aduk 10 detik, tutup dengan filter yang sudah dibilas. Diamkan 1 menit.",
        waterMl: 0,
      },
      {
        label: "Press",
        durationSec: 30,
        instruction: "Balik ke atas cangkir, tekan perlahan 30 detik hingga bunyi mendesis.",
        waterMl: 0,
      },
      {
        label: "Encerkan",
        durationSec: 20,
        instruction: "Tambahkan 30–50ml air panas bila ingin long black style. Sajikan.",
        waterMl: 0,
      },
    ],
  },
  {
    id: "tubruk",
    name: "Kopi Tubruk",
    icon: "🍵",
    description: "Klasik Indonesia — pekat, sederhana, tanpa alat khusus.",
    difficulty: "Pemula",
    ratio: "1:12",
    coffeeG: 12,
    waterMl: 150,
    tempC: "100°C",
    grind: "Fine (halus)",
    totalTime: "4:00",
    totalSec: 240,
    steps: [
      {
        label: "Seduh",
        durationSec: 15,
        instruction:
          "Masukkan 12g kopi halus + gula (opsional) ke cangkir. Tuang 150ml air mendidih.",
        waterMl: 150,
      },
      {
        label: "Aduk",
        durationSec: 15,
        instruction: "Aduk sekali, biarkan ampas turun dengan sendirinya.",
        waterMl: 0,
      },
      {
        label: "Tunggu",
        durationSec: 210,
        instruction: "Diamkan 3–4 menit hingga ampas mengendap. Jangan diaduk lagi, siap diminum.",
        waterMl: 0,
      },
    ],
  },
  {
    id: "moka-pot",
    name: "Moka Pot",
    icon: "⚗️",
    description: "Espresso-strong ala kompor — pekat dan intens.",
    difficulty: "Menengah",
    ratio: "1:10",
    coffeeG: 20,
    waterMl: 200,
    tempC: "Api kecil",
    grind: "Fine (sedikit lebih kasar dari espresso)",
    totalTime: "5:00",
    totalSec: 300,
    steps: [
      {
        label: "Isi air",
        durationSec: 30,
        instruction:
          "Isi boiler dengan 200ml air panas (di bawah katup). Pasang funnel + 20g kopi, ratakan tanpa ditekan.",
        waterMl: 200,
      },
      {
        label: "Panaskan",
        durationSec: 180,
        instruction: "Rakit moka pot, panaskan api kecil dengan tutup terbuka.",
        waterMl: 0,
      },
      {
        label: "Ekstraksi",
        durationSec: 60,
        instruction: "Saat kopi mengalir dan berbuih kuning, tutup dan angkat dari api.",
        waterMl: 0,
      },
      {
        label: "Sajikan",
        durationSec: 30,
        instruction: "Aduk, tuang segera. Encerkan dengan air panas untuk americano.",
        waterMl: 0,
      },
    ],
  },
  {
    id: "espresso",
    name: "Espresso",
    icon: "⚡",
    description: "Shot pekat 1:2 — basis latte, cappuccino, dan kawan-kawan.",
    difficulty: "Lanjutan",
    ratio: "1:2",
    coffeeG: 18,
    waterMl: 36,
    tempC: "93°C",
    grind: "Extra fine",
    totalTime: "0:28",
    totalSec: 28,
    steps: [
      {
        label: "Dose & tamp",
        durationSec: 0,
        instruction: "Masukkan 18g kopi ke portafilter, distribusi rata, tamp datar 15kg.",
        waterMl: 0,
      },
      {
        label: "Ekstraksi",
        durationSec: 28,
        instruction: "Ekstraksi 25–30 detik hingga yield 36g. Aliran seperti ekor tikus.",
        waterMl: 36,
      },
    ],
  },
];

export interface JournalEntry {
  id: string;
  date: string;
  method: string;
  beans: string;
  coffeeG: number;
  waterMl: number;
  grind: string;
  temp: string;
  rating: number;
  notes: string;
}

export const GRIND_OPTIONS = [
  "Extra fine",
  "Fine",
  "Fine-medium",
  "Medium-fine",
  "Medium",
  "Coarse",
];

export const RATIO_PRESETS = [
  { label: "Espresso 1:2", value: 2 },
  { label: "Moka Pot 1:10", value: 10 },
  { label: "Tubruk 1:12", value: 12 },
  { label: "Aeropress 1:13", value: 13 },
  { label: "V60 1:15", value: 15 },
  { label: "French Press 1:12", value: 12 },
  { label: "Pour Over ringan 1:16", value: 16 },
  { label: "Cold Brew 1:10", value: 10 },
];

export function formatTime(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
