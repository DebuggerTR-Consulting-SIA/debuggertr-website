import type { Locale } from "@/messages";

/** The pictures of the app that the page shows, in this order. */
export const SHOTS = ["words", "park", "sums", "map", "zoo", "garden"] as const;
type Text = { title: string; text: string };

export interface TikotakoText {
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  soon: string;
  onAppStore: string;
  onPlay: string;
  letter: { label: string; invite: string; praise: string; again: string };
  stepsTitle: string;
  steps: [Text, Text, Text];
  moreTitle: string;
  shots: Record<(typeof SHOTS)[number], Text>;
  languagesTitle: string;
  languagesText: string;
  parentsTitle: string;
  parents: Text[];
  privacy: string;
  supportTitle: string;
  supportText: string;
}

export const content: Record<Locale, TikotakoText> = {
  tr: {
    metaTitle: "Tikotako: Çocuklar için harf yazma oyunu",
    description:
      "Tikotako, 4–7 yaş çocukların harfleri yazarak öğrendiği bir oyundur. Her yönerge sesli, 13 dil, reklamsız ve internetsiz.",
    title: "Çocuğunuz harfleri yazarak öğrenir",
    intro:
      "Tikotako, 4–7 yaş çocuklar için bir harf yazma oyunudur. Okuma bilmek gerekmez: her yönerge sesli.",
    soon: "Yakında App Store ve Google Play'de, ücretsiz.",
    onAppStore: "App Store'dan indir",
    onPlay: "Google Play'den indir",
    letter: {
      label: "Üzerine çizilebilen küçük a harfi",
      invite: "Şimdi sen yaz!",
      praise: "Çok güzel!",
      again: "Yeniden yaz",
    },
    stepsTitle: "Bir harf nasıl öğrenilir?",
    steps: [
      { title: "Önce izle", text: "Uygulama harfin doğru yazılışını gösterir." },
      { title: "Sonra takip et", text: "Noktalar ve oklar parmağa yol gösterir." },
      {
        title: "Şimdi sen yaz",
        text: "Çocuk kendi çizgisini olduğu gibi görür. Yanlış olursa ceza yok: doğrusu gösterilir ve harf yeniden yazılır.",
      },
    ],
    moreTitle: "Öğrenilen her harf yeni bir kapı açar",
    shots: {
      words: { title: "Resimli kelimeler", text: "Her harfle dört kelime gelir. Çocuk resme dokunur, kelimeyi duyar." },
      park: { title: "Harfli düşünme oyunları", text: "Arabalar doğru sırayla yola çıkınca kelime tamamlanır." },
      sums: { title: "Sayılar ülkesi", text: "Rakam yazma, sayma, toplama, çıkarma, örüntüler ve abaküs." },
      map: { title: "Harf yolu", text: "Harfler bir yol boyunca sırayla açılır. Açılan harf geri alınmaz." },
      zoo: { title: "3D hayvanat bahçesi", text: "Öğrenilen kelimelerdeki hayvanlar burada yaşar ve kendini anlatır." },
      garden: { title: "Kendi bahçesi", text: "Oyunlarda kazanılan yıldızlarla hayvan ve eşya alınır. Gerçek para yoktur." },
    },
    languagesTitle: "13 dilde harfler",
    languagesText:
      "Her dilin kendi alfabesi, kelimeleri ve anlatıcı sesi var. Uygulama telefonun dilinde açılır; veli dili değiştirebilir, her dilin ilerlemesi ayrı tutulur.",
    parentsTitle: "Veliler için",
    parents: [
      { title: "İnternetsiz çalışır", text: "Uygulama internete bağlanmaz. Yolda da, uçakta da oynanır." },
      { title: "Reklam ve satın alma yok", text: "Uygulamada reklam ve uygulama içi satın alma bulunmaz." },
      { title: "Veri toplanmaz", text: "Hesap, ad veya yaş sorulmaz. Çocuğun sesi kaydedilmez. İlerleme yalnız cihazda kalır." },
      { title: "Veli alanı", text: "Hangi harfin ne kadar bilindiği ve kullanım süreleri, veli kilidinin arkasında görünür." },
    ],
    privacy: "Gizlilik politikasını oku",
    supportTitle: "Bir sorunuz mu var?",
    supportText: "Soru, öneri ve hata bildirimleri için bize yazın:",
  },
  en: {
    metaTitle: "Tikotako: Letter writing game for children",
    description:
      "Tikotako is a game in which children aged 4 to 7 learn letters by writing them. Every instruction is spoken, 13 languages, no ads, no internet.",
    title: "Children learn letters by writing them",
    intro:
      "Tikotako is a letter writing game for children aged 4 to 7. They do not need to read: every instruction is spoken.",
    soon: "Coming soon to the App Store and Google Play, for free.",
    onAppStore: "Download on the App Store",
    onPlay: "Get it on Google Play",
    letter: {
      label: "The small letter a, to be written on",
      invite: "Now you write!",
      praise: "Beautiful!",
      again: "Write again",
    },
    stepsTitle: "How a letter is learned",
    steps: [
      { title: "Watch first", text: "The app shows how the letter is written." },
      { title: "Then follow", text: "Dots and arrows guide the finger." },
      {
        title: "Now you write",
        text: "Children see their own line exactly as they drew it. Mistakes are never punished: the app shows the right way and they write the letter again.",
      },
    ],
    moreTitle: "Every letter opens something new",
    shots: {
      words: { title: "Words with pictures", text: "Each letter brings four words. Tap a picture to hear its word." },
      park: { title: "Thinking games with letters", text: "When the cars drive off in the right order, they make a word." },
      sums: { title: "Number land", text: "Writing numbers, counting, adding, taking away, patterns and the abacus." },
      map: { title: "The letter path", text: "Letters open one after the other. A letter that is open stays open." },
      zoo: { title: "A 3D zoo", text: "The animals from the learned words live here and tell about themselves." },
      garden: { title: "A garden of their own", text: "Stars won in the games buy animals and things. Real money is never used." },
    },
    languagesTitle: "Letters in 13 languages",
    languagesText:
      "Each language has its own alphabet, words and narrator. The app opens in the language of the phone; parents can change it, and each language keeps its own progress.",
    parentsTitle: "For parents",
    parents: [
      { title: "Works without internet", text: "The app does not connect to the internet, so it also works in the car or on a plane." },
      { title: "No ads, no purchases", text: "There are no ads and no in-app purchases." },
      { title: "No data collected", text: "No account, no name, no age. The child's voice is not recorded. Progress stays on the device." },
      { title: "Parent area", text: "Behind a parental gate you see how well each letter is known and how long the app was used." },
    ],
    privacy: "Read the privacy policy",
    supportTitle: "Do you have a question?",
    supportText: "Write to us with questions, ideas or problems:",
  },
  lv: {
    metaTitle: "Tikotako: burtu rakstīšanas spēle bērniem",
    description:
      "Tikotako ir spēle, kurā 4–7 gadus veci bērni mācās burtus, tos rakstot. Visi norādījumi ir ierunāti, 13 valodas, bez reklāmām un bez interneta.",
    title: "Bērni mācās burtus, tos rakstot",
    intro:
      "Tikotako ir burtu rakstīšanas spēle bērniem no 4 līdz 7 gadiem. Lasīt nav jāprot: visi norādījumi ir ierunāti.",
    soon: "Drīzumā App Store un Google Play, bez maksas.",
    onAppStore: "Lejupielādēt no App Store",
    onPlay: "Lejupielādēt no Google Play",
    letter: {
      label: "Mazais burts a, ko var uzrakstīt",
      invite: "Tagad raksti tu!",
      praise: "Skaisti!",
      again: "Rakstīt vēlreiz",
    },
    stepsTitle: "Kā iemācās burtu",
    steps: [
      { title: "Vispirms skaties", text: "Lietotne parāda, kā burtu raksta." },
      { title: "Tad seko", text: "Punktiņi un bultiņas vada pirkstu." },
      {
        title: "Tagad raksti tu",
        text: "Bērns redz savu līniju tieši tādu, kādu uzvilka. Par kļūdām nesoda: lietotne parāda pareizo ceļu, un burtu raksta vēlreiz.",
      },
    ],
    moreTitle: "Katrs burts atver ko jaunu",
    shots: {
      words: { title: "Vārdi ar attēliem", text: "Katram burtam ir četri vārdi. Pieskaries attēlam, un vārds izskan." },
      park: { title: "Domāšanas spēles ar burtiem", text: "Kad mašīnas izbrauc pareizā secībā, tās izveido vārdu." },
      sums: { title: "Skaitļu zeme", text: "Ciparu rakstīšana, skaitīšana, saskaitīšana, atņemšana, raksti un abaks." },
      map: { title: "Burtu ceļš", text: "Burti atveras cits pēc cita. Atvērts burts paliek atvērts." },
      zoo: { title: "3D zoodārzs", text: "Šeit dzīvo dzīvnieki no iemācītajiem vārdiem un stāsta par sevi." },
      garden: { title: "Savs dārzs", text: "Par spēlēs nopelnītajām zvaigznēm iegūst dzīvniekus un lietas. Īstu naudu neizmanto." },
    },
    languagesTitle: "Burti 13 valodās",
    languagesText:
      "Katrai valodai ir savs alfabēts, vārdi un stāstītāja balss. Lietotne atveras tālruņa valodā; vecāki to var mainīt, un katrai valodai ir savs progress.",
    parentsTitle: "Vecākiem",
    parents: [
      { title: "Darbojas bez interneta", text: "Lietotne nepieslēdzas internetam, tāpēc to var lietot arī ceļā un lidmašīnā." },
      { title: "Bez reklāmām un pirkumiem", text: "Lietotnē nav reklāmu un nav pirkumu." },
      { title: "Dati netiek vākti", text: "Nav konta, neprasām vārdu vai vecumu. Bērna balss netiek ierakstīta. Progress paliek ierīcē." },
      { title: "Vecāku sadaļa", text: "Aiz vecāku slēdzenes redzams, cik labi bērns zina katru burtu un cik ilgi lietotne izmantota." },
    ],
    privacy: "Lasīt privātuma politiku",
    supportTitle: "Vai jums ir jautājums?",
    supportText: "Rakstiet mums par jautājumiem, idejām vai problēmām:",
  },
  de: {
    metaTitle: "Tikotako: Buchstaben schreiben lernen für Kinder",
    description:
      "Tikotako ist ein Spiel, in dem Kinder von 4 bis 7 Jahren Buchstaben durch Schreiben lernen. Jede Anleitung wird gesprochen, 13 Sprachen, ohne Werbung, ohne Internet.",
    title: "Kinder lernen Buchstaben, indem sie sie schreiben",
    intro:
      "Tikotako ist ein Schreiblernspiel für Kinder von 4 bis 7 Jahren. Lesen muss dafür niemand können: Jede Anleitung wird gesprochen.",
    soon: "Bald kostenlos im App Store und bei Google Play.",
    onAppStore: "Im App Store laden",
    onPlay: "Bei Google Play laden",
    letter: {
      label: "Der kleine Buchstabe a zum Nachschreiben",
      invite: "Jetzt schreibst du!",
      praise: "Wunderschön!",
      again: "Noch einmal",
    },
    stepsTitle: "So lernt man einen Buchstaben",
    steps: [
      { title: "Zuerst zuschauen", text: "Die App zeigt, wie der Buchstabe geschrieben wird." },
      { title: "Dann nachfahren", text: "Punkte und Pfeile führen den Finger." },
      {
        title: "Jetzt schreibst du",
        text: "Das Kind sieht seine eigene Linie genau so, wie es sie gezogen hat. Fehler werden nie bestraft: Die App zeigt den richtigen Weg, und der Buchstabe wird noch einmal geschrieben.",
      },
    ],
    moreTitle: "Jeder Buchstabe öffnet etwas Neues",
    shots: {
      words: { title: "Wörter mit Bildern", text: "Zu jedem Buchstaben gehören vier Wörter. Ein Tipp auf das Bild, und das Wort erklingt." },
      park: { title: "Denkspiele mit Buchstaben", text: "Fahren die Autos in der richtigen Reihenfolge los, entsteht ein Wort." },
      sums: { title: "Zahlenland", text: "Ziffern schreiben, zählen, plus, minus, Muster und der Abakus." },
      map: { title: "Der Buchstabenweg", text: "Die Buchstaben öffnen sich nacheinander. Was offen ist, bleibt offen." },
      zoo: { title: "Ein 3D-Zoo", text: "Hier leben die Tiere aus den gelernten Wörtern und erzählen von sich." },
      garden: { title: "Ein eigener Garten", text: "Für Sterne aus den Spielen gibt es Tiere und Dinge. Echtes Geld wird nie verwendet." },
    },
    languagesTitle: "Buchstaben in 13 Sprachen",
    languagesText:
      "Jede Sprache hat ihr eigenes Alphabet, eigene Wörter und eine eigene Erzählstimme. Die App startet in der Sprache des Handys; Eltern können sie ändern, und jede Sprache hat ihren eigenen Fortschritt.",
    parentsTitle: "Für Eltern",
    parents: [
      { title: "Funktioniert ohne Internet", text: "Die App verbindet sich nicht mit dem Internet und läuft auch im Auto oder im Flugzeug." },
      { title: "Keine Werbung, keine Käufe", text: "Es gibt keine Werbung und keine In-App-Käufe." },
      { title: "Keine Datensammlung", text: "Kein Konto, kein Name, kein Alter. Die Stimme des Kindes wird nicht aufgenommen. Der Fortschritt bleibt auf dem Gerät." },
      { title: "Elternbereich", text: "Hinter einer Kindersicherung sehen Sie, wie gut jeder Buchstabe sitzt und wie lange die App benutzt wurde." },
    ],
    privacy: "Datenschutzerklärung lesen",
    supportTitle: "Haben Sie eine Frage?",
    supportText: "Schreiben Sie uns bei Fragen, Ideen oder Problemen:",
  },
};

/** A letter that is taught in the language, and the language in its own words. */
export const LANGUAGES: [string, string][] = [
  ["ğ", "Türkçe"],
  ["w", "English"],
  ["ř", "Čeština"],
  ["ķ", "Latviešu"],
  ["ж", "Русский"],
  ["ơ", "Tiếng Việt"],
  ["Ö", "Deutsch"],
  ["ê", "Français"],
  ["ñ", "Español"],
  ["ç", "Português"],
  ["z", "Italiano"],
  ["ł", "Polski"],
  ["ї", "Українська"],
];
