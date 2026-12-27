import fs from "node:fs";
import { head, header, footer, scripts, ridge, divider, icon, art, btnFire, btnGhost, linkArrow, stars, productCard, toneFor, SHOP, CATEGORIES, PRODUCTS, PAYMENTS } from "./partials.mjs";
import { VIDEOS, FAQ } from "./data.mjs";

const heroScene = `<svg class="hero__scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1a17"/><stop offset=".55" stop-color="#173a3a"/><stop offset="1" stop-color="#2f5550"/></linearGradient>
    <radialGradient id="hs-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1080 700) scale(420 260)"><stop offset="0" stop-color="#F2A93B" stop-opacity=".55"/><stop offset="1" stop-color="#F2A93B" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#hs-sky)"/>
  <g fill="#F6F4EE" class="hero__stars">
    <circle cx="1180" cy="120" r="1.6"/><circle cx="1320" cy="80" r="1.1"/><circle cx="1010" cy="190" r="1.2"/><circle cx="1450" cy="210" r="1.5"/><circle cx="880" cy="110" r="1"/><circle cx="1260" cy="260" r="1"/><circle cx="1530" cy="60" r="1.2"/><circle cx="760" cy="60" r="1.1"/><circle cx="1110" cy="40" r="1"/><circle cx="1390" cy="150" r="1"/>
  </g>
  <path d="M0 560 L180 470 L300 520 L470 380 L600 450 L760 330 L900 420 L1040 350 L1200 440 L1330 390 L1600 470 V900 H0Z" fill="#1d3c37"/>
  <path d="M0 650 L220 590 L380 630 L560 560 L760 620 L960 560 L1160 610 L1380 570 L1600 610 V900 H0Z" fill="#163029"/>
  <rect class="hero__glowfill" x="600" y="420" width="960" height="480" fill="url(#hs-glow)"/>
  <path d="M0 760 L300 720 L620 742 L900 706 L1200 730 L1600 700 V900 H0Z" fill="#10241A"/>
  <g class="hero__tent" transform="translate(1080 738) scale(.62) translate(-1080 -738)">
    <path d="M1000 738 L1080 610 L1160 738Z" fill="#F2A93B" opacity=".92"/>
    <path d="M1080 610 L1056 738 L1104 738Z" fill="#ffd28a"/>
    <path d="M992 740 L1168 740" stroke="#10241A" stroke-width="4"/>
    <path d="M1196 736 l10 -24 l10 24Z M1201 726 l5 -14 l5 14" fill="#F2A93B"/>
  </g>
</svg>`;

export function homePage() {
  const cats = CATEGORIES.map((c, i) => `
      <li class="cat" data-cat-item>
        <a class="cat__link" href="katalog.html?cat=${c.id}">
          <div class="cat__media">${art({ name: c.img, tone: toneFor(c.id), icon: c.icon, alt: c.alt, sizes: "(min-width: 900px) 50vw, 80vw" })}</div>
          <div class="cat__text">
            <span class="cat__num" aria-hidden="true">0${i + 1}<small>/06</small></span>
            <h3 class="cat__name">${c.name}</h3>
            <p class="cat__desc">${c.desc}</p>
            <p class="cat__meta"><span>${c.count}</span><i class="cat__arrow">${icon("arrow")}</i></p>
          </div>
        </a>
      </li>`).join("");

  const videos = VIDEOS.map((v) => `
      <li class="vcard">
        <button class="vcard__play" type="button" data-video="${v.id}" data-title="${v.title}" aria-label="Videoni ko'rish: ${v.title}">
          ${art({ name: `video-${v.id}`, tone: "night", icon: CATEGORIES.find((c) => c.id === v.cat).icon, ratio: "9/16", w: 720, h: 1280, alt: v.title })}
          <span class="vcard__btn">${icon("play")}</span>
        </button>
        <div class="vcard__meta">
          <h3>${v.title}</h3>
          <a href="${v.product}">Mahsulotga o'tish ${icon("arrowUR")}</a>
        </div>
      </li>`).join("");

  const reviews = [1, 2, 3].map((n) => `
        <figure class="review" data-slide>
          <div class="review__top">${stars(5)}<span class="tag-sample">Namuna</span></div>
          <blockquote><p>[Sharh matni — haqiqiy xaridor sharhi bilan almashtiriladi. Mahsulot, yetkazib berish va xizmat haqida 2–3 gap.]</p></blockquote>
          <figcaption>
            <b>[Ism]</b>
            <span>[Shahar] · [Mahsulot]</span>
            <time>[Sana]</time>
          </figcaption>
        </figure>`).join("");

  return `${head({
    title: "Piknic — kemping, piknik va turizm anjomlari do'koni | Toshkent",
    desc: "Palatka, isitgich, gaz plita, power station, kemping mebeli va snowboard. Ochiq narxlar, kafolat, O'zbekiston bo'ylab yetkazib berish.",
    preload: true, schema: true, bodyClass: "home",
  })}
<div class="curtain" aria-hidden="true"><div class="curtain__fill"></div><svg class="curtain__edge" viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 0 H1440 V64 L1392 53 L1332 65 L1272 50 L1212 78 L1150 59 L1082 72 L1012 41 L962 50 L902 14 L852 38 L812 24 L758 57 L684 86 L612 63 L540 76 L470 45 L428 54 L372 30 L318 60 L262 48 L196 80 L140 72 L70 90 L0 96Z"/></svg><span class="curtain__word">PIKNIC</span></div>
${header({ over: true })}
<main id="main">

<!-- 1. HERO — dusk, framed like a printed photograph -->
<section class="hero" id="top" data-hero>
  <div class="hero__frame">
    <div class="hero__media" data-hero-media>
      ${heroScene}
      <picture>
        <source media="(max-width: 767.98px)" srcset="images/hero-mobile.webp" width="756" height="1344">
        <img class="hero__img" src="images/hero-wide.webp" alt="Ryukzagiga palatka bog'lagan sayyoh tog' qiri bo'ylab yuqoriga ko'tarilmoqda" width="2048" height="1143" fetchpriority="high" decoding="async" onerror="this.parentNode.remove()">
      </picture>
      <div class="hero__shade"></div>
      <div class="hero__warm" data-hero-warm></div>
    </div>
    <div class="hero__content" data-hero-content>
      <p class="hero__label" data-hero-in>2024-yildan beri Toshkentda <span class="ph">[YIL TASDIQLANSIN]</span></p>
      <div class="hero__main">
        <h1 class="hero__title" data-hero-title>Tabiatga chiqishga kerak bo'lgan hamma narsa — bir joyda</h1>
        <p class="hero__text" data-hero-in>Palatkadan tortib isitgich, gaz plita, power station va snowboardgacha. Har bir mahsulotni o'zimiz sinab ko'ramiz, videoga olamiz va shundan keyingina sotamiz.</p>
        <div class="hero__ctas" data-hero-in>
          <a class="btn btn--ring" href="katalog.html" data-magnetic><span>Katalogni ko'rish</span>${icon("arrow")}</a>
          ${btnGhost("Do'konga kelish", "#dokon", "btn--light")}
        </div>
      </div>
      <ul class="hero__trust" data-hero-in aria-label="Nega Piknic">
        <li>${icon("tag")}Narxlar ochiq</li>
        <li>${icon("video")}Videoda sinalgan</li>
        <li>${icon("shield")}Kafolat</li>
        <li>${icon("truck")}Butun O'zbekistonga yetkazish</li>
      </ul>
      <a class="hero__card" href="product-havoli-chodir-3-4.html" data-hero-in>
        <span class="hero__card-top"><span>Yangi</span>${icon("arrowUR")}</span>
        <span class="hero__card-name">Havoli chodir 3/4, 600D</span>
        <span class="hero__card-img">${art({ name: "product-1", tone: "sand", icon: "tent", ratio: "16/10", w: 800, h: 500, alt: "", eager: true })}</span>
        <span class="hero__card-price">8 950 000 so'm</span>
      </a>
    </div>
    <div class="hero__strip" data-hero-in>
      <p class="hero__statement">Tog'ga, ko'l bo'yiga yoki dala hovliga — kerakli anjomni bir joydan, ishonch bilan oling.</p>
      <a class="ulink ulink--fire" href="#dokon">Xaritada ko'rish</a>
      <div class="hero__stat">
        <p class="hero__stat-v">09:00 — 21:00</p>
        <p class="hero__stat-l">Har kuni · Furqat ko'chasi 2</p>
      </div>
    </div>
    ${ridge("hero__ridge", "data-hero-ridge")}
  </div>
</section>

<!-- 2. NUMBERS — stat row with hairlines -->
<section class="x-stats" aria-labelledby="numbers-h">
  <h2 id="numbers-h" class="sr">Piknic raqamlarda</h2>
  <div class="wrap x-stats__row">
    <div class="x-stat" data-xrise><p class="x-stat__v"><span data-count="202000" data-suffix="+">202 000+</span></p><p class="x-stat__l">Instagram'dagi obunachilar</p></div>
    <div class="x-stat" data-xrise><p class="x-stat__v"><span data-count="2000" data-suffix="+">2 000+</span></p><p class="x-stat__l">Uzum Market orqali bajarilgan buyurtmalar</p></div>
    <div class="x-stat" data-xrise><p class="x-stat__v"><span data-count="4.7" data-decimals="1">4.7</span><i class="x-stat__star">${icon("star")}</i></p><p class="x-stat__l">600+ xaridor bahosi</p></div>
    <div class="x-stat" data-xrise><p class="x-stat__v">[500+]</p><p class="x-stat__l">turdagi mahsulot <span class="ph">[SON TASDIQLANSIN]</span></p></div>
  </div>
</section>

<!-- word band: two rows of huge words with photo pills, moved by the scroll -->
<div class="x-band" aria-hidden="true" data-xband>
  <div class="x-band__row" data-xband-row="-1">
    ${["Palatka", "cat-tents", "Isitgich", "cat-heating", "Gaz plita", "cat-kitchen", "Power station", "cat-power", "Palatka", "cat-tents", "Isitgich", "cat-heating"].map((w) => w.startsWith("cat-") ? `<span class="x-band__pill"><img src="images/${w}.webp" alt="" width="300" height="375" loading="lazy" decoding="async" onerror="this.remove()"></span>` : `<span class="x-band__w">${w}</span>`).join("")}
  </div>
  <div class="x-band__row x-band__row--b" data-xband-row="1">
    ${["Kemping mebeli", "cat-furniture", "Termos", "about-1", "Termoboks", "cat-winter", "Snowboard", "cat-tents", "Kemping mebeli", "cat-furniture", "Termos", "about-1"].map((w) => w.startsWith("cat-") || w.startsWith("about") ? `<span class="x-band__pill"><img src="images/${w}.webp" alt="" width="300" height="375" loading="lazy" decoding="async" onerror="this.remove()"></span>` : `<span class="x-band__w">${w}</span>`).join("")}
  </div>
</div>

<!-- 3. ABOUT — the photo opens up from a frame to the full width -->
<section class="x-about" aria-labelledby="about-h">
  <div class="wrap x-about__head">
    <p class="x-label">Biz haqimizda</p>
    <h2 id="about-h" class="x-h2" data-split>Biz tabiatni sevamiz va dam olishingiz qulay bo'lishini istaymiz</h2>
  </div>
  <div class="x-about__stage" data-xopen>
    <div class="x-about__photo">${art({ name: "about-1", tone: "dawn", icon: "tent", ratio: "auto", w: 1200, h: 1500, alt: "Kanvas ustida tartib bilan terilgan kemping anjomlari", cls: "x-fill" })}</div>
  </div>
  <div class="wrap x-about__body">
    <div class="x-about__text">
      <p class="x-lead" data-words>Piknic oddiy g'oyadan boshlangan: O'zbekistonda tog'ga, ko'l bo'yiga yoki dala hovliga chiqmoqchi bo'lgan odam kerakli anjomni bir joydan, ishonch bilan sotib olsin.</p>
      <div class="x-about__cols">
        <p data-reveal>Bugun bizda palatka, isitish uskunalari, gaz plita, power station, kemping mebeli, oshxona anjomlari va qishki sport uchun yuzlab mahsulot bor. Har birini avval o'zimiz tabiatda sinab ko'ramiz. Ishlamasa, sotmaymiz.</p>
        <p data-reveal>Toshkentdagi do'konimizga kelib, mahsulotni ushlab ko'rishingiz mumkin. Viloyatdagi xaridorlarga esa butun O'zbekiston bo'ylab yetkazib beramiz.</p>
      </div>
      <a class="ulink" href="about.html">Batafsil biz haqimizda →</a>
    </div>
    <aside class="x-about__card" data-xfloat>
      <div class="x-about__card-img">${art({ name: "about-2", tone: "day", icon: "care", ratio: "1/1", w: 800, h: 800, alt: "Palatka arqonini tortib bog'layotgan qo'llar" })}</div>
      <ul class="x-values">
        <li>${icon("tag")}<p><b>Halollik</b> — narx va xususiyatlarni ochiq aytamiz</p></li>
        <li>${icon("eye")}<p><b>Sinov</b> — har bir mahsulotni o'zimiz tekshiramiz</p></li>
        <li>${icon("care")}<p><b>G'amxo'rlik</b> — sotgandan keyin ham yoningizdamiz</p></li>
      </ul>
    </aside>
  </div>
</section>

<!-- 4. WHY — sticky heading, big rows -->
<section class="x-why" aria-labelledby="why-h">
  <div class="wrap x-why__grid">
    <header class="x-why__head">
      <h2 id="why-h" class="x-h2" data-split>Nega 200 mingdan ortiq odam bizni tanlaydi</h2>
      <p class="x-why__sub">Xaridorlarimiz bizga qayta-qayta qaytishining 6 ta sababi</p>
    </header>
    <div class="x-why__list">
      <article class="x-reason x-reason--big" data-xrow>
        <span class="x-reason__n">01</span>
        <div class="x-reason__body">
          <h3>Videoda sinalgan</h3>
          <p>Har bir mahsulot qanday ishlashini sotib olishdan oldin videoda ko'rasiz. Instagram'da 700 dan ortiq sharh-video bor.</p>
        </div>
        <p class="x-reason__stat"><b>700+</b><span>sharh-video</span></p>
      </article>
      <article class="x-reason x-reason--big" data-xrow>
        <span class="x-reason__n">02</span>
        <div class="x-reason__body">
          <h3>Jonli do'kon</h3>
          <p>Toshkent, Furqat ko'chasi 2. Kelib, ushlab, ochib ko'ring. Hammasini ko'rsatib, tushuntirib beramiz.</p>
          <a class="ulink" href="#dokon">Xaritada ko'rish →</a>
        </div>
        <div class="x-reason__img">${art({ name: "video-4", tone: "day", icon: "store", ratio: "4/5", w: 600, h: 750, alt: "Tog'da o'rnatilgan havoli chodir" })}</div>
      </article>
      <div class="x-why__small">
        <article class="x-reason" data-xrow><span class="x-reason__n">03</span><div class="x-reason__body">${icon("truck")}<h3>Butun O'zbekistonga yetkazish</h3><p>Samarqand, Farg'ona, Qarshi, Nukus — qaysi shaharda bo'lmang, buyurtmangiz yetib boradi.</p></div></article>
        <article class="x-reason" data-xrow><span class="x-reason__n">04</span><div class="x-reason__body">${icon("shield")}<h3>Kafolat va almashtirish</h3><p>Zavod nuqsoni chiqsa, mahsulotni almashtirib beramiz. Bahslashmaymiz. <span class="ph">[MUDDAT TASDIQLANSIN: masalan 14 kun]</span></p></div></article>
        <article class="x-reason" data-xrow><span class="x-reason__n">05</span><div class="x-reason__body">${icon("wallet")}<h3>Bo'lib to'lash</h3><p>Kerakli anjomni hozir oling, pulini oyma-oy to'lang. Uzum Nasiya orqali.</p></div></article>
        <article class="x-reason" data-xrow><span class="x-reason__n">06</span><div class="x-reason__body">${icon("chat")}<h3>Mutaxassis maslahati</h3><p>Qaysi isitgich chodiringizni isitadi? Power station uyni necha soat ta'minlaydi? Yozing, hisoblab beramiz.</p></div></article>
      </div>
    </div>
  </div>
</section>

<!-- 5. CATEGORIES — big moment 2: full-bleed photos replace each other -->
<section class="x-cats" aria-labelledby="cats-h" data-xcats>
  <div class="x-cats__pin">
    <div class="x-cats__top">
      <h2 id="cats-h" class="x-cats__h">Nima kerak bo'lsa — topasiz</h2>
      <p class="x-cats__count" aria-hidden="true"><span class="x-cats__num"><span data-xcat-num>01</span></span><small>/06</small></p>
    </div>
    <ul class="x-cats__list" data-xcats-list>
      ${CATEGORIES.map((c, i) => `
      <li class="x-cat" data-xcat style="--pos: ${({ tents: "50% 72%", heating: "50% 64%", power: "50% 78%", furniture: "50% 82%", kitchen: "50% 50%", winter: "50% 56%" })[c.id]}">
        <a class="x-cat__link" href="katalog.html?cat=${c.id}">
          <div class="x-cat__media${fs.existsSync(`site/images/${c.img}-wide.webp`) ? " x-cat__media--wide" : ""}" aria-hidden="true">${art({ name: fs.existsSync(`site/images/${c.img}-wide.webp`) ? `${c.img}-wide` : c.img, tone: toneFor(c.id), icon: c.icon, ratio: "16/9", w: 1344, h: 756, alt: "", cls: "x-fill" })}</div>
          <div class="x-cat__frame">${art({ name: c.img, tone: toneFor(c.id), icon: c.icon, ratio: "4/5", alt: c.alt })}</div>
          <h3 class="x-cat__name"><span>${c.name}</span></h3>
          <div class="x-cat__card">
            <span class="x-cat__card-top"><span>0${i + 1} / 06</span>${icon("arrowUR")}</span>
            <p class="x-cat__desc">${c.desc}</p>
            <p class="x-cat__meta">${c.count}</p>
          </div>
        </a>
      </li>`).join("")}
    </ul>
    <div class="x-cats__bar" aria-hidden="true">${CATEGORIES.map(() => "<i><b></b></i>").join("")}</div>
  </div>
</section>

<!-- 6. BEST SELLERS -->
<section class="x-best best" aria-labelledby="best-h">
  <div class="wrap">
    <div class="x-best__head">
      <h2 id="best-h" class="x-h2" data-split>Eng ko'p sotib olinadigan mahsulotlar</h2>
      <a class="ulink" href="katalog.html">Hammasini ko'rish →</a>
    </div>
    <div class="tabs" role="tablist" aria-label="Mahsulot turlari" data-tabs>
      <button role="tab" type="button" aria-selected="true" data-tab="">Hammasi</button>
      <button role="tab" type="button" aria-selected="false" data-tab="isitish">Isitish</button>
      <button role="tab" type="button" aria-selected="false" data-tab="palatka">Palatka</button>
      <button role="tab" type="button" aria-selected="false" data-tab="quvvat">Quvvat</button>
      <button role="tab" type="button" aria-selected="false" data-tab="qishki">Qishki</button>
    </div>
    <div class="grid-products" role="tabpanel" data-tab-panel>
      ${PRODUCTS.map((p) => productCard(p)).join("")}
    </div>
  </div>
</section>

<!-- 7. VIDEOS — big moment 3: nightfall, the row travels sideways -->
<section class="x-videos" aria-labelledby="videos-h" data-xnight>
  <div class="x-videos__pin">
    <div class="x-videos__row" data-xvideos-row>
      <div class="x-videos__intro">
        <h2 id="videos-h" class="x-h2 x-h2--light" data-split>Har bir mahsulot — real sinovda</h2>
        <p>Biz reklama qilmaymiz, ko'rsatamiz. Instagram'dagi 200 mingdan ortiq kuzatuvchimiz shuning uchun bizga ishonadi.</p>
        <a class="btn btn--outline-light" href="${SHOP.instagram}" target="_blank" rel="noopener">${icon("instagram")}<span>Instagram'da kuzatish @piknic_uz</span></a>
      </div>
      ${VIDEOS.map((v, i) => `
      <div class="x-vcard" data-xvcard>
        <button class="x-vcard__play" type="button" data-video="${v.id}" data-title="${v.title}" aria-label="Videoni ko'rish: ${v.title}">
          ${art({ name: `video-${v.id}`, tone: "night", icon: CATEGORIES.find((c) => c.id === v.cat).icon, ratio: "9/16", w: 720, h: 1280, alt: v.title })}
          <span class="x-vcard__btn">${icon("play")}</span>
          <span class="x-vcard__n">0${i + 1}</span>
        </button>
        <div class="x-vcard__meta">
          <h3>${v.title}</h3>
          <a href="${v.product}">Mahsulotga o'tish ${icon("arrowUR")}</a>
        </div>
      </div>`).join("")}
    </div>
  </div>
</section>
<dialog class="vdialog" data-vdialog aria-labelledby="vdialog-title">
  <div class="vdialog__in">
    <button class="tool vdialog__close" type="button" data-vdialog-close aria-label="Yopish">${icon("close")}</button>
    <div class="vdialog__media" data-vdialog-media></div>
    <div class="vdialog__text">
      <p class="eyebrow eyebrow--light">Video tez orada</p>
      <h3 id="vdialog-title" data-vdialog-title></h3>
      <p>Bu sinov videosi hozircha Instagram sahifamizda. Saytga tez orada qo'shiladi.</p>
      <a class="btn btn--fire" href="${SHOP.instagram}" target="_blank" rel="noopener"><span>Instagram'da ko'rish</span><i class="btn__dot">${icon("arrowUR")}</i></a>
    </div>
  </div>
</dialog>

<!-- 8. HOW TO ORDER — the ridgeline draws through three columns -->
<section class="x-steps" aria-labelledby="steps-h">
  <div class="wrap">
    <h2 id="steps-h" class="x-h2" data-split>Buyurtma berish — 3 qadam</h2>
    <div class="x-steps__track" data-steps>
      <svg class="x-steps__line" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path data-steps-path d="M0 140 L90 120 L160 132 L250 70 L320 92 L400 40 L470 66 L560 104 L640 86 L720 118 L800 74 L860 50 L930 22 L990 44 L1060 30 L1120 60 L1200 48" vector-effect="non-scaling-stroke"/></svg>
      <ol class="x-steps__list">
        <li class="x-step" data-xrise><span class="x-step__n">01</span><h3>Tanlang</h3><p>Katalogdan mahsulotni tanlab, savatga qo'shing</p></li>
        <li class="x-step" data-xrise><span class="x-step__n">02</span><h3>Rasmiylashtiring</h3><p>Ism, telefon va manzilni yozing. To'lov usulini tanlang</p></li>
        <li class="x-step" data-xrise><span class="x-step__n">03</span><h3>Qabul qiling</h3><p>Toshkentda 1 kunda, viloyatlarga 2–5 kunda yetkazamiz <span class="ph">[MUDDAT TASDIQLANSIN]</span></p></li>
      </ol>
    </div>
    <div class="x-pay"><span class="x-label">To'lov usullari</span><ul>${PAYMENTS.map((p) => `<li>${p === "Naqd pul" ? "naqd pul" : p === "Karta" ? "karta" : p}</li>`).join("")}</ul></div>
  </div>
</section>

<!-- 9. REVIEWS -->
<section class="x-reviews" aria-labelledby="reviews-h">
  <div class="wrap x-reviews__grid">
    <div class="x-reviews__score">
      <h2 id="reviews-h" class="x-h2" data-split>Xaridorlarimiz nima deydi</h2>
      <p class="x-reviews__big" data-xdrift>4.7</p>
      <div class="x-reviews__meta">${stars(5)}<p>600+ sharh asosida</p><p class="x-reviews__src">Uzum Market</p></div>
    </div>
    <div class="slider" data-slider aria-roledescription="karusel" aria-label="Sharhlar">
      <div class="slider__track" data-slider-track>${[1, 2, 3].map(() => `
        <figure class="review" data-slide>
          <div class="review__top">${stars(5)}<span class="tag-sample">Namuna</span></div>
          <blockquote><p>[Sharh matni — haqiqiy xaridor sharhi bilan almashtiriladi. Mahsulot, yetkazib berish va xizmat haqida 2–3 gap.]</p></blockquote>
          <figcaption><b>[Ism]</b><span>[Shahar] · [Mahsulot]</span><time>[Sana]</time></figcaption>
        </figure>`).join("")}
      </div>
      <div class="slider__nav">
        <button class="round" type="button" data-slider-prev aria-label="Oldingi sharh">${icon("arrow", "flip")}</button>
        <p class="slider__count" aria-live="polite"><span data-slider-i>1</span> / 3</p>
        <button class="round" type="button" data-slider-next aria-label="Keyingi sharh">${icon("arrow")}</button>
      </div>
    </div>
  </div>
</section>

<!-- 10. FAQ -->
<section class="x-faq" aria-labelledby="faq-h">
  <div class="wrap x-faq__grid">
    <div class="x-faq__head">
      <h2 id="faq-h" class="x-h2" data-split>Savollaringiz bormi?</h2>
      <a class="ulink" href="faq.html">Barcha savollar →</a>
    </div>
    <div class="acc x-acc">
      ${FAQ.map(([q, a], i) => `<details class="acc__item" ${i === 0 ? "open" : ""} data-xrow><summary><span class="x-acc__n">0${i + 1}</span><span class="x-acc__q">${q}</span><i>${icon("plus")}</i></summary><div class="acc__a"><p>${a}</p></div></details>`).join("")}
    </div>
  </div>
</section>

<!-- 11. ADVICE FORM -->
<section class="x-advice" aria-labelledby="advice-h" id="maslahat">
  <div class="wrap">
    <div class="x-advice__box" data-xgrow>
      <div class="x-advice__photo">${art({ name: "cat-heating", tone: "snow", icon: "flame", ratio: "auto", alt: "Sovuq tongda choynakli ko'chma gaz plita", cls: "x-fill" })}</div>
      <div class="x-advice__main">
        <h2 id="advice-h" class="x-h2 x-h2--light" data-split>Qaysi biri sizga mosligini bilmayapsizmi?</h2>
        <p class="x-advice__lead">Raqamingizni qoldiring. Mutaxassisimiz 15 daqiqa ichida qo'ng'iroq qilib, byudjetingiz va sharoitingizga mos variantni taklif qiladi.</p>
        <form class="form form--dark x-form" data-lead-form novalidate>
          <div class="field">
            <label for="lead-name">Ismingiz</label>
            <input id="lead-name" name="name" type="text" autocomplete="given-name" required minlength="2">
            <p class="field__err" role="alert">Ismingizni yozing</p>
          </div>
          <div class="field">
            <label for="lead-phone">Telefon</label>
            <div class="phone-input"><span>+998</span><input id="lead-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" required data-phone></div>
            <p class="field__err" role="alert">Raqamni to'liq kiriting: 9 ta raqam</p>
          </div>
          <div class="field x-form__wide">
            <label for="lead-topic">Nima qiziqtiradi?</label>
            <div class="select"><select id="lead-topic" name="topic">
              <option>Palatka</option><option>Isitish</option><option>Power station</option><option>Mebel</option><option>Qishki sport</option><option>Boshqa</option>
            </select>${icon("chevron")}</div>
          </div>
          <button class="btn btn--ring x-form__wide" type="submit" data-magnetic><span>Maslahat olish</span>${icon("arrow")}</button>
          <p class="form__note x-form__wide">Ma'lumotlaringiz faqat siz bilan bog'lanish uchun ishlatiladi</p>
          <div class="form__ok x-form__wide" role="status" hidden>${icon("check")}<p>Rahmat! 15 daqiqa ichida qo'ng'iroq qilamiz</p></div>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- 12. SHOP & CONTACTS — first morning light, full-bleed -->
<section class="x-shop" id="dokon" aria-labelledby="shop-h">
  <div class="x-shop__stage" data-xopen>
    <div class="x-shop__photo">${art({ name: "morning", tone: "dawn", icon: "tent", ratio: "auto", w: 1493, h: 640, alt: "Tong paytida tog'da eshigi ochiq palatka va vodiydagi yengil tuman", cls: "x-fill" })}</div>
    <div class="x-shop__card" data-xfloat>
      <h2 id="shop-h" class="x-shop__h">Do'konimizga keling</h2>
      <ul class="contact-list">
        <li>${icon("pin")}<span>${SHOP.address}</span></li>
        <li>${icon("clock")}<span>${SHOP.hours}</span></li>
        <li>${icon("phone")}<a href="${SHOP.phoneHref}">${SHOP.phone}</a></li>
        <li>${icon("telegram")}<span>Telegram: <a href="${SHOP.telegram}" target="_blank" rel="noopener">@piknic_uz</a></span></li>
        <li>${icon("instagram")}<span>Instagram: <a href="${SHOP.instagram}" target="_blank" rel="noopener">@piknic_uz</a></span></li>
      </ul>
      <div class="shop__ctas">
        <a class="btn btn--green" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(SHOP.mapQuery)}" target="_blank" rel="noopener">${icon("route")}<span>Yo'nalish olish</span></a>
        <a class="btn btn--ghost" href="${SHOP.phoneHref}">${icon("phone")}<span>Qo'ng'iroq qilish</span></a>
      </div>
    </div>
  </div>
  <div class="x-shop__map map" data-map data-q="${SHOP.mapQuery}">
    <div class="map__ph">${ridge()}<p>${icon("pin")}Xarita yuklanmoqda…</p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(SHOP.mapQuery)}" target="_blank" rel="noopener">Google Xaritada ochish</a></div>
  </div>
</section>

<!-- 13. SUBSCRIBE -->
<section class="x-sub" aria-label="Obuna">
  <div class="wrap x-sub__in">
    <p>Yangi mahsulotlar va chegirmalardan birinchi bo'lib xabardor bo'ling</p>
    <a class="btn btn--green" href="${SHOP.telegramChannel}" target="_blank" rel="noopener">${icon("telegram")}<span>Telegram kanalga obuna bo'lish</span></a>
  </div>
</section>

</main>
${footer()}
${scripts()}`;
}
