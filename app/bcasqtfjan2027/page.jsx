import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { salesEvent } from "@/components/sections/SalesContactList/contact";
import styles from "./style.module.css";

const googleSans = localFont({
  src: "./GoogleSans.woff2",
  weight: "400 700",
  display: "swap",
});

const ASSETS = "/static/images/sqtfjan2027";

// Harus sama dengan media query di style.module.css
const DESKTOP_MEDIA = "(min-aspect-ratio: 5/4)";

const WA_MESSAGE = "Hi, saya mau pre-book untuk BCA SQTF Januari 2027.";

export const metadata = {
  title: "BCA SQTF January 2027",
  description:
    "Pre-book now! BCA SQTF, 22-24 January 2027 at Centre Point Mall, Medan.",
};

function waLink(phone) {
  const clean = String(phone).replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(WA_MESSAGE)}`;
}

export default function BcaSqtfJan2027Page() {
  return (
    <main className={`${styles.page} ${googleSans.className}`}>
      <picture>
        <source
          media={DESKTOP_MEDIA}
          srcSet={`${ASSETS}/prebook/web-background.webp`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.background}
          src={`${ASSETS}/prebook/mobile-background.webp`}
          alt=""
        />
      </picture>

      <header className={styles.header}>
        <Image
          className={styles.logoBca}
          src={`${ASSETS}/LOGO BCA.png`}
          alt="BCA"
          width={135}
          height={44}
          priority
        />
        <Link href="/">
          <Image
            className={styles.logoUniskai}
            src={`${ASSETS}/LOGO UNISKAI.png`}
            alt="Uniskai"
            width={162}
            height={44}
            priority
          />
        </Link>
        <Image
          className={styles.logoSq}
          src={`${ASSETS}/LOGO SQ.png`}
          alt="Singapore Airlines"
          width={146}
          height={53}
          priority
        />
      </header>

      <h1 className={styles.headline}>
        Your next journey <br className={styles.mobileBreak} />
        starts with a conversation.
      </h1>

      <section className={styles.contact}>
        <div className={styles.intro}>
          <p>Have a destination in mind?</p>
          <p>Our travel consultants are here to help you make it happen.</p>
          <p>Choose your travel consultant below.</p>
        </div>

        <ul className={styles.salesList}>
          {salesEvent.map(({ name, phone }) => (
            <li key={phone}>
              <a
                className={styles.salesButton}
                href={waLink(phone)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}, chat via WhatsApp`}
              >
                <span>{name}</span>
                <svg viewBox="0 0 30 32" aria-hidden="true">
                  <path d="M0 16H29M14 1L29 16L14 31" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Mobile: mengisi sisa tinggi layar. Desktop: display: contents */}
      <div className={styles.stage}>
        <Image
          className={styles.panda}
          src={`${ASSETS}/prebook/panda.webp`}
          alt=""
          width={924}
          height={1004}
          priority
        />

        <div className={styles.event}>
          <Image
            className={styles.eventLogo}
            src={`${ASSETS}/prebook/BCASQTF.png`}
            alt="BCA SQTF"
            width={277}
            height={155}
          />
          <p>
            <strong>22-24 JANUARY 2027</strong>
          </p>
          <p>
            SEE YOU AT{" "}
            <strong>
              CENTRE POINT MALL, <br />
              MEDAN!
            </strong>
          </p>
        </div>

        <Image
          className={styles.joy}
          src={`${ASSETS}/LOGO JOY.png`}
          alt="Joy is out there"
          width={132}
          height={76}
        />
      </div>
    </main>
  );
}
