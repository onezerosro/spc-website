/* ============================================================
   SPC locale — Slovak / Slovensko  (primary market)
   ------------------------------------------------------------
   To add a new market: copy this file, change `meta`, translate
   the strings, and swap the country-specific values in
   `compliance.items` and `contact` (regulator, address, phone…).
   ============================================================ */
window.SPC_LOCALES = window.SPC_LOCALES || {};
window.SPC_LOCALES.sk = {
  meta: {
    lang: "sk",
    dir: "ltr",
    short: "SK",
    nativeName: "Slovenčina",
    country: "Slovensko",
    title: "SPC — Manažment životného cyklu liekov",
    description: "SPC riadi celý životný cyklus vašich liekov na Slovensku — od registrácie a vstupu na trh až po farmakovigilanciu a distribúciu."
  },

  brand: { tagline: "Manažment životného cyklu liekov" },

  nav: {
    about: "O nás",
    services: "Služby",
    process: "Životný cyklus",
    why: "Prečo SPC",
    sectors: "Pre koho",
    contact: "Kontakt",
    cta: "Konzultácia"
  },

  hero: {
    eyebrow: "Manažment životného cyklu liekov",
    title: "Váš lokálny partner pre uvedenie liekov na trh",
    subtitle: "SPC riadi celý životný cyklus vašich liekov na Slovensku — od registrácie a vstupu na trh až po farmakovigilanciu a distribúciu. Jeden dôveryhodný partner, plný súlad s lokálnou legislatívou.",
    ctaPrimary: "Dohodnúť konzultáciu",
    ctaSecondary: "Naše služby",
    stats: [
      { value: "200+", label: "spravovaných registrácií liekov" },
      { value: "100%", label: "súlad s lokálnou legislatívou" },
      { value: "24/7", label: "pokrytie farmakovigilancie" }
    ]
  },

  trust: {
    label: "Pracujeme v súlade so štandardmi, na ktorých záleží",
    items: ["ŠÚKL", "EMA", "EU GMP", "EU GDP", "GVP", "ISO 9001"]
  },

  about: {
    eyebrow: "Kto sme",
    title: "Dedikovaný partner pre životný cyklus liekov na slovenskom trhu",
    lead: "SPC je outsourcingový partner, ktorý preberá zodpovednosť za celý životný cyklus liekov na národnom trhu — aby sa výrobcovia a držitelia registrácie mohli sústrediť na vedu a svoju globálnu stratégiu.",
    p1: "Vstup na nový trh a jeho udržanie znamená desiatky regulačných, kvalitatívnych a administratívnych povinností. My ich preberáme za vás a meníme komplexnosť na predvídateľný, riadený proces.",
    p2: "Náš lokálny tím funguje ako vaše jednotné kontaktné miesto pre všetky aktivity v krajine — od úradov cez kvalitu až po distribúciu.",
    panelTitle: "Čo preberáme za vás",
    points: [
      "Jednotné kontaktné miesto pre všetky lokálne aktivity",
      "Dôkladná znalosť procesov ŠÚKL a EÚ",
      "Škálovateľná podpora — od jedného lieku po celé portfólio",
      "Transparentný reporting a kompletná auditná stopa"
    ]
  },

  services: {
    eyebrow: "Naše služby",
    title: "Kompletné pokrytie životného cyklu lieku",
    subtitle: "Od prvej regulačnej stratégie až po stiahnutie z trhu — pod jednou strechou.",
    items: [
      { title: "Regulačné záležitosti a registrácia", desc: "Registrácia liekov, zmeny, predĺženia a údržba registrácie národnou, MRP/DCP aj centralizovanou (EMA) procedúrou." },
      { title: "Vstup na trh a úhrady", desc: "Cenotvorba, kategorizácia a žiadosti o úhradu na Ministerstve zdravotníctva SR vrátane HTA a stratégie voči platcom." },
      { title: "Farmakovigilancia", desc: "Lokálny QPPV, spracovanie hlásení, PSUR/PBRER, manažment signálov a hlásenia bezpečnosti pre ŠÚKL a EudraVigilance." },
      { title: "Kvalita a súlad (GxP)", desc: "Dohľad nad SVP/SDP, podpora prepúšťania šarží, dohody o kvalite, manažment odchýlok a CAPA." },
      { title: "Lokálne zastúpenie (služby DRR)", desc: "Pôsobíme ako váš lokálny zástupca a regulačný kontakt, komunikujeme s úradmi a vedieme úradnú korešpondenciu." },
      { title: "Medicínske a vedecké záležitosti", desc: "Lekárske informácie, vedecká podpora, lokálne označovanie, preklady a kontrola SPC/PIL." },
      { title: "Dodávateľský reťazec a distribúcia", desc: "Import, prepúšťanie, serializácia, koordinácia distribúcie a manažment výpadkov v rámci krajiny." },
      { title: "Podpora klinických skúšaní", desc: "Lokálne zastúpenie zadávateľa, regulačné a etické podania a koordinácia pracovísk." }
    ]
  },

  process: {
    eyebrow: "Životný cyklus lieku",
    title: "Jeden riadený proces, od stratégie po optimalizáciu",
    subtitle: "Vedieme vás každou fázou — vy si zachovávate prehľad a kontrolu.",
    steps: [
      { title: "Stratégia a plánovanie", desc: "Zmapujeme regulačnú a trhovú cestu vášho lieku v danej krajine." },
      { title: "Registrácia", desc: "Pripravíme a podáme dokumentáciu a zabezpečíme registráciu lieku." },
      { title: "Vstup na trh", desc: "Zabezpečíme cenu a úhradu, aby sa liek dostal k pacientom." },
      { title: "Uvedenie a distribúcia", desc: "Koordinujeme import, prepúšťanie a komerčné uvedenie." },
      { title: "Údržba a farmakovigilancia", desc: "Udržiavame liek v súlade — zmeny, predĺženia, farmakovigilancia." },
      { title: "Optimalizácia životného cyklu", desc: "Riadime rozšírenia radu, prevody registrácií a prípadné stiahnutie z trhu." }
    ]
  },

  why: {
    eyebrow: "Prečo SPC",
    title: "Predvídateľnosť, súlad a jediný partner",
    subtitle: "Dôvody, prečo nám výrobcovia liekov zverujú svoj národný trh.",
    items: [
      { title: "Komplexná zodpovednosť", desc: "Jeden partner pre celý životný cyklus lieku — bez delených kompetencií." },
      { title: "Lokálna expertíza, európsky rozhľad", desc: "Plynule sa orientujeme v procesoch ŠÚKL aj EMA." },
      { title: "Súlad od základu", desc: "GxP, GVP, GDP a kompletná auditná stopa v každom kroku." },
      { title: "Flexibilita a škálovateľnosť", desc: "Platíte len za to, čo potrebujete — od jedného lieku po celé portfólio." },
      { title: "Rýchlosť na trh", desc: "Overené a predvídateľné časové plány bez prekvapení." },
      { title: "Transparentnosť", desc: "Prehľadný reporting a jasné KPI počas celej spolupráce." }
    ]
  },

  sectors: {
    eyebrow: "Pre koho",
    title: "Komu pomáhame uspieť na trhu",
    subtitle: "Od globálnych výrobcov po začínajúce biotech spoločnosti.",
    items: [
      { title: "Originálne (inovatívne) lieky", desc: "Uvedenie nových molekúl s plnou regulačnou a trhovou podporou." },
      { title: "Generiká a biosimilars", desc: "Efektívna registrácia a údržba rozsiahlych portfólií." },
      { title: "Voľnopredajné lieky (OTC)", desc: "Samoliečba, doplnky a switch z Rx na OTC." },
      { title: "Zdravotnícke pomôcky", desc: "Súlad s MDR/IVDR a notifikácie na národnej úrovni." },
      { title: "Biotech a začínajúce spoločnosti", desc: "Prvý vstup na trh bez budovania vlastnej lokálnej infraštruktúry." },
      { title: "Veterinárne lieky", desc: "Registrácia a dohľad podľa veterinárnej legislatívy EÚ." }
    ]
  },

  compliance: {
    eyebrow: "Súlad a štandardy",
    title: "Postavené na regulačnej dôslednosti",
    text: "Každý liek, ktorý spravujeme, vedieme v plnom súlade s národnou a európskou legislatívou. Pre ďalšie krajiny prispôsobujeme procesy miestnemu regulačnému úradu a jazykovým požiadavkám.",
    items: [
      { name: "ŠÚKL", desc: "Štátny ústav pre kontrolu liečiv — národný regulačný úrad pre lieky." },
      { name: "EMA", desc: "Európska agentúra pre lieky — centralizované procedúry EÚ." },
      { name: "EU GMP", desc: "Správna výrobná prax (SVP)." },
      { name: "EU GDP", desc: "Správna distribučná prax (SDP)." },
      { name: "GVP", desc: "Správna farmakovigilančná prax." },
      { name: "ISO 9001 · GDPR", desc: "Systém manažérstva kvality a ochrana osobných údajov." }
    ]
  },

  cta: {
    title: "Pripravení uviesť svoj liek na slovenský trh?",
    text: "Vytvorme spolu súladnú a predvídateľnú cestu k uvedeniu.",
    button: "Kontaktujte nás"
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Spojme sa",
    subtitle: "Povedzte nám o svojom produkte a my navrhneme cestu na trh.",
    addressLabel: "Adresa",
    address: "Eurovea, 811 02 Bratislava, Slovensko",
    phoneLabel: "Telefón",
    phone: "+421 2 1234 5678",
    emailLabel: "E-mail",
    email: "info@spc-pharma.sk",
    hoursLabel: "Otváracie hodiny",
    hours: "Po – Pi, 9:00 – 17:00",
    form: {
      name: "Meno",
      namePh: "Vaše meno",
      email: "E-mail",
      emailPh: "vy@spolocnost.sk",
      company: "Spoločnosť",
      companyPh: "Názov spoločnosti",
      message: "Správa",
      messagePh: "Ako vám môžeme pomôcť?",
      submit: "Odoslať správu",
      success: "Ďakujeme. Ozveme sa vám čo najskôr."
    }
  },

  footer: {
    tagline: "Komplexný manažment životného cyklu liekov pre národný trh.",
    colServicesTitle: "Služby",
    colCompanyTitle: "Spoločnosť",
    colContactTitle: "Kontakt",
    rights: "Všetky práva vyhradené.",
    note: "SPC je pracovný názov projektu."
  }
};
