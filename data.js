/* =========================================================
   INHALTE DER WEBSITE  –  hier wird alles aktualisiert.
   Jede Angabe gibt es auf Deutsch (de) und Englisch (en).
   Leere Felder ("") werden auf der Website einfach ausgeblendet.
   ========================================================= */

const SITE = {
  kontakt: {
    name: "Alma del Fénix",
    strasse: "Alleestrasse 52",
    ort: "8590 Romanshorn",
    land: { de: "Schweiz", en: "Switzerland" },
    telefon: "+41 76 345 53 77",
    email: "mco@alma-del-fenix.ch",
    facebook: "https://www.facebook.com/mcoalmadelfenix",
    whatsapp: "41763455377"
  },
  vereine: ["KECB", "FFH", "FIFe"]
};

/* ---------- Unsere Katzen ----------
   farbe: z.B. "black silver tabby (ns 22)"   geboren: "2021-04-10"
   titel: z.B. "IC, JW"   tests: z.B. "HCM, SMA, PKdef negativ (N/N)"
   vater / mutter: Namen der Eltern   fotos: weitere Bilder, z.B. ["jaspar-2.jpg", "jaspar-3.jpg"]
   text: ein paar Sätze zum Charakter, auf Deutsch und Englisch
   gruppe: "kater" (Zuchtkater), "kaetzin" (Zuchtkätzin), "kastrat" (kastriert / im Ruhestand)
   bild: Dateiname im Ordner img/ (leer = Platzhalter mit Logo)
*/
const KATZEN = [
  { name: "Hells Angel Alma del Fénix", ruf: "Hells Angel", gruppe: "kater", bild: "hells-angel.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Geordie di Chiaramaio Mai", ruf: "Geordie", gruppe: "kater", bild: "geordie.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Jaspar Alma del Fénix", ruf: "Jaspar", gruppe: "kater", bild: "jaspar.jpg",
    farbe: "", geboren: "", titel: "GIC NW22 JW", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },

  { name: "Bavinia Alma del Fénix", ruf: "Bavinia", gruppe: "kaetzin", bild: "bavinia.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Big Cool Cats Coco Loco", ruf: "Coco Loco", gruppe: "kaetzin", bild: "",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Jupiter Alma del Fénix", ruf: "Jupiter", gruppe: "kaetzin", bild: "jupiter.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Big Cool Cats Medusa", ruf: "Medusa", gruppe: "kaetzin", bild: "medusa.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Maleficent Alma del Fénix", ruf: "Maleficent", gruppe: "kaetzin", bild: "maleficent.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Nayeli Alma del Fénix", ruf: "Nayeli", gruppe: "kaetzin", bild: "",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Nova Alma del Fénix", ruf: "Nova", gruppe: "kaetzin", bild: "",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },


  { name: "Albarella v. Marquis'Zaro", ruf: "Albarella", gruppe: "kastrat", bild: "albarella.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Bella Rose Alma del Fénix", ruf: "Bella Rose", gruppe: "kastrat", bild: "bella-rose.jpg",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
  { name: "Diavolo Alma del Fénix", ruf: "Diavolo", gruppe: "kastrat", bild: "",
    farbe: "", geboren: "", titel: "", tests: "", vater: "", mutter: "", fotos: [], text: { de: "", en: "" } },
];

/* ---------- Würfe ----------
   status Wurf: "geplant", "aktuell", "vergangen"
   status Kitten: "frei", "reserviert", "vergeben"
   Datum im Format JJJJ-MM-TT
*/
const WUERFE = [
  {
    name: { de: "Wurf Mai 2024", en: "Litter May 2024" },
    status: "vergangen",
    geboren: "2024-05-08",
    mutter: "Big Cool Cats Galaxy",
    vater: "GIC NW22 Jaspar Alma del Fénix JW",
    bild: "kitten-2024.jpg",
    text: {
      de: "Ein Mädchen und drei Jungs, alle verschmust, aktiv und verspielt.",
      en: "One girl and three boys, all affectionate, active and playful."
    },
    kitten: [
      { name: "Kätzin", sex: "w", farbe: "", status: "vergeben" },
      { name: "Kater 1", sex: "m", farbe: "", status: "vergeben" },
      { name: "Kater 2", sex: "m", farbe: "", status: "vergeben" },
      { name: "Kater 3", sex: "m", farbe: "", status: "vergeben" }
    ]
  }
];

/* ---------- Galerie ---------- */
// Grosse Bilder für den Einstieg oben (nur Fotos mit hoher Auflösung, mind. ca. 2000 px breit)
const HERO = ["galerie-8.jpg", "kitten-2024.jpg", "galerie-9.jpg", "galerie-5.jpg", "galerie-3.jpg"];

const GALERIE = [
  "galerie-1.jpg", "galerie-2.jpg", "galerie-3.jpg", "galerie-4.jpg", "galerie-5.jpg",
  "galerie-6.jpg", "galerie-7.jpg", "galerie-8.jpg", "galerie-9.jpg", "kitten-2024.jpg"
];

/* ---------- Über mich ----------
   zitat: grosser Satz links. text: Absätze rechts (ein Eintrag = ein Absatz).
*/
const UEBER_MICH = {
  zitat: {
    de: "Aus zwei Katzen wurde eine Leidenschaft, und aus der Leidenschaft eine Familie.",
    en: "Two cats became a passion, and the passion became a family."
  },
  text: {
    de: [
      "Eigentlich wollte ich nur zwei Maine Coons. Zwei sanfte Riesen, die mein Leben teilen, mich morgens begrüssen und abends neben mir einschlafen. 2015 zogen DC, mein Dark Chocolate, und Untamo bei mir ein und haben mein Herz im Sturm erobert.",
      "Aus Liebe wurde Leidenschaft. Ich trat dem Maine Coon Club der Schweiz bei, reiste mit DC an internationale Ausstellungen und tauchte immer tiefer ein in die Welt dieser wunderbaren Rasse. Irgendwann wusste ich: Ich möchte selbst dazu beitragen, dass es gesunde, typvolle Maine Coons mit einem wunderbaren Wesen gibt.",
      "2016 kam Chiara v. Marquis'Zaro zu mir, meine erste Zuchtkätzin. Eine erfahrene Züchterin und ein erfahrener Züchter haben mich an die Hand genommen und mir so vieles beigebracht, wofür ich bis heute dankbar bin.",
      "Seit Herbst 2019 leben wir in unserem Haus in Romanshorn am Bodensee. Hier wachsen meine Kitten mitten im Familienleben auf, mit viel Platz, viel Nähe und noch mehr Liebe. Jedes einzelne begleite ich mit offenem Herzen, und wenn es in sein neues Zuhause zieht, geht ein kleines Stück von mir mit. Darum freue ich mich über jedes Miau aus der Ferne.",
      "Alma del Fénix ist eine registrierte und kontrollierte Zucht, Mitglied bei KECB, FFH und FIFe."
    ],
    en: [
      "All I really wanted was two Maine Coons. Two gentle giants to share my life, to greet me in the morning and fall asleep next to me at night. In 2015 DC, my Dark Chocolate, and Untamo moved in, and they stole my heart in no time.",
      "Love turned into passion. I joined the Swiss Maine Coon club, travelled to international cat shows with DC and fell deeper and deeper into the world of this wonderful breed. At some point I knew: I want to help bring healthy, typey Maine Coons with a wonderful nature into the world myself.",
      "In 2016 Chiara v. Marquis'Zaro came to me, my first breeding queen. Two experienced breeders, a woman and a man, took me by the hand and taught me so much, and I am grateful to them to this day.",
      "Since autumn 2019 we have lived in our house in Romanshorn on Lake Constance. Here my kittens grow up in the middle of family life, with lots of space, lots of closeness and even more love. I care for every single one with an open heart, and when one moves to its new home, a little piece of me goes with it. That is why every meow from afar means so much to me.",
      "Alma del Fénix is a registered and inspected cattery, member of KECB, FFH and FIFe."
    ]
  }
};

/* ---------- Häufige Fragen ---------- */
const FRAGEN = [
  { de: ["Kann ich die Kitten vorher besuchen?", "Ja, sogar unbedingt. Ein Kennenlernen bei uns ist Voraussetzung. Besuche sind nach der Grundimmunisierung möglich."],
    en: ["Can I visit the kittens beforehand?", "Yes, in fact a visit is required before adoption. Visits are possible after the basic vaccination."] },
  { de: ["Gebt ihr Kitten auch in Einzelhaltung ab?", "Nein. Maine Coons sind sehr sozial, darum ziehen unsere Kitten nur zu einer Partnerkatze oder zu zweit aus."],
    en: ["Do you place kittens as single cats?", "No. Maine Coons are very social, so our kittens only go to homes with a companion cat, or in pairs."] },
  { de: ["Was bekommt mein Kitten mit?", "Impfungen gegen Katzenschnupfen, Katzenseuche und Leukose, Mikrochip, Kastration, mehrfache Entwurmung. Ich bringe die Kitten persönlich in ihr neues Zuhause."],
    en: ["What does my kitten come with?", "Vaccinations against cat flu, feline distemper and leukosis, microchip, neutering, repeated deworming. I bring the kittens to their new home personally."] },
  { de: ["Sind die Kitten an den Alltag gewöhnt?", "Ja. Sie wachsen bei uns im Haus auf, sind stubenrein, sozialisiert und kennen die normalen Haushaltsgeräusche."],
    en: ["Are the kittens used to everyday life?", "Yes. They grow up in our home, are litter trained, socialised and used to normal household noises."] }
];

/* ---------- Ein Miau aus der Ferne ----------
   Grüsse und Fotos von vermittelten Katzen und ihren Familien.
   Neuster Eintrag zuoberst. Beispiel:
   { katze: "Luna", familie: "Familie Muster, Zürich", datum: "2026-11-02", bild: "luna-2026.jpg",
     text: { de: "Luna hat sich wunderbar eingelebt ...", en: "Luna has settled in wonderfully ..." } },
*/
const FAMILIE = [
];

/* ---------- Katzen, die ein neues Zuhause suchen (ausser Kitten aus Würfen) ----------
   Erscheinen unter "Zuhause gesucht", nicht bei "Unsere Katzen".
   art: "jung" (Jungtier) oder "erwachsen" (aus der Zucht genommen, kastriert)
   status: "frei" oder "reserviert". Beispiel:
   { name: "Muster Alma del Fénix", ruf: "Muster", art: "erwachsen", sex: "w", bild: "muster.jpg", farbe: "", geboren: "2021-04-10",
     status: "frei", text: { de: "Verschmust, sucht ein ruhiges Zuhause ...", en: "Cuddly, looking for a quiet home ..." } },
*/
const ABGABE = [
  { name: "Nevio Alma del Fénix", ruf: "Nevio", art: "jung", sex: "m", bild: "", farbe: "", geboren: "", tests: "", vater: "", mutter: "", fotos: [],
    status: "frei", text: { de: "Bruder von Nayeli und Nova, die als Nachwuchs bei uns geblieben sind.", en: "Brother of Nayeli and Nova, who stayed with us as our next generation." } },
  { name: "Neilo Alma del Fénix", ruf: "Neilo", art: "jung", sex: "m", bild: "", farbe: "", geboren: "", tests: "", vater: "", mutter: "", fotos: [],
    status: "frei", text: { de: "Bruder von Nayeli und Nova, die als Nachwuchs bei uns geblieben sind.", en: "Brother of Nayeli and Nova, who stayed with us as our next generation." } },
  { name: "Bijou Alma del Fénix", ruf: "Bijou", art: "erwachsen", sex: "w", bild: "bijou.jpg", farbe: "", geboren: "", tests: "", vater: "", mutter: "", fotos: [],
    status: "frei", text: { de: "", en: "" } },
  { name: "Big Cool Cats Futura", ruf: "Futura", art: "erwachsen", sex: "w", bild: "", farbe: "", geboren: "", tests: "", vater: "", mutter: "", fotos: [],
    status: "frei", text: { de: "", en: "" } },
  { name: "Libiana v. Marquis'Zaro", ruf: "Libiana", art: "erwachsen", sex: "w", bild: "", farbe: "", geboren: "", tests: "", vater: "", mutter: "", fotos: [],
    status: "frei", text: { de: "", en: "" } }
];

/* ---------- Spotlight Paws (Ausstellungen) ----------
   Neuster Eintrag zuoberst. Beispiel:
   { datum: "2026-10-12", ort: "Winterthur", katze: "Jaspar", ergebnis: "Best in Show", bild: "show-jaspar-2026.jpg",
     text: { de: "Ein unvergesslicher Tag ...", en: "An unforgettable day ..." } },
*/
const AUSSTELLUNGEN = [
];
