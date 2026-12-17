import Image from "next/image";
import Link from "next/link";
import styles from "./style.module.css";

const ASSETS = "/static/images/sqtfjan2027";

// Harus sama dengan media query di style.module.css
const DESKTOP_MEDIA = "(min-aspect-ratio: 5/4)";

const LEGAL_TEXT =
  "BCA berizin dan diawasi oleh Otoritas Jasa Keuangan & Bank Indonesia • BCA merupakan peserta penjamin LPS";

export const metadata = {
  title: "BCA SQTF January 2027",
  description:
    "Get ready to pre-book. BCA SQTF, 22-24 January 2027 at Centre Point Mall, Medan.",
};

export default function BcaSqtfJan2027Page() {
  return (
    <main className={styles.page}>
      <picture>
        <source
          media={DESKTOP_MEDIA}
          srcSet={`${ASSETS}/desktop/web-background.webp`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.background}
          src={`${ASSETS}/mobile/mobile-background.webp`}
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
        <Link href="/" className={styles.logoUniskaiLink}>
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
        <Image
          className={styles.getReady}
          src={`${ASSETS}/GET READY TO.png`}
          alt="Get ready to"
          width={454}
          height={50}
          priority
        />
        <Image
          className={styles.preBook}
          src={`${ASSETS}/Pre-book.png`}
          alt="Pre-book"
          width={849}
          height={143}
          priority
        />
      </h1>

      <div className={styles.event}>
        <Image
          className={styles.eventLogo}
          src={`${ASSETS}/BCASQTF.png`}
          alt="BCA SQTF"
          width={244}
          height={138}
          priority
        />
        <Image
          className={styles.divider}
          src={`${ASSETS}/SHAPE.png`}
          alt=""
          width={2}
          height={133}
        />
        <picture>
          {/* encodeURI wajib: spasi di srcSet dibaca sebagai pemisah */}
          <source
            media={DESKTOP_MEDIA}
            srcSet={encodeURI(`${ASSETS}/desktop/DATE DETAIL.png`)}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.eventDate}
            src={encodeURI(`${ASSETS}/mobile/MOBILE DETAIL DATE.png`)}
            alt="22-24 January 2027. See you at Centre Point Mall, Medan!"
            width={448}
            height={128}
          />
        </picture>
      </div>

      <Image
        className={styles.joy}
        src={`${ASSETS}/LOGO JOY.png`}
        alt="Joy is out there"
        width={132}
        height={76}
      />

      <svg
        className={styles.legal}
        viewBox="0 0 549 571"
        role="img"
        aria-label={LEGAL_TEXT}
      >
        <defs>
          {/* Mendatar, belok seperempat lingkaran (r=100), lalu naik.
              Ujungnya dilebihkan ke y=-80 agar huruf terakhir tidak hilang. */}
          <path
            id="bca-legal-path"
            d="M-1 568.5 H444 A100 100 0 0 0 544 468.5 V-80"
          />
        </defs>
        <text className={styles.legalText}>
          <textPath href="#bca-legal-path">{LEGAL_TEXT}</textPath>
        </text>
      </svg>
    </main>
  );
}
