import type { Locale } from "@/messages";

type Text = { title: string; text: string };

export interface FinansText {
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  visit: string;
  soon: string;
  home: string;
  /** Bills, invoices, accountant: in the order of `PARTS` in page.tsx. */
  parts: [Text, Text, Text];
  price: Text;
  safe: Text;
  privacy: string;
  question: string;
}

export const content: Record<Locale, FinansText> = {
  en: {
    metaTitle: "Adisora Finans: invoices, bills and bank for small companies",
    description:
      "Adisora Finans shows a small company its money on one screen, keeps the bill on every payment and gives the accountant one package. €10 a month for two people.",
    title: "A small company's money on one screen",
    intro:
      "Adisora Finans is our finance app for small companies. It shows what is in the bank, who owes you and what you have to pay.",
    visit: "Visit finans.adisora.com",
    soon: "In testing now, for iPhone, iPad, Android and the browser.",
    home: "The home page of the app: the balance of all accounts, what customers owe and what has to be paid",
    parts: [
      {
        title: "Every payment finds its bill",
        text: "Revolut Business connects directly, Swedbank statements come as a file. You pick a payment and add its bill with a photo.",
      },
      {
        title: "Invoices and quotes",
        text: "You write them with your own logo and share them as a PDF. An accepted quote becomes an invoice.",
      },
      {
        title: "One package for the accountant",
        text: "It holds all documents, every payment with its bill and a list of what is still missing.",
      },
    ],
    price: {
      title: "€10 a month for a company with two people",
      text: "Every further person adds €10 a month. Prices without VAT.",
    },
    safe: {
      title: "The bank connection only reads",
      text: "It can never send money. Invoices, bills and bank movements are stored in the European Union.",
    },
    privacy: "Read the privacy policy",
    question: "Questions about Adisora Finans:",
  },
  tr: {
    metaTitle: "Adisora Finans: küçük şirketler için fatura, ödeme ve banka",
    description:
      "Adisora Finans küçük bir şirkete parasını tek ekranda gösterir, her ödemenin faturasını yanında tutar ve muhasebeciye tek paket verir. İki kişi için ayda 10 €.",
    title: "Küçük bir şirketin parası tek ekranda",
    intro:
      "Adisora Finans, küçük şirketler için geliştirdiğimiz finans uygulamasıdır. Bankada ne olduğunu, kimin size borçlu olduğunu ve ne ödeyeceğinizi gösterir.",
    visit: "finans.adisora.com'a git",
    soon: "Şu an testte: iPhone, iPad, Android ve tarayıcı.",
    home: "Uygulamanın ana sayfası: bütün hesapların bakiyesi, müşterilerin borcu ve ödenecekler",
    parts: [
      {
        title: "Her ödeme faturasını bulur",
        text: "Revolut Business doğrudan bağlanır, Swedbank ekstresi dosya olarak yüklenir. Ödemeyi seçer, faturasını fotoğrafla eklersiniz.",
      },
      {
        title: "Fatura ve teklif",
        text: "Kendi logonuzla yazar, PDF olarak paylaşırsınız. Kabul edilen teklif faturaya dönüşür.",
      },
      {
        title: "Muhasebeciye tek paket",
        text: "Bütün belgeler, faturasıyla birlikte her ödeme ve hâlâ eksik olanların listesi içindedir.",
      },
    ],
    price: {
      title: "İki kişilik bir şirket için ayda 10 €",
      text: "Sonraki her kişi ayda 10 € ekler. Fiyatlara KDV dahil değildir.",
    },
    safe: {
      title: "Banka bağlantısı yalnız okur",
      text: "Asla para gönderemez. Faturalar, giderler ve banka hareketleri Avrupa Birliği'nde saklanır.",
    },
    privacy: "Gizlilik politikasını oku",
    question: "Adisora Finans hakkında sorularınız için:",
  },
  lv: {
    metaTitle: "Adisora Finans: rēķini, maksājumi un banka maziem uzņēmumiem",
    description:
      "Adisora Finans parāda mazam uzņēmumam tā naudu vienā ekrānā, glabā rēķinu pie katra maksājuma un dod grāmatvedim vienu paketi. 10 € mēnesī diviem cilvēkiem.",
    title: "Maza uzņēmuma nauda vienā ekrānā",
    intro:
      "Adisora Finans ir mūsu finanšu lietotne maziem uzņēmumiem. Tā parāda, cik ir bankā, kas jums ir parādā un kas jums jāmaksā.",
    visit: "Atvērt finans.adisora.com",
    soon: "Pašlaik tiek testēts: iPhone, iPad, Android un pārlūks.",
    home: "Lietotnes sākumlapa: visu kontu atlikums, klientu parādi un gaidāmie maksājumi",
    parts: [
      {
        title: "Katrs maksājums atrod savu rēķinu",
        text: "Revolut Business pieslēdzas tieši, Swedbank konta izrakstus ielādē kā failu. Izvēlaties maksājumu un pievienojat rēķinu ar foto.",
      },
      {
        title: "Rēķini un piedāvājumi",
        text: "Rakstāt tos ar savu logotipu un kopīgojat kā PDF. Pieņemts piedāvājums kļūst par rēķinu.",
      },
      {
        title: "Viena pakete grāmatvedim",
        text: "Tajā ir visi dokumenti, katrs maksājums ar savu rēķinu un saraksts ar to, kā vēl trūkst.",
      },
    ],
    price: {
      title: "10 € mēnesī uzņēmumam ar diviem cilvēkiem",
      text: "Katrs nākamais cilvēks pievieno 10 € mēnesī. Cenas bez PVN.",
    },
    safe: {
      title: "Savienojums ar banku tikai nolasa",
      text: "Tas nekad nevar nosūtīt naudu. Rēķini, izdevumi un bankas darījumi glabājas Eiropas Savienībā.",
    },
    privacy: "Lasīt privātuma politiku (angļu valodā)",
    question: "Jautājumi par Adisora Finans:",
  },
  de: {
    metaTitle: "Adisora Finans: Rechnungen, Belege und Bank für kleine Firmen",
    description:
      "Adisora Finans zeigt einer kleinen Firma ihr Geld auf einem Bildschirm, hält zu jeder Zahlung den Beleg bereit und gibt der Buchhaltung ein einziges Paket. 10 € im Monat für zwei Personen.",
    title: "Das Geld einer kleinen Firma auf einem Bildschirm",
    intro:
      "Adisora Finans ist unsere Finanz-App für kleine Firmen. Sie zeigt, was auf der Bank liegt, wer Ihnen Geld schuldet und was Sie zahlen müssen.",
    visit: "finans.adisora.com öffnen",
    soon: "Zurzeit im Test: iPhone, iPad, Android und Browser.",
    home: "Die Startseite der App: der Stand aller Konten, offene Rechnungen und anstehende Zahlungen",
    parts: [
      {
        title: "Jede Zahlung findet ihren Beleg",
        text: "Revolut Business wird direkt verbunden, Auszüge der Swedbank laden Sie als Datei. Sie wählen eine Zahlung und fügen den Beleg per Foto hinzu.",
      },
      {
        title: "Rechnungen und Angebote",
        text: "Sie schreiben sie mit Ihrem Logo und teilen sie als PDF. Aus einem angenommenen Angebot wird eine Rechnung.",
      },
      {
        title: "Ein Paket für die Buchhaltung",
        text: "Es enthält alle Dokumente, jede Zahlung mit ihrem Beleg und eine Liste dessen, was noch fehlt.",
      },
    ],
    price: {
      title: "10 € im Monat für eine Firma mit zwei Personen",
      text: "Jede weitere Person kostet 10 € im Monat. Preise ohne Mehrwertsteuer.",
    },
    safe: {
      title: "Die Bankverbindung liest nur",
      text: "Sie kann niemals Geld senden. Rechnungen, Belege und Bankbewegungen liegen in der Europäischen Union.",
    },
    privacy: "Datenschutzerklärung lesen (auf Englisch)",
    question: "Fragen zu Adisora Finans:",
  },
};
