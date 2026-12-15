import {Link} from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { SOCIALS } from "./SocialIcons";
import { CurrentYear } from "./CurrentYear";
import {useTranslations} from "next-intl";

/* ---------- Content (edit text and links here) ---------- */
const LINK_GROUPS = [
  {
    title: "planning",
    links: [
      {labelKey:"packages",href:"/services"},
      {labelKey:"areas",href:"/services/budget-management"},
      {labelKey:"vendorCoordination",href:"/vendors"},
      {labelKey:"gallery",href:"/gallery"},
    ],
  },
  {
    title: "about",
    links: [
      {labelKey:"story",href:"/about"},
      {labelKey:"faqs",href:"/faqs"},
      {labelKey:"contact",href:"/contact"},
    ],
  },
] as const;

/* ---------- Shared styles ---------- */
const headingStyle = "font-heading text-base uppercase tracking-wide text-gold-second";
const linkStyle =
  "rounded-sm text-ivory transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/* ---------- Link columns ---------- */
function FooterLinks() {
  const t=useTranslations("footer");
  return (
    <nav
      aria-label={t("footerNavigation")}
      className="grid grid-cols-2 gap-x-8 gap-y-8 lg:flex lg:gap-16 xl:gap-24"
    >
      {LINK_GROUPS.map((group) => (
        <div key={group.title}>
          <h3 className={headingStyle}>{t(group.title)}</h3>

          <ul className="mt-3 flex flex-col gap-1.5">
            {group.links.map((link) => (
              <li key={link.labelKey}>
                <Link
                  href={link.href}
                  className={`text-sm sm:text-base ${linkStyle}`}
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/* ---------- "Let's Talk" block ---------- */
function ContactBlock() {
  const t=useTranslations("footer");
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col items-start gap-4">
      <h3 className={headingStyle}>{t("talk")}</h3>

      <Link
        href="/contact"
        className="group flex w-full items-center justify-between rounded-full bg-ivory py-3 pl-6 pr-4 font-semibold text-burgundy transition-colors hover:bg-gold hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {t("start")}
        <ArrowRight
          size={20}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

      {SOCIALS.length > 0 && (
        <ul className="flex items-center gap-4 text-gold-second">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="relative z-10 inline-flex size-11 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {social.icon}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Spinning badge ---------- */
function Badge(){
  const brand=useTranslations("brand");
  return (
    <div
      aria-hidden
      className="relative flex size-24 shrink-0 items-center justify-center rounded-full bg-gold-second text-burgundy sm:size-28 xl:size-32"
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <path
            id="footer-badge-circle"
            d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
          />
        </defs>
        <text className="fill-burgundy font-heading text-[9.5px] uppercase tracking-[0.14em]">
          <textPath href="#footer-badge-circle">
            {`Ahati Weddings • ${brand("tagline")} •`}
          </textPath>
        </text>
      </svg>

      <span className="font-serif text-5xl italic leading-none xl:text-6xl">
        A
      </span>
    </div>
  );
}

/* ---------- Giant "AHATI" that stretches to the full width ---------- */
function Wordmark() {
  return (
    <div className="pointer-events-none mt-10 select-none" aria-hidden>
      <svg viewBox="0 0 1000 250" className="block w-full overflow-visible">
        <text
          x="0"
          y="245"
          fontSize="300"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          className="fill-ivory font-heading uppercase"
        >
          Ahati
        </text>
      </svg>
    </div>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const t=useTranslations("footer");
  return (
    <footer className="w-full bg-ivory p-3 sm:p-4">
      <div className="mx-auto w-full max-w-[1600px] overflow-hidden rounded-3xl bg-burgundy px-6 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
        {/* Top row: links | divider | contact + badge */}
        <div className="grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <FooterLinks />

          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between lg:border-l lg:border-gold-second/50 lg:pl-12 xl:pl-16">
            <ContactBlock />
            <Badge />
          </div>
        </div>

        <Wordmark />

        {/* Bottom bar */}
        <p className="py-5 text-center text-xs text-ivory/80 sm:text-left sm:text-sm">
          &copy; <CurrentYear /> Ahati Weddings. {t("copyright")}
        </p>
      </div>
    </footer>
  );
}