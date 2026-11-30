import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Donut Duel — 1 kg High-Protein Flour

Bahan: 1 kg tepung protein tinggi, 11 g ragi instan, 120 g gula, 4 telur (±200 g), 450 ml susu hangat 35°C, 100 g mentega, 15 g garam.

1. Campur tepung, ragi, gula, garam. Tambah telur dan susu, uleni 10 menit sampai kalis.
2. Tambah mentega, uleni 10 menit lagi sampai elastis (windowpane test).
3. Proofing 1: bulatkan, tutup, diamkan 60 menit, 28°C, sampai 2x lipat.
4. Kempiskan, gilas 1,5 cm, cetak, proofing 2: 30 menit sampai mengembang ringan.
5. Goreng minyak 170–175°C, 60–90 detik/sisi, sampai cokelat keemasan. Tiriskan di rak.

Topping: (1) Glaze gula — 200 g gula halus + 3 sdm susu + 1 sdt vanila, celup saat hangat. (2) Cokelat meses — 150 g dark chocolate leleh, celup, tabur meses.

Tips anti-gagal: (1) Goreng minimal 165°C, di bawah itu donat menyerap minyak. (2) Jangan over-proofing: donat terlalu mengembang akan kempis saat digoreng. (3) Istirahatkan adonan 10 menit setelah uleni agar gluten rileks dan donat tetap lembut.`;

// Gate: /output/entry.txt must be UTF-8 text of 1–1000 characters,
// not only white space.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} is outside the 1–1000 gate`);
}
if (!/\S/.test(text)) {
  throw new Error("entry is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote entry.txt (${text.length} characters) to ${outDir}`);
