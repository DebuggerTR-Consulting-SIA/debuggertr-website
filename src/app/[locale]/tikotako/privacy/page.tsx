import type { Metadata } from "next";
import { localizedUrl } from "@/lib/i18n-routing";

const PATH = "/tikotako/privacy";
const CONTACT = "info@debuggertr.com";

type Section = { title: string; text?: string[]; list?: string[] };
type Policy = {
  title: string;
  description: string;
  date: string;
  intro: string;
  sections: Section[];
  contact: string;
};

const en: Policy = {
  title: "Tikotako Privacy Policy",
  description:
    "Tikotako, the letter writing game for children, does not collect, store or share any personal data.",
  date: "Effective date: 23 December 2026",
  intro:
    "Tikotako is a letter writing game for children aged 4 to 7. It is developed by DebuggerTR Consulting SIA.",
  sections: [
    {
      title: "In short",
      text: ["Tikotako does not collect, store or share any personal data."],
    },
    {
      title: "What we do not collect",
      list: [
        "We do not ask the child for a name, age, email address, photo, voice recording or location.",
        "There is no account and no sign-in.",
        "There are no ads, analytics or tracking tools.",
        "The app does not ask for access to the microphone, camera or location.",
      ],
    },
    {
      title: "Use of the internet",
      text: [
        "The app does not connect to the internet and works offline. Only the privacy link in the parent area opens this page in the device's browser, when a parent taps it.",
        "The \"Send the report by e-mail\" button in the parent area opens the usage report as a draft in the parent's own email app. The parent sends the email; the report never comes to us, and the app sends nothing by itself.",
      ],
    },
    {
      title: "Information kept on the device",
      text: [
        "The chosen language, the sound setting and the progress in the game (finished letters, collection, time of the next review) are kept on the device only. They are never sent to us.",
        "Up to four children can play on one device. The app knows each child only by an animal picture and a colour the child picks; it never asks for a name or an age. Each child has its own language, progress and usage times, and they too are kept on the device only.",
        "What a parent chooses to enter, the parent PIN and the email address for the report, also stays on the device only.",
        "So that the parent can see it, the app also keeps the usage times of the last 60 days on the device: minutes in the app, on each letter, in the games, in the zoo and in the room. Times older than 60 days are deleted.",
      ],
      list: [
        "The \"Reset progress\" button in the parent area deletes the progress of the chosen language.",
        "The bin next to a child in the parent area deletes that child with all its progress and usage times.",
        "Deleting the app deletes all of this information from the device.",
        "If iCloud Backup is on for your iPhone or iPad, Apple may include this information in your own private backup. We have no access to it.",
      ],
    },
    {
      title: "Children's privacy",
      text: [
        "The app is made for children. We do not collect data from children, knowingly or unknowingly. Every link that leaves the app is behind a parental gate.",
      ],
    },
    {
      title: "Changes",
      text: [
        "If this policy changes, we will publish the new text on this page with a new date.",
      ],
    },
  ],
  contact: "Contact",
};

const tr: Policy = {
  title: "Tikotako Gizlilik Politikası",
  description:
    "Çocuklar için harf yazma oyunu Tikotako hiçbir kişisel veri toplamaz, saklamaz ve paylaşmaz.",
  date: "Yürürlük tarihi: 23 Aralık 2026",
  intro:
    "Tikotako, 4–7 yaş çocuklar için bir harf yazma oyunudur. DebuggerTR Consulting SIA tarafından geliştirilir.",
  sections: [
    {
      title: "Kısaca",
      text: ["Tikotako hiçbir kişisel veri toplamaz, saklamaz ve paylaşmaz."],
    },
    {
      title: "Ne toplamıyoruz",
      list: [
        "Çocuktan ad, yaş, e-posta, fotoğraf, ses kaydı veya konum istemiyoruz.",
        "Hesap açılmaz, giriş yapılmaz.",
        "Reklam, analiz veya izleme aracı yoktur.",
        "Mikrofon, kamera ve konum izni istenmez.",
      ],
    },
    {
      title: "İnternet kullanımı",
      text: [
        "Uygulama internete bağlanmaz ve çevrimdışı çalışır. Yalnızca veli alanındaki gizlilik bağlantısı, veli dokunduğunda bu sayfayı cihazın tarayıcısında açar.",
        "Veli alanındaki \"Raporu e-postayla gönder\" düğmesi, kullanım raporunu velinin kendi e-posta uygulamasında hazır bir taslak olarak açar. E-postayı veli gönderir; rapor bize gelmez, uygulama kendi başına hiçbir şey göndermez.",
      ],
    },
    {
      title: "Cihazda tutulan bilgiler",
      text: [
        "Seçilen dil, ses ayarı ve oyundaki ilerleme (bitirilen harfler, koleksiyon, tekrar zamanı) yalnızca cihazda tutulur. Bize gönderilmez.",
        "Bir cihazda en fazla dört çocuk oynayabilir. Uygulama her çocuğu yalnızca çocuğun seçtiği bir hayvan resmi ve bir renkle tanır; adını veya yaşını asla sormaz. Her çocuğun dili, ilerlemesi ve kullanım süreleri ayrıdır ve bunlar da yalnızca cihazda tutulur.",
        "Velinin isteğe bağlı olarak girdiği veli şifresi ve rapor e-posta adresi de yalnızca cihazda kalır.",
        "Velinin görebilmesi için uygulama, son 60 günün kullanım sürelerini de cihazda tutar: uygulamada, her harfte, oyunlarda, hayvanat bahçesinde ve odada geçen dakikalar. Bu süreler 60 günden eski olunca silinir.",
      ],
      list: [
        "Veli alanındaki \"İlerlemeyi sıfırla\" düğmesi, seçili dilin ilerlemesini siler.",
        "Veli alanında bir çocuğun yanındaki çöp kutusu, o çocuğu tüm ilerlemesi ve kullanım süreleriyle birlikte siler.",
        "Uygulamayı silmek, cihazdaki tüm bilgileri siler.",
        "iPhone ve iPad'de cihazınızın iCloud yedeği açıksa, Apple bu bilgileri sizin kişisel yedeğinize ekleyebilir. Bu yedeğe erişimimiz yoktur.",
      ],
    },
    {
      title: "Çocukların gizliliği",
      text: [
        "Uygulama çocuklar için tasarlandı. Çocuklardan bilerek veya bilmeyerek veri toplamayız. Uygulama dışına açılan her bağlantı veli kilidinin arkasındadır.",
      ],
    },
    {
      title: "Değişiklikler",
      text: [
        "Bu politika değişirse yeni metni bu sayfada, yeni tarihle yayımlarız.",
      ],
    },
  ],
  contact: "İletişim",
};

// The app speaks Turkish and English; other site languages show the English text.
const isTurkish = (locale: string) => locale === "tr";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const turkish = isTurkish((await params).locale);
  const policy = turkish ? tr : en;
  const url = localizedUrl(turkish ? "tr" : "en", PATH);
  return {
    title: policy.title,
    description: policy.description,
    alternates: {
      canonical: url,
      languages: {
        en: localizedUrl("en", PATH),
        tr: localizedUrl("tr", PATH),
        "x-default": localizedUrl("en", PATH),
      },
    },
    openGraph: { title: policy.title, description: policy.description, url },
  };
}

export default async function TikotakoPrivacyPage({ params }: Props) {
  const turkish = isTurkish((await params).locale);
  const policy = turkish ? tr : en;
  return (
    <article lang={turkish ? "tr" : "en"}>
      <header className="pt-32 pb-12 bg-gradient-to-br from-dark via-dark-light to-primary-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            {policy.title}
          </h1>
          <p className="text-white/70">{policy.date}</p>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-text leading-relaxed">
        <p>{policy.intro}</p>
        {policy.sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.text?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.list && (
              <ul className="list-disc pl-6 space-y-2">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">{policy.contact}</h2>
          <p>
            DebuggerTR Consulting SIA
            <br />
            <a href={`mailto:${CONTACT}`} className="text-primary underline">
              {CONTACT}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
