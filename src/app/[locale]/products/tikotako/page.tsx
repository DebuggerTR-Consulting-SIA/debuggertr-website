import type { Metadata } from "next";
import Image from "next/image";
import { Andika } from "next/font/google";
import { BreadcrumbJsonLd, SoftwareApplicationJsonLd } from "@/components/SEO/JsonLd";
import { alternatesFor, localeHref, localizedUrl } from "@/lib/i18n-routing";
import type { Locale } from "@/messages";
import { content, LANGUAGES, SHOTS } from "./content";
import { LETTER, STROKES } from "./letter";
import TraceLetter from "./TraceLetter";

const PATH = "/products/tikotako";
const CONTACT = "info@debuggertr.com";

// Set `live` when the store shows the app: until then its link is a dead end.
const APP_STORE = { url: "https://apps.apple.com/app/id6849916088", live: false };
const PLAY = {
  url: "https://play.google.com/store/apps/details?id=com.debuggertr.tikotako",
  live: false,
};

// Made for people who learn to read, and one of the two typefaces of the app.
const andika = Andika({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext", "vietnamese"],
});

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = (await params).locale as Locale;
  const t = content[l];
  return {
    title: t.metaTitle,
    description: t.description,
    alternates: alternatesFor(l, PATH),
    openGraph: {
      title: t.metaTitle,
      description: t.description,
      url: localizedUrl(l, PATH),
      images: [{ url: "/images/tikotako/og.png", width: 1200, height: 630, alt: "Tikotako" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.metaTitle,
      description: t.description,
      images: ["/images/tikotako/og.png"],
    },
  };
}

/** What one sees of the letter in each of the three steps. */
function StepLetter({ step }: { step: number }) {
  return (
    <svg viewBox="4 4 92 92" aria-hidden="true" className="w-28 shrink-0 sm:w-44">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={LETTER} stroke="#1F2A44" strokeWidth={26} />
        <path d={LETTER} stroke="#FFFFFF" strokeWidth={23} />
        {step === 0 && <path d={LETTER} stroke="#FF7A6B" strokeWidth={5} />}
        {step === 1 && <path d={LETTER} stroke="#1F2A44" strokeWidth={2} strokeDasharray="0.1 5" />}
        {step === 2 && (
          <path
            d="M74 27C62 16 45 15 33 25S18 45 21 58s14 24 29 24 25-10 29-24M82 20c-3 14 1 26-1 38s1 17-1 24"
            stroke="#1F2A44"
            strokeWidth={6}
          />
        )}
      </g>
      {step === 1 &&
        STROKES.map(([[x, y]], i) => (
          <g key={i}>
            <circle cx={x} cy={i ? y - 1 : y} r={5} fill="#F5C400" stroke="#1F2A44" strokeWidth={0.8} />
            <text x={x} y={(i ? y - 1 : y) + 2.2} textAnchor="middle" fontSize={6.5} fill="#1F2A44">
              {i + 1}
            </text>
          </g>
        ))}
    </svg>
  );
}

export default async function TikotakoPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = content[locale];
  const shots = locale === "tr" ? "tr" : "en";
  const stores = [
    { ...APP_STORE, label: t.onAppStore },
    { ...PLAY, label: t.onPlay },
  ].filter((store) => store.live);

  return (
    <div className={`${andika.className} text-[#1F2A44]`}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: localizedUrl(locale, "/") },
          { name: "Tikotako", url: localizedUrl(locale, PATH) },
        ]}
      />
      <SoftwareApplicationJsonLd
        name="Tikotako"
        description={t.description}
        url={localizedUrl(locale, PATH)}
        downloadUrls={stores.map((store) => store.url)}
        category="EducationalApplication"
        operatingSystem="iOS, Android"
      />

      {/* The letter to write */}
      <section className="relative overflow-hidden bg-[#1D6FAE] pt-28 lg:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:gap-16 lg:px-8">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element -- an SVG needs no resizing */}
            <img src="/images/tikotako/logo.svg" alt="Tikotako" width={2576} height={591} className="h-auto w-64 sm:w-80" />
            <h1 className="mt-8 max-w-xl text-balance text-4xl font-bold leading-tight text-white sm:text-5xl">
              {t.title}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white">{t.intro}</p>
            {stores.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-4">
                {stores.map((store) => (
                  <a
                    key={store.url}
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border-3 border-[#1F2A44] bg-[#F5C400] px-7 py-3 text-lg font-bold text-[#1F2A44] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {store.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 max-w-lg text-lg font-bold text-[#FFE27A]">{t.soon}</p>
            )}
          </div>
          <TraceLetter {...t.letter} />
        </div>
        {/* The hill of the app, with the animals of its words */}
        <div className="relative mt-6 h-36 sm:h-44">
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <path d="M0 90Q380 0 800 70T1440 40V181H0z" fill="#6CC07A" />
          </svg>
          <div className="absolute inset-x-0 bottom-4 mx-auto flex max-w-5xl items-end justify-around px-4">
            {["bee", "lion", "cat", "elephant", "octopus"].map((name, i) => (
              <Image
                key={name}
                src={`/images/tikotako/${name}.webp`}
                alt=""
                width={360}
                height={360}
                sizes="110px"
                className={`h-auto w-16 sm:w-24 lg:w-28 ${i > 2 ? "hidden sm:block" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Three steps */}
      <section className="bg-[#6CC07A] pb-20 pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.stepsTitle}</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.title} className="flex items-center gap-5 md:block">
                <StepLetter step={i} />
                <div>
                  <h3 className="text-2xl font-bold md:mt-4">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-lg leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pictures of the app */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-2xl text-balance text-3xl font-bold sm:text-4xl">{t.moreTitle}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {SHOTS.map((name) => (
              <figure key={name}>
                <Image
                  src={`/images/tikotako/${shots}-${name}.webp`}
                  alt=""
                  width={1600}
                  height={736}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full rounded-3xl border-4 border-[#1F2A44]"
                />
                <figcaption className="mt-4">
                  <h3 className="text-2xl font-bold">{t.shots[name].title}</h3>
                  <p className="mt-1 max-w-lg text-lg leading-relaxed text-[#46506A]">{t.shots[name].text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="bg-[#CFE6F7] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.languagesTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{t.languagesText}</p>
          <ul className="mt-10 flex max-w-[50rem] flex-wrap gap-x-5 gap-y-7">
            {LANGUAGES.map(([letter, name]) => (
              <li key={name} className="w-24 text-center">
                <span
                  aria-hidden="true"
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-3 border-b-8 border-[#1F2A44] bg-[#F5C400] pb-1 text-4xl"
                >
                  {letter}
                </span>
                <span className="mt-2 block">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Parents */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.parentsTitle}</h2>
          <div>
            <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {t.parents.map((fact) => (
                <div key={fact.title}>
                  <dt className="text-xl font-bold">{fact.title}</dt>
                  <dd className="mt-1 text-lg leading-relaxed text-[#46506A]">{fact.text}</dd>
                </div>
              ))}
            </dl>
            <a
              href={localeHref(locale, "/tikotako/privacy")}
              className="mt-8 inline-block text-lg font-bold text-[#1D6FAE] underline underline-offset-4"
            >
              {t.privacy}
            </a>
          </div>
        </div>
      </section>

      {/* Support: the App Store page may link here with #support */}
      <section id="support" className="scroll-mt-20 bg-[#F5C400] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.supportTitle}</h2>
          <p className="mt-4 text-lg">
            {t.supportText}{" "}
            <a href={`mailto:${CONTACT}?subject=Tikotako`} className="font-bold underline underline-offset-4">
              {CONTACT}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
