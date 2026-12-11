import Image from "next/image";
import { SiteHeader } from "@/components/site-header";

// Change this to "concerts" when the next concert is the seasonal priority.
const seasonalFocus: "play" | "concerts" = "play" as "play" | "concerts";

const focus =
  seasonalFocus === "play"
    ? {
        href: "#spela-med-oss",
        label: "Spela med oss",
        heading: "Ska vi spela ihop?",
        text: "Vi letar efter fler att spela med. Är du nyfiken på att vara med?",
      }
    : {
        href: "#konserter",
        label: "Våra konserter",
        heading: "Kom och lyssna!",
        text: "Välkommen på konsert med Skyttemusikkåren i Eskilstuna.",
      };

const photos = [
  {
    src: "/1.jpg",
    alt: "Dirigent under en repetition",
    position: "center 48%",
  },
  { src: "/2.jpg", alt: "Musiker under en repetition", position: "center 20%" },
  {
    src: "/3.jpg",
    alt: "Trumpetare under en repetition",
    position: "center 48%",
  },
  { src: "/5.jpg", alt: "Musiker under en repetition", position: "center 46%" },
  { src: "/4.jpg", alt: "Musiker under en repetition", position: "center 20%" },
];

export default function Home() {
  return (
    <main className="orchestra-site" id="toppen">
      <SiteHeader seasonalFocus={seasonalFocus} />

      <section className="poster wrap" aria-labelledby="site-title">
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <figure className={`photo photo-${index + 1}`} key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={index < 2}
                loading={index < 2 ? undefined : "eager"}
                sizes={index < 2 ? "50vw" : index === 3 ? "42vw" : "30vw"}
                style={{ objectPosition: photo.position }}
              />
            </figure>
          ))}
        </div>
        <h1 id="site-title" className="poster-title">
          <span className="sr-only">Skyttemusikkåren</span>
          <span aria-hidden="true" className="poster-title-mobile">
            SKYTTE
            <br />
            MUSIKKÅREN
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 100"
            className="poster-title-wide"
          >
            <text
              x="0"
              y="90"
              fontSize="100"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
            >
              SKYTTEMUSIKKÅREN
            </text>
          </svg>
        </h1>
        <div className="poster-caption">
          <p className="poster-origin"><span>En blåsorkester<br />sedan</span><strong>1861</strong></p>
          <span className="poster-city">Eskilstuna</span>
        </div>
      </section>

      <section className="focus-section wrap" aria-labelledby="focus-title">
        <h2 id="focus-title">{focus.heading}</h2>
        <div>
          <p>{focus.text}</p>
          <a className="button-link" href={focus.href}>
            {focus.label} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <div className="content-sections wrap">
        <section id="om-oss" className="editorial-section about-section">
          <h2>Om oss</h2>
          <div className="section-copy">
            <p className="section-lead">Musik genom generationer.</p>
            <p>
              När Eskilstuna Skyttemusikkår bildades 1861 marscherade vi i täten
              för skyttarna och deras familjer på väg till skjutbanan, och det
              var då Reveljen tog form. I dag ger vi temakonserter i Eskilstuna
              konserthall, spelar på Fristadstorget och väcker staden till liv
              med Reveljen den första söndagen i maj varje år.
            </p>
          </div>
        </section>
        <section
          id="konserter"
          className={`editorial-section concert-section${seasonalFocus === "concerts" ? " season-feature" : ""}`}
        >
          <h2>Konserter</h2>
          <div className="section-copy">
            <p className="section-lead">Välkommen att lyssna.</p>
            <p>
              På vår Facebooksida hittar du information om kommande konserter
              och framträdanden.
            </p>
            <a
              className="text-link"
              href="https://www.facebook.com/skyttemusikkaren/"
            >
              Se våra konserter på Facebook <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section
          id="spela-med-oss"
          className={`editorial-section play-section${seasonalFocus === "play" ? " season-feature" : ""}`}
        >
          <h2>Spela med oss</h2>
          <div className="section-copy">
            <p className="section-lead">En plats för fler musiker.</p>
            <p>
              Spelar du ett instrument och skulle vilja spela i en orkester?
              Skriv gärna till oss på Facebook och berätta vad du spelar.
            </p>
            <a
              className="button-link"
              href="https://www.facebook.com/skyttemusikkaren/"
            >
              Kontakta oss på Facebook <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section id="kontakt" className="editorial-section contact-section">
          <h2>Kontakt</h2>
          <div className="section-copy">
            <p className="section-lead">Hör av dig.</p>
            <p>Har du frågor? Skicka ett meddelande till oss på Facebook.</p>
            <a
              className="text-link"
              href="https://www.facebook.com/skyttemusikkaren/"
            >
              Eskilstuna Skyttemusikkår på Facebook{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </div>
      <footer className="site-footer wrap">
        <div className="footer-identity">
          <svg aria-hidden="true" width="0" height="0" className="footer-color-filter">
            <filter id="footer-blue" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0.8026 0 0.1974 0 0.0929  0.0453 1 -0.0453 0 -0.0213  0.1942 0 0.8058 0 -0.0914  0 0 0 1 0" />
            </filter>
          </svg>
          <Image
            src="/logo.png"
            alt=""
            width={64}
            height={63}
            className="footer-emblem"
          />
          <span>
            Eskilstuna
            <br />
            Skyttemusikkår
          </span>
        </div>
        <a href="#toppen">Tillbaka till toppen ↑</a>
      </footer>
    </main>
  );
}
