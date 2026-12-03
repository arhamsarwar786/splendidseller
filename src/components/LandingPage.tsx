import Image from "next/image";
import Link from "next/link";
import {
  COLLECTIONS,
  FOOTER,
  HERO,
  NAV_ITEMS,
  PROMO_BANNERS,
  SITE,
  TRUST_POINTS,
} from "@/lib/content";
import type { FontId } from "@/lib/fonts";
import { THEMES, type ThemeId } from "@/lib/themes";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { Testimonials } from "@/components/Testimonials";

type Props = {
  themeId: ThemeId;
  fontId: FontId;
};

export function LandingPage({ themeId, fontId }: Props) {
  const theme = THEMES[themeId];

  return (
    <div className="store" data-theme={themeId} data-font={fontId}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="promo-rail" role="region" aria-label="Announcement">
        <div className="promo-rail__track">
          {[...PROMO_BANNERS, ...PROMO_BANNERS, ...PROMO_BANNERS].map(
            (text, i) => (
              <a
                key={`${text}-${i}`}
                href="#collections"
                className="promo-rail__item"
              >
                {text}
              </a>
            ),
          )}
        </div>
      </div>

      <header className="site-header">
        <button type="button" className="icon-btn" aria-label="Menu">
          <MenuIcon />
        </button>

        <Link href={theme.route} className="brand">
          <Image
            src="/eagle-logo.png"
            alt=""
            width={56}
            height={56}
            className="brand__mark"
            priority
          />
          <span className="brand__name">{SITE.name}</span>
        </Link>

        <div className="header-actions">
          <button type="button" className="icon-btn" aria-label="Search">
            <SearchIcon />
          </button>
          <a href="#account" className="icon-btn" aria-label="Log in">
            <UserIcon />
          </a>
          <button type="button" className="icon-btn" aria-label="Cart">
            <BagIcon />
          </button>
        </div>
      </header>

      <nav className="desktop-nav" aria-label="Primary">
        <ul>
          {NAV_ITEMS.slice(0, 8).map((item) => (
            <li key={item}>
              <a
                href={
                  item === "Home"
                    ? "#main"
                    : item === "All collections"
                      ? "#collections"
                      : `#${slugify(item)}`
                }
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main">
        <section className="hero" aria-label="Hero">
          <div className="hero__media">
            <Image
              src="/hero-banner.jpg"
              alt="Splendidseller luxury beauty and fragrance campaign"
              fill
              priority
              sizes="100vw"
              className="hero__banner"
            />
          </div>
          <div className="hero__veil" aria-hidden />
          <div className="hero__content">
            <p className="hero__brand">{SITE.name}</p>
            <p className="hero__eyebrow">{HERO.eyebrow}</p>
            <h1 className="hero__headline">{HERO.headline}</h1>
            <p className="hero__subcopy">{HERO.subcopy}</p>
            <a href="#collections" className="hero__cta">
              {HERO.cta}
              <span aria-hidden>→</span>
            </a>
            <ul className="hero__badges">
              {HERO.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
          </div>
          <aside className="hero__aside" aria-hidden>
            <p className="hero__side-tag">{HERO.sideTag}</p>
            <p className="hero__side-slogan">{HERO.sideSlogan}</p>
          </aside>
        </section>

        <Reveal>
          <section className="trust" aria-label="Trust points">
            <ul className="trust__grid">
              {TRUST_POINTS.map((point) => (
                <li key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <div id="collections">
          {COLLECTIONS.map((collection, collectionIndex) => (
            <Reveal key={collection.id} delay={collectionIndex * 40}>
              <section
                id={collection.id}
                className="collection"
                aria-labelledby={`${collection.id}-heading`}
              >
                <div className="collection__head">
                  <h2 id={`${collection.id}-heading`}>{collection.name}</h2>
                </div>
                <ul className="product-grid">
                  {collection.products.map((product) => (
                    <li key={product.id} className="product">
                      <a href={`#${collection.id}`} className="product__link">
                        <div className="product__media" aria-hidden>
                          <span className="product__placeholder" />
                          <span className="product__hover-label">View</span>
                        </div>
                        <h3 className="product__title">{product.title}</h3>
                        <p className="product__price">
                          <span className="product__price-label">
                            Regular price
                          </span>{" "}
                          {product.price}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <Faq />
        </Reveal>
      </main>

      <footer className="site-footer" id="contact">
        <div className="site-footer__grid">
          <div>
            <button type="button" className="footer-toggle">
              {FOOTER.groups[0].title}
            </button>
            <ul>
              {FOOTER.groups[0].links.map((link) => (
                <li key={link}>
                  <a href={`#${slugify(link)}`}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <button type="button" className="footer-toggle">
              {FOOTER.groups[1].title}
            </button>
            <ul>
              {FOOTER.groups[1].links.map((link) => (
                <li key={link}>
                  <a href={`#${slugify(link)}`}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div id="need-to-get-in-touch">
            <h2 className="footer-heading">{FOOTER.contactHeading}</h2>
            <p>
              {FOOTER.supportLabel}
              {SITE.supportEmail}
            </p>
            <p>{SITE.liveChat}</p>
          </div>

          <div>
            <h2 className="footer-heading">{FOOTER.subscribeHeading}</h2>
            <form className="subscribe" action="#" method="post">
              <label className="sr-only" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder={FOOTER.emailPlaceholder}
              />
              <button type="submit">{FOOTER.subscribeCta}</button>
            </form>
            <ul className="social">
              {FOOTER.social.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="payments" aria-label="Payment methods">
          {FOOTER.payments.map((method) => (
            <li key={method}>{method}</li>
          ))}
        </ul>

        <p className="copyright">
          <a href={theme.route}>{SITE.name}</a>
        </p>
      </footer>
    </div>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 19c1.8-3.2 4.2-4.8 7-4.8s5.2 1.6 7 4.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 8h10l-.8 11H7.8L7 8Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M9 8V7a3 3 0 0 1 6 0v1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
