import type { Metadata } from "next";
import Image from "next/image";
import { IBM_Plex_Sans } from "next/font/google";
import { BreadcrumbJsonLd } from "@/components/SEO/JsonLd";
import { alternatesFor, localizedUrl } from "@/lib/i18n-routing";
import type { Locale } from "@/messages";
import { content } from "./content";

const PATH = "/products/adisora-finans";
/** The product's own site: it carries the price, the privacy policy and, later, the store links. */
const SITE = "https://finans.adisora.com";
const CONTACT = "debuggertr@gmail.com";
const PARTS = [
  { name: "bills", height: 994 },
  { name: "invoice", height: 701 },
  { name: "accountant", height: 593 },
];

// The typeface of the app.
const plex = IBM_Plex_Sans({ weight: ["400", "600"], subsets: ["latin", "latin-ext"] });

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = (await params).locale as Locale;
  const t = content[l];
  const image = `/images/adisora-finans/og-${l === "de" ? "en" : l}.jpg`;
  return {
    title: t.metaTitle,
    description: t.description,
    alternates: alternatesFor(l, PATH),
    openGraph: {
      title: t.metaTitle,
      description: t.description,
      url: localizedUrl(l, PATH),
      images: [{ url: image, width: 1200, height: 630, alt: "Adisora Finans" }],
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.description, images: [image] },
  };
}

export default async function AdisoraFinansPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = content[locale];
  // The app speaks English and Turkish.
  const shots = `/images/adisora-finans/${locale === "tr" ? "tr" : "en"}`;
  const site = SITE + (locale === "tr" || locale === "lv" ? `/${locale}` : "");
  const privacy = SITE + (locale === "tr" ? "/tr/privacy" : "/privacy");

  return (
    <div className={`${plex.className} text-[#0F2A25]`}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: localizedUrl(locale, "/") },
          { name: "Adisora Finans", url: localizedUrl(locale, PATH) },
        ]}
      />

      <section className="overflow-hidden bg-[#002C26] pt-28 text-white lg:pt-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_400px] lg:gap-20 lg:px-8">
          <div className="lg:pt-14 lg:pb-28">
            <p className="flex items-center gap-3 text-xl font-semibold">
              <svg width={33} height={30} viewBox="0 0 395 362" aria-hidden="true">
                <path d="M0 362 152 0h92l151 362h-93L199 112 97 362Z" fill="#fff" />
                <path d="M172 224h72l32 82H145Z" fill="#FF7A1A" />
              </svg>
              Adisora Finans
            </p>
            <h1 className="mt-8 max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              {t.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#D6E4DF]">{t.intro}</p>
            <a
              href={site}
              className="mt-9 inline-block rounded-lg bg-white px-6 py-3.5 text-lg font-semibold text-[#002C26] hover:bg-[#EEF6F2] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.visit}
            </a>
            <p className="mt-4 text-[#B9CCC6]">{t.soon}</p>
          </div>
          {/* The page's lower edge cuts the phone, as it goes on below the screen */}
          <div className="mx-auto max-h-[560px] w-full max-w-[400px] rounded-t-[44px] bg-[#0B1614] px-2.5 pt-2.5 ring-2 ring-white/20 lg:max-h-[640px]">
            <Image
              src={`${shots}-home.webp`}
              alt={t.home}
              width={900}
              height={1745}
              priority
              sizes="400px"
              className="h-auto w-full rounded-t-[34px]"
            />
          </div>
        </div>
      </section>

      <section className="relative bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {t.parts.map((part, i) => (
            <article key={part.title} className="row-span-3 mb-10 grid grid-rows-subgrid gap-y-3 lg:mb-0">
              <h2 className="text-2xl font-semibold tracking-tight">{part.title}</h2>
              <p className="text-lg leading-relaxed text-[#51655F]">{part.text}</p>
              <Image
                src={`${shots}-${PARTS[i].name}.webp`}
                alt=""
                width={1000}
                height={PARTS[i].height}
                sizes="(min-width: 1024px) 400px, 100vw"
                className="mt-4 h-auto w-full max-w-lg rounded-xl ring-1 ring-[#D9E3DF]"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#EEF6F2] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <h2 className="max-w-md text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{t.price.title}</h2>
            <p className="mt-4 text-lg text-[#51655F]">{t.price.text}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{t.safe.title}</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#51655F]">{t.safe.text}</p>
            <p className="mt-6 text-lg">
              <a href={privacy} className="font-semibold text-[#00593F] underline underline-offset-4">
                {t.privacy}
              </a>
            </p>
            <p className="mt-3 text-lg text-[#51655F]">
              {t.question}{" "}
              <a href={`mailto:${CONTACT}`} className="font-semibold text-[#00593F] underline underline-offset-4">
                {CONTACT}
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
