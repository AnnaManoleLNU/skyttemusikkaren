import Image from "next/image";

const history = (
  <>
    När Eskilstuna Skyttemusikkår bildades 1861 marscherade vi i täten för skyttarna och deras familjer på väg till skjutbanan, och det var då Reveljen tog form. I dag ger vi temakonserter i Eskilstuna konserthall, spelar på Fristadstorget och medverkar vid stadens nationaldagsfirande.<em>Välkommen att lyssna på oss!</em>
  </>
);

export default function Home() {
  return (
    <main className="box-border h-svh bg-[#f3f0d9] text-[#4c6195] p-5 md:p-10 lg:p-20">
      <section className="mx-auto grid h-full max-w-560 grid-rows-[minmax(0,2fr)_minmax(0,1fr)_auto] gap-2 sm:gap-3">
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

        <footer className="relative sm:-mt-[min(5vw,9svh)]">
          <h1 className="font-[Arial_Black,Arial,sans-serif] font-black">
            <span className="sr-only">Skyttemusikkåren</span>
            <span aria-hidden="true" className="block text-[min(13vw,9svh)] leading-[0.86] tracking-tighter sm:hidden">
              SKYTTE<br />MUSIKKÅREN
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 100"
              className="hidden h-auto w-full fill-current overflow-visible sm:block"
            >
              <text x="0" y="90" fontSize="100" textLength="1000" lengthAdjust="spacingAndGlyphs">
                SKYTTEMUSIKKÅREN
              </text>
            </svg>
          </h1>
          <div className="mt-2 flex flex-col gap-2 sm:mt-1 sm:flex-row sm:items-start sm:justify-between sm:gap-x-4">
            <p className="order-2 max-w-2xl flex-1 text-base leading-snug sm:order-none sm:text-xs">{history}</p>
            <p className="font-[Arial_Black,Arial,sans-serif] text-2xl leading-none font-black tracking-tighter uppercase sm:ml-auto sm:text-3xl">
              Eskilstuna
            </p>
          </div>
        </footer>
      </section>
    </main>
  );
}
