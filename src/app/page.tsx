import Image from "next/image";
import { SiteHeader } from "@/components/site-header";

// Change this to "concerts" when the next concert is the seasonal priority.
const seasonalFocus: "play" | "concerts" = "play" as "play" | "concerts";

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
          <p className="poster-origin">
            <span>En blåsorkester sedan 1861</span>
          </p>
          <span className="poster-city">Eskilstuna</span>
        </div>
      </section>

      <div className="content-sections wrap">
        <section id="om-oss" className="editorial-section about-section">
          <div className="section-heading">
            <h2>Om oss</h2>
            <figure className="section-photo about-photo">
              <Image
                src="/1.jpg"
                alt="Dirigent under en repetition"
                fill
                sizes="(max-width: 700px) 100vw, 35vw"
              />
            </figure>
          </div>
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
          <div className="section-heading">
            <h2>Konserter</h2>
            <figure className="section-photo concert-photo">
              <Image
                src="/5.jpg"
                alt="Musiker under en repetition"
                fill
                sizes="(max-width: 700px) 100vw, 35vw"
              />
            </figure>
          </div>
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
          className="join-section"
          aria-labelledby="join-title"
        >
          <div className="join-copy">
            <h2 id="join-title">Ska vi spela ihop?</h2>
            <p>
              Spelar du ett instrument och skulle vilja spela i en orkester?
              Skriv gärna till oss och berätta vad du spelar.
            </p>
            <a className="button-link" href="mailto:claes@safstrom.nu">
              Kontakta oss <span aria-hidden="true">↗</span>
            </a>
          </div>
          <figure className="section-photo join-photo">
            <Image
              src="/3.jpg"
              alt="Trumpetare under en repetition"
              fill
              sizes="(max-width: 700px) 100vw, 45vw"
            />
          </figure>
        </section>
      </div>
      <footer id="kontakt" className="site-footer">
        <div className="footer-inner wrap">
          <div className="footer-identity">
            <svg
              aria-hidden="true"
              width="0"
              height="0"
              className="footer-color-filter"
            >
              <filter id="footer-blue" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="0.8026 0 0.1974 0 0.0929  0.0453 1 -0.0453 0 -0.0213  0.1942 0 0.8058 0 -0.0914  0 0 0 1 0"
                />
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
          <div className="footer-contact">
            <h2>Hör av dig.</h2>
          </div>
          <nav
            className="footer-links"
            aria-label="Sociala medier och sidnavigering"
          >
            <a  href="mailto:claes@safstrom.nu">
              Kontakta oss <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.facebook.com/skyttemusikkaren/">
              Facebook <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.instagram.com/eskilstunaskyttemusikkar/">
              Instagram <span aria-hidden="true">↗</span>
            </a>
            <a href="#toppen">Tillbaka till toppen ↑</a>
          </nav>
          <div className="footer-masthead" aria-hidden="true">
            <svg viewBox="0 -20 1000 120" preserveAspectRatio="none">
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
          </div>
        </div>
      </footer>
    </main>
  );
}
