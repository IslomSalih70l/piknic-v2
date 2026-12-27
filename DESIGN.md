# Piknic — dizayn tizimi

Namuna (Dribbble, "Landing Page for Wearable Technology — Skip", Halo Lab): undan faqat dizayn
mantig'i olindi — fotosurat sahifa ichida chetlardan joy qoldirib, **to'g'ri burchakli ramka** sifatida
turadi, navigatsiya shu ramka ichida; markazda kichik BOSH HARFLI menyu, o'ngda outline-pill tugma;
juda katta, zich, **o'rta qalinlikdagi** (500) bosh harfli sarlavha; burchaklarda sokin kichik
yozuvlar; o'ng pastda suzuvchi oq mahsulot kartasi (↗); asosiy tugma — ikki halqali pill;
hero pastida: gap + kichik bosh harfli havola + ingichka vertikal chiziq + katta raqam.
Kontent, logotip, odam, 3D mahsulot va neon-sariq rang olinmadi (o'rniga olov rangi).

## G'oya
"Lagerdagi bir kecha": hero — shom (tun ko'k-yashil), o'rta — kunduzgi qum, video — chuqur tun,
kontaktlar — tongning birinchi iliq nuri. Imzo — **ridgeline**: bitta ingichka SVG tog' konturi
(`RIDGE` path, bitta manba, `vector-effect: non-scaling-stroke`, 1.5px).

## Tipografiya — Manrope (400 / 600 / 800)
| Token | Qiymat | Ishlatilishi |
|---|---|---|
| `--fs-mega` | clamp(4rem, 17vw, 17rem) | footer wordmark |
| `--fs-display` | clamp(2.5rem, 5.8vw, 6.5rem) | H1 (hero) — 500, UPPERCASE, lh .9, ls -0.05em |
| `--fs-h2` | clamp(2rem, 4.4vw, 4rem) | H2 — 500, lh .98, ls -0.045em |
| `--fs-h3` | clamp(1.25rem, 1.6vw, 1.5rem) | karta sarlavhalari — 800 |
| `--fs-num` | clamp(3.25rem, 8vw, 7.5rem) | raqamlar bloki — 800, ls -0.05em |
| `--fs-body` | 1rem / 1.0625rem | asosiy matn — 400, lh 1.6 |
| `--fs-small` | .875rem | ikkinchi darajali |
| `--fs-micro` | .75rem | yorliq, UPPERCASE, ls .12em, 600 |
Qoidalar: kontrast o'lchamda — katta sarlavha yonida kichik, sokin matn. Matn ustuni maks. 34em.
Oʻ/Gʻ uchun U+02BB, tutuq belgisi uchun U+2019 (build bosqichida avtomatik).

## Bo'shliq (8px asos)
`--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 · `--s-10` 144
Bo'lim vertikal ichki joyi: `--section` = clamp(72px, 11vw, 160px). Telefon chekkasi 16px (`--gutter`).

## Grid
Kontent maks. 1200px (`--max`), 12 ustun, oraliq 24px. Fotolar ekran chetigacha chiqishi mumkin.
Kompozitsiya assimetrik: odatiy bo'linish 5/7 yoki 7/5, markazlashtirish faqat qisqa satrlarda.

## Rang nisbati
Qum `#F6F4EE` + oq ≈ 70% · yashil `#1F5A32` / tun `#10241A` ≈ 25% · olov `#F2A93B` ≤ 5%
(faqat asosiy CTA va chegirma, ustida doim to'q matn `#13201A`). Matn `#13201A`, ikkinchi `#5B6B62`.
Hover yashil `#2E7D47`.

## Shakl
Radius: foto ramkalar `--r-frame` 0, kartalar `--r-card` 2px, input `--r-sm` 4px, maslahat bloki `--r-xl` 24px,
pill 999px (tugmalar). Ramka chekkasi `--frame` (8px telefon → 56px gacha), ichki joy `--frame-in`. Soya: `--shadow` 0 18px 40px -24px rgba(16,36,26,.35) — faqat ko'tarilgan
elementlarda. Chiziqlar 1px `--line` rgba(19,32,26,.12).

## Rasm qoidalari
Bitta "fotosessiya": 35mm, tabiiy yorug'lik, xira yashil + iliq qum, bitta iliq yorug'lik manbai,
yengil plyonka donasi, Tyan-Shan. Kategoriya 4:5, mahsulot 1:1 qum fonda, video 9:16.
Har bir rasm o'rnida rasm bo'lmasa ham tugal kompozitsiya (gradient + ridgeline + belgi) turadi;
`images/<nom>.webp` paydo bo'lsa, ustiga avtomatik chiqadi. Hammasi `width/height` bilan, lazy.

## Harakat qoidalari
GSAP 3 + ScrollTrigger + SplitText, Lenis (ixtiyoriy). Faqat `transform`, `opacity`, `clip-path`
va bitta fon rangi o'tishi (qum → tun).
- Sarlavha: satrma-satr, `expo.out`, 1.0s, stagger .08
- Blok: y 24px + opacity, `power3.out`, .8s, bir marta
- Uch katta lahza: hero kelishi, "Safarga yig'inish" (pin), "Tun tushishi" (fon + gorizontal qator)
- Telefon: pin yo'q, native swipe. `prefers-reduced-motion`: hammasi yakuniy holatda.
- JS ishlamasa ham kontent ko'rinadi (animatsiya holatlari faqat `html.motion` ostida).

## Bu dizayn hech qachon qilmaydi
1. Ketma-ket bo'limlarda bir xil kartalar qatorini takrorlamaydi va har sarlavha ustiga yorliq qo'ymaydi.
2. Olov rangini dekor uchun, oq matn ostida yoki gradientda ishlatmaydi.
3. Skrollni o'g'irlamaydi, xaridorni animatsiya tugashini kuttirmaydi; 3D, emoji, neon ishlatmaydi.
