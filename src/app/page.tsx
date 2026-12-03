import Image from "next/image";

const history = (
  <>
    <strong>Carl Gustafs Stads Frivilliga Skarpskytteförenings Musikkår</strong>
    , numer <em>Eskilstuna Skyttemusikkår</em>, bildades 1861 för att leda
    skyttarna och deras familjer till skjutbanan. Det var då Reveljmarschen
    uppstod.
  </>
);

export default function Home() {
  return (
    <main className="box-border h-svh  p-2 text-foreground sm:p-3 lg:py-10 ">
      <section className="mx-auto grid h-full max-w-560 grid-rows-[auto_minmax(0,2fr)_minmax(0,1fr)_auto] gap-2 sm:gap-3">
        <h1 className="font-display font-semibold">
          <span className="sr-only">Skyttemusikkåren</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="block h-[min(10vw,18svh)] w-full fill-current overflow-visible"
          >
            <text
              x="0"
              y="87"
              fontSize="110"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
            >
              SKYT<tspan dx="2">TEMUSIKKÅREN</tspan>
            </text>
          </svg>
        </h1>

        <div className="grid min-h-0 grid-cols-2 gap-2 sm:gap-3">
          <figure className="relative min-h-0 overflow-hidden">
            <Image
              src="/1.jpg"
              alt="Dirigent under en repetition"
              fill
              priority
              sizes="50vw"
              className="object-cover object-[center_48%] grayscale"
            />
          </figure>
          <figure className="relative min-h-0 overflow-hidden">
            <Image
              src="/2.jpg"
              alt="Musiker under en repetition"
              fill
              priority
              sizes="50vw"
              className="object-cover object-[center_20%] grayscale"
            />
          </figure>
        </div>

        <div className="grid min-h-0 grid-cols-7 gap-2 sm:gap-3">
          <figure className="relative col-span-2 min-h-0 overflow-hidden">
            <Image
              src="/3.jpg"
              alt="Trumpetare under en repetition"
              fill
              sizes="30vw"
              className="object-cover object-[center_48%] grayscale"
            />
          </figure>
          <figure className="relative col-span-3 min-h-0 overflow-hidden">
            <Image
              src="/5.jpg"
              alt="Musiker under en repetition"
              fill
              sizes="42vw"
              className="object-cover object-[center_46%] grayscale"
            />
          </figure>
          <figure className="relative col-span-2 min-h-0 overflow-hidden">
            <Image
              src="/4.jpg"
              alt="Musiker under en repetition"
              fill
              sizes="30vw"
              className="object-cover object-[center_20%] grayscale"
            />
          </figure>
        </div>

        <p className="font-[Helvetica_Neue,Arial,sans-serif] text-sm text-center tracking-[-0.035em]">
          {history}
        </p>
      </section>
    </main>
  );
}
