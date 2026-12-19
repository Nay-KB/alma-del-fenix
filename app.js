/* Texte der Website (Menü, Überschriften, Knöpfe). Inhalte stehen in data.js */
const T = {
  de: {
    menu: "Menü", close: "Schliessen", view: "Profil ansehen", welcome: "Willkommen", tagline: "Maine Coon Zucht in Romanshorn am Bodensee",
    m: [["#geschichte", "Wie alles begann", "Mein Herz für Maine Coons"], ["#kater", "Die Gentlemen", "Unsere Zuchtkater"], ["#kaetzin", "Die Ladies", "Unsere Zuchtkätzinnen"], ["#kastrat", "Die Geniesser", "Kastriert und für immer bei uns"], ["#zuhause", "Ein Zuhause für mich?", "Jungtiere, Kitten und erwachsene Katzen"], ["#spotlight", "Spotlight Paws", "Unsere Auftritte an Ausstellungen"], ["#miau", "Ein Miau aus der Ferne", "Grüsse aus den neuen Familien"], ["#augenblicke", "Augenblicke", "Bilder aus unserem Katzenhaus"], ["#fragen", "Gut zu wissen", "Fragen und Anfrage"], ["#kontakt", "Schreib mir", "Romanshorn am Bodensee"]],
    chapters: { kater: ["Die Gentlemen", "Stolz, sanft und voller Charme. Unsere Kater geben ihre Ruhe und Grösse weiter."], kaetzin: ["Die Ladies", "Das Herz unserer Zucht. Von ihnen erben unsere Kitten ihr wunderbares Wesen."], kastrat: ["Die Geniesser", "Sie haben ihre Aufgabe erfüllt und geniessen nun ihr Leben bei uns, für immer."] },
    role: { kater: "Gentleman", kaetzin: "Lady", kastrat: "Geniesser", jung: "Jungtier", erwachsen: "Aus der Zucht verabschiedet" },
    st: { frei: "Sucht ein Zuhause", reserviert: "Reserviert", vergeben: "Vergeben", geplant: "Geplant", aktuell: "Aktueller Wurf", vergangen: "Vergangen" },
    quote1: "Jedes Kitten begleite ich mit offenem Herzen.",
    nHome: "Ein Zuhause für mich?", homeSub: "Jungtiere aus unserer Zucht und erwachsene Katzen, die ihre Zuchtzeit beendet haben, suchen Menschen, die ihr Herz öffnen.",
    noLitter: "Im Moment haben wir keinen Kitten-Wurf. Schreib mir gern, dann melde ich mich, sobald Nachwuchs geplant ist.", past: "Frühere Würfe", mother: "Mutter", father: "Vater", born: "Geboren am",
    careTitle: "Wenn ein Kitten auszieht",
    care1: "Meine Kitten wachsen mitten im Familienleben auf. Sie kennen die Geräusche eines ganz normalen Alltags, sind stubenrein und gut sozialisiert. Bevor sie ausziehen, sind sie gegen Katzenschnupfen, Katzenseuche und Leukose geimpft, gechipt, kastriert und mehrfach entwurmt.",
    care2: "Mir ist wichtig, dass wir uns vorher kennenlernen. Besuche sind nach der Grundimmunisierung gerne möglich. Weil Maine Coons so gesellige Wesen sind, ziehen meine Kitten nie allein aus, sondern zu einer Partnerkatze oder zu zweit. Und wenn der grosse Tag kommt, bringe ich dein Kitten persönlich zu dir nach Hause.",
    spotSub: "Auftritte, Titel und unvergessliche Momente unserer Katzen an Ausstellungen.", spotEmpty: "Hier erzählen wir bald von unseren schönsten Auftritten im Rampenlicht.",
    storyTitle: "Wie alles begann",
    famTitle: "Ein Miau aus der Ferne", famSub: "Unsere Kitten bleiben ein Teil der Familie. Hier erzählen ihre Menschen, wie es ihnen im neuen Zuhause geht.", famInvite: "Lebt bei dir eine Katze von Alma del Fénix? Schick mir ein Foto und ein paar Zeilen, ich freue mich riesig.", famSend: "Gruss senden",
    galTitle: "Augenblicke",
    faqTitle: "Gut zu wissen",
    formTitle: "Schreib mir", formSub: "Erzähl mir ein wenig von dir. Daraus entsteht eine E-Mail, die du nur noch abschicken musst.",
    fName: "Dein Name", fMail: "Deine E-Mail", fPlace: "Wohnort", fAbout: "Worum geht es?", fOpts: ["Ich interessiere mich für ein Kitten", "Ich interessiere mich für eine erwachsene Katze", "Ich habe eine andere Frage"], fHome: "Erzähl mir von dir und deinem Zuhause",
    fSend: "Nachricht erstellen", fErr: "Bitte gib deinen Namen und eine gültige E-Mail-Adresse an.", fReady: "Deine Nachricht ist bereit:", fMailBtn: "Im E-Mail-Programm öffnen", fCopy: "Text kopieren", fCopied: "Kopiert", fTo: "Oder schick den Text an",
    mailHello: "Hallo Alma del Fénix", mailName: "Name", mailPlace: "Wohnort", mailHome: "Über mich",
    contactTitle: "Schreib mir", wa: "WhatsApp", phone: "Telefon", mail: "E-Mail", fb: "Facebook", member: "Registrierte Zucht · Mitglied bei",
    pColor: "Farbe", pBorn: "Geboren", pTitle: "Titel", pTests: "Gesundheit", pFather: "Vater", pMother: "Mutter", pChar: "Charakter", pSoon: "Mehr über mich erfährst du bald hier."
  },
  en: {
    menu: "Menu", close: "Close", view: "View profile", welcome: "Welcome", tagline: "Maine Coon cattery in Romanshorn on Lake Constance",
    m: [["#geschichte", "My story", "My heart for Maine Coons"], ["#kater", "The gentlemen", "Our studs"], ["#kaetzin", "The ladies", "Our queens"], ["#kastrat", "The connoisseurs", "Neutered and with us forever"], ["#zuhause", "A home for me?", "Young cats, kittens and adults"], ["#spotlight", "Spotlight Paws", "Our moments at cat shows"], ["#miau", "A meow from afar", "Greetings from new families"], ["#augenblicke", "Moments", "Life in our cat house"], ["#fragen", "Good to know", "Questions and enquiry"], ["#kontakt", "Write to me", "Romanshorn on Lake Constance"]],
    chapters: { kater: ["The gentlemen", "Proud, gentle and full of charm. Our studs pass on their calm and their size."], kaetzin: ["The ladies", "The heart of our cattery. Our kittens inherit their wonderful nature from them."], kastrat: ["The connoisseurs", "They have done their part and now enjoy their lives with us, forever."] },
    role: { kater: "Gentleman", kaetzin: "Lady", kastrat: "Connoisseur", jung: "Young cat", erwachsen: "Retired from breeding" },
    st: { frei: "Looking for a home", reserviert: "Reserved", vergeben: "Adopted", geplant: "Planned", aktuell: "Current litter", vergangen: "Past" },
    quote1: "I care for every kitten with an open heart.",
    nHome: "A home for me?", homeSub: "Young cats from our cattery and adults who have retired from breeding are looking for people to open their hearts.",
    noLitter: "We have no kitten litter at the moment. Write to me and I will let you know as soon as kittens are planned.", past: "Past litters", mother: "Dam", father: "Sire", born: "Born on",
    careTitle: "When a kitten moves out",
    care1: "My kittens grow up in the middle of family life. They know the sounds of an ordinary day, are litter trained and well socialised. Before they leave, they are vaccinated against cat flu, feline distemper and leukosis, microchipped, neutered and dewormed several times.",
    care2: "It matters to me that we get to know each other first. Visits are very welcome after the basic vaccination. Because Maine Coons are such sociable souls, my kittens never move out alone, only to a companion cat or as a pair. And when the big day comes, I bring your kitten to your home personally.",
    spotSub: "Appearances, titles and unforgettable moments of our cats at shows.", spotEmpty: "Soon we will share our most beautiful moments in the spotlight here.",
    storyTitle: "My story",
    famTitle: "A meow from afar", famSub: "Our kittens stay part of the family. Here their people tell us how they are doing in their new homes.", famInvite: "Do you share your home with an Alma del Fénix cat? Send me a photo and a few lines, I would love that.", famSend: "Send a greeting",
    galTitle: "Moments",
    faqTitle: "Good to know",
    formTitle: "Write to me", formSub: "Tell me a little about yourself. This creates an email that you only need to send.",
    fName: "Your name", fMail: "Your email", fPlace: "Where you live", fAbout: "What is it about?", fOpts: ["I am interested in a kitten", "I am interested in an adult cat", "I have another question"], fHome: "Tell me about yourself and your home",
    fSend: "Create message", fErr: "Please enter your name and a valid email address.", fReady: "Your message is ready:", fMailBtn: "Open in email app", fCopy: "Copy text", fCopied: "Copied", fTo: "Or send the text to",
    mailHello: "Hello Alma del Fénix", mailName: "Name", mailPlace: "Location", mailHome: "About me",
    contactTitle: "Write to me", wa: "WhatsApp", phone: "Phone", mail: "Email", fb: "Facebook", member: "Registered cattery · member of",
    pColor: "Colour", pBorn: "Born", pTitle: "Titles", pTests: "Health", pFather: "Sire", pMother: "Dam", pChar: "Character", pSoon: "More about me coming soon."
  }
};

{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let lang = "de";
  try { lang = localStorage.getItem("adf-lang") || (navigator.language.startsWith("de") ? "de" : "en"); } catch (e) {}
  const t = k => T[lang][k] ?? k;
  const tx = o => (o && typeof o === "object") ? (o[lang] || o.de || "") : (o || "");
  const fmtDate = d => { if (!d) return ""; const [y, m, dd] = d.split("-").map(Number); return new Date(y, m - 1, dd).toLocaleDateString(lang === "de" ? "de-CH" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); };
  const K = SITE.kontakt;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pic = (b, alt) => b ? `<img src="img/${esc(b)}" alt="${esc(alt)}" loading="lazy">` : `<div class="ph"><img src="img/zeichen-schwarz.png" alt=""></div>`;
  const looks = (list, src) => list.map(([k, i]) => `<button class="look" data-src="${src}" data-i="${i}">${pic(k.bild, k.ruf)}<span class="vn">${esc(k.name)}</span><span class="info"><b>${esc(k.ruf)}</b><span>${esc(t("role")[k.art || k.gruppe])}${k.status ? " · " + esc(t("st")[k.status]) : ""}</span></span></button>`).join("");

  /* Start: wechselnde Fotos */
  const heroPics = (typeof HERO !== "undefined" && HERO.length) ? HERO : KATZEN.filter(k => k.bild).map(k => k.bild);
  $("slides").innerHTML = heroPics.map((b, i) => `<img src="img/${esc(b)}" alt="" class="${i ? "" : "on"}">`).join("");
  let si = 0;
  if (!reduce && heroPics.length > 1) setInterval(() => { const im = $("slides").children; im[si].classList.remove("on"); si = (si + 1) % im.length; im[si].classList.add("on"); }, 4500);

  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
    document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    $("menu").lastElementChild.textContent = $("overlay").hidden ? t("menu") : t("close");

    $("ov-list").innerHTML = t("m").map(([h, a, b], i) => `<a href="${h}" data-img="${["bavinia.jpg", "jaspar.jpg", "medusa.jpg", "bella-rose.jpg", "kitten-2024.jpg", "geordie.jpg", "galerie-5.jpg", "galerie-1.jpg", "galerie-7.jpg", "maleficent.jpg"][i]}"><b>${esc(a)}</b><span>${esc(b)}</span></a>`).join("");
    $("ov-foot").innerHTML = `<span>${esc(K.strasse)}, ${esc(K.ort)}</span><span>${esc(K.telefon)}</span><span>${esc(K.email)}</span>`;

    $("quote").textContent = tx(UEBER_MICH.zitat);

    /* Kapitel je Gruppe, dazwischen Bildpausen */
    const inter = [
      `<div class="inter"><img src="img/galerie-2.jpg" alt="" loading="lazy"><img src="img/galerie-4.jpg" alt="" loading="lazy"><img src="img/galerie-8.jpg" alt="" loading="lazy"></div>`,
      `<div class="inter q"><p>${esc(t("quote1"))}</p></div>`, ""];
    $("families").innerHTML = ["kater", "kaetzin", "kastrat"].map((g, n) => {
      const [h, p] = t("chapters")[g];
      const items = KATZEN.map((k, i) => [k, i]).filter(([k]) => k.gruppe === g);
      return `<section class="names${n === 1 ? "" : " dk"}" id="${g}"><div class="head"><h2>${esc(h)}</h2><p class="intro">${esc(p)}</p></div>
        <ul class="list">${items.map(([k, i]) => `<li><button data-src="k" data-i="${i}" data-b="${esc(k.bild)}"><span class="th">${pic(k.bild, k.ruf)}</span><b>${esc(k.ruf)}</b><span class="meta">${esc(k.titel || t("role")[g])}<br>${esc(k.name)}<br><u>${esc(t("view"))}</u></span></button></li>`).join("")}</ul></section>${inter[n]}`;
    }).join("");

    /* Zuhause gesucht */
    $("home-track").innerHTML = looks(ABGABE.map((k, i) => [k, i]), "a");
    const now = WUERFE.filter(w => w.status !== "vergangen"), past = WUERFE.filter(w => w.status === "vergangen");
    const litter = w => `<div class="litter"><div>${w.bild ? `<img src="img/${esc(w.bild)}" alt="" loading="lazy">` : ""}</div><div><p class="st">${esc(t("st")[w.status])}</p><h3>${esc(tx(w.name))}</h3><p class="small">${w.geboren ? esc(t("born")) + " " + esc(fmtDate(w.geboren)) + "<br>" : ""}${esc(t("mother"))}: ${esc(w.mutter)}<br>${esc(t("father"))}: ${esc(w.vater)}</p><p>${esc(tx(w.text))}</p></div></div>`;
    $("litters").innerHTML = (now.length ? now.map(litter).join("") : `<p class="litter" style="display:block;color:var(--soft)">${esc(t("noLitter"))}</p>`) +
      (past.length ? `<details class="past"><summary>${esc(t("past"))}</summary>${past.map(litter).join("")}</details>` : "");

    /* Spotlight Paws */
    $("shows").innerHTML = AUSSTELLUNGEN.length ? `<ul class="shows">${AUSSTELLUNGEN.map(s => `<li><span class="d">${esc(fmtDate(s.datum))}<br>${esc(s.ort)}</span><b>${esc(s.katze)}</b><span class="r">${esc(s.ergebnis)}</span></li>`).join("")}</ul>` : `<p class="empty">${esc(t("spotEmpty"))}</p>`;

    /* Geschichte */
    $("story-quote").textContent = tx(UEBER_MICH.zitat);
    $("story").innerHTML = (UEBER_MICH.text[lang] || UEBER_MICH.text.de).map(p => `<p>${esc(p)}</p>`).join("");

    /* Miau aus der Ferne */
    $("family").innerHTML = FAMILIE.map(f => `<figure class="fam">${f.bild ? `<img src="img/${esc(f.bild)}" alt="${esc(f.katze)}" loading="lazy">` : ""}<blockquote>${esc(tx(f.text))}</blockquote><b>${esc(f.katze)}</b><span>${esc(f.familie)}</span></figure>`).join("") +
      `<div class="invite"><p>${esc(t("famInvite"))}</p><a class="btn" href="https://wa.me/${esc(K.whatsapp)}" target="_blank" rel="noopener">${esc(t("famSend"))}</a><span class="small">${esc(K.email)}</span></div>`;

    $("gallery").innerHTML = GALERIE.map((g, i) => `<button class="shot" data-lb="${i}"><img src="img/${esc(g)}" alt="" loading="lazy"></button>`).join("");
    $("faq").innerHTML = FRAGEN.map(f => `<details><summary>${esc(f[lang][0])}</summary><p>${esc(f[lang][1])}</p></details>`).join("");
    const sel = $("f-about"), sv = sel.selectedIndex;
    sel.innerHTML = t("fOpts").map((o, i) => `<option value="${i}">${esc(o)}</option>`).join(""); if (sv > 0) sel.selectedIndex = sv;

    $("links").innerHTML = [[t("wa"), `https://wa.me/${K.whatsapp}`], [K.telefon, `tel:${K.telefon.replace(/\s/g, "")}`], [K.email, `mailto:${K.email}`], [t("fb"), K.facebook]]
      .map(([l, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("");
    $("addr").textContent = `${K.name} · ${K.strasse} · ${K.ort} · ${tx(K.land)}`;
    $("clubs").textContent = `${t("member")} ${SITE.vereine.join(", ")}`;
  }

  /* Profil */
  function openCat(src, i) {
    const k = (src === "a" ? ABGABE : KATZEN)[i];
    const role = t("role")[k.art || k.gruppe] + (k.status ? " · " + t("st")[k.status] : "");
    const rows = [[t("pColor"), k.farbe], [t("pBorn"), fmtDate(k.geboren)], [t("pFather"), k.vater], [t("pMother"), k.mutter], [t("pTitle"), k.titel], [t("pTests"), k.tests]].filter(r => r[1]);
    const photos = [k.bild, ...(k.fotos || [])].filter(Boolean);
    const shows = AUSSTELLUNGEN.filter(s => s.katze === k.ruf);
    $("profile").innerHTML = `<div class="p-in"><div class="p-pics">${pic(photos[0], k.ruf).replace("<img", '<img id="p-main"')}${photos.length > 1 ? `<div class="p-thumbs">${photos.map(f => `<button data-pf="${esc(f)}"><img src="img/${esc(f)}" alt=""></button>`).join("")}</div>` : ""}</div>
      <div class="p-info"><p class="p-role">${esc(role)}</p><h2>${esc(k.ruf)}</h2><p class="p-full">${esc(k.name)}</p>
      ${rows.length ? `<dl>${rows.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>` : "<br>"}
      <h3>${esc(t("pChar"))}</h3><p class="txt">${esc(tx(k.text) || t("pSoon"))}</p>
      ${shows.length ? `<h3>Spotlight Paws</h3>${shows.map(s => `<p class="txt">${esc(fmtDate(s.datum))}, ${esc(s.ort)}: ${esc(s.ergebnis)}</p>`).join("")}` : ""}</div></div>
      <button class="x" data-close aria-label="${esc(t("close"))}">×</button>`;
    $("profile").showModal();
  }

  let lb = 0;
  const openLb = i => { lb = (i + GALERIE.length) % GALERIE.length; const d = $("lightbox"); d.innerHTML = `<img src="img/${esc(GALERIE[lb])}" alt=""><div class="lb-nav"><button data-lbs="-1" aria-label="←">←</button><button data-close aria-label="${esc(t("close"))}">×</button><button data-lbs="1" aria-label="→">→</button></div>`; if (!d.open) d.showModal(); };

  function menu(open) {
    $("overlay").hidden = !open; document.body.classList.toggle("lock", open);
    $("menu").setAttribute("aria-expanded", open); $("menu").lastElementChild.textContent = open ? t("close") : t("menu");
  }
  const scrollTrack = (tr, d) => tr.scrollBy({ left: d * ((tr.firstElementChild?.offsetWidth || 400) + 3), behavior: reduce ? "auto" : "smooth" });

  document.addEventListener("click", e => {
    const el = e.target.closest("button, a");
    if (!el) { if (e.target.tagName === "DIALOG") e.target.close(); return; }
    if (el.dataset.lang) { lang = el.dataset.lang; try { localStorage.setItem("adf-lang", lang); } catch (x) {} render(); }
    else if (el.id === "menu") menu($("overlay").hidden);
    else if (el.closest("#overlay") && el.tagName === "A") menu(false);
    else if (el.dataset.src) openCat(el.dataset.src, +el.dataset.i);
    else if (el.dataset.pf) { const m = $("p-main"); if (m) m.src = "img/" + el.dataset.pf; }
    else if (el.dataset.lb) openLb(+el.dataset.lb);
    else if (el.dataset.lbs) openLb(lb + +el.dataset.lbs);
    else if (el.dataset.s) scrollTrack($("home-track"), +el.dataset.s);
    else if (el.dataset.g) scrollTrack($("gallery"), +el.dataset.g);
    else if (el.hasAttribute("data-close")) el.closest("dialog").close();
    else if (el.id === "f-copy") navigator.clipboard?.writeText($("f-pre").textContent).then(() => el.textContent = t("fCopied")).catch(() => {});
  });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && !$("overlay").hidden) menu(false);
    if ($("lightbox").open && e.key === "ArrowRight") openLb(lb + 1);
    if ($("lightbox").open && e.key === "ArrowLeft") openLb(lb - 1);
  });
  for (const id of ["home-track", "gallery"]) $(id).addEventListener("keydown", e => { if (e.key === "ArrowRight") scrollTrack($(id), 1); if (e.key === "ArrowLeft") scrollTrack($(id), -1); });

  /* Menü: Foto wechselt beim Darüberfahren */
  const ovImg = e => { const a = e.target.closest("a[data-img]"); if (a) $("ov-img").src = "img/" + a.dataset.img; };
  $("ov-list").addEventListener("pointerover", ovImg); $("ov-list").addEventListener("focusin", ovImg);

  /* Namenslisten: schwebendes Porträt */
  const fl = $("float");
  $("families").addEventListener("pointerover", e => { const b = e.target.closest(".list button"); if (!b) return; fl.innerHTML = pic(b.dataset.b, ""); fl.classList.add("on"); });
  $("families").addEventListener("pointerout", e => { if (!e.relatedTarget?.closest?.(".list button")) fl.classList.remove("on"); });
  addEventListener("pointermove", e => { fl.style.left = Math.min(e.clientX + 190, innerWidth - 160) + "px"; fl.style.top = e.clientY + "px"; }, { passive: true });

  /* Kopfzeile wird beim Scrollen weiss */
  const top = $("top");
  const onScroll = () => top.classList.toggle("solid", scrollY > innerHeight * .85);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Formular */
  $("anfrage").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("f-name").value.trim(), mail = $("f-mail").value.trim(), out = $("f-out");
    out.hidden = false;
    if (!name || !/^\S+@\S+\.\S+$/.test(mail)) { out.innerHTML = `<p class="err">${esc(t("fErr"))}</p>`; return; }
    const about = t("fOpts")[$("f-about").selectedIndex] || "";
    const body = `${t("mailHello")}\n\n${about}\n\n${t("mailName")}: ${name}\nE-Mail: ${mail}\n${t("mailPlace")}: ${$("f-ort").value.trim()}\n${t("mailHome")}: ${$("f-text").value.trim()}\n`;
    const href = `mailto:${K.email}?subject=${encodeURIComponent(about)}&body=${encodeURIComponent(body)}`;
    out.innerHTML = `<p>${esc(t("fReady"))}</p><pre id="f-pre">${esc(body)}</pre><div class="row"><a class="btn" href="${esc(href)}">${esc(t("fMailBtn"))}</a><button type="button" class="btn ghost" id="f-copy">${esc(t("fCopy"))}</button></div><p class="small">${esc(t("fTo"))} ${esc(K.email)}</p>`;
  });

  render();
}
