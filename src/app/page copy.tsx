import Image from "next/image";

export default function Home() {
  return (
    <main className="h-svh bg-[#faf4df] p-1 text-[#203e76] sm:p-3">
      <section className="mx-auto grid h-full w-full max-w-[1200px] grid-rows-[auto_minmax(0,4.3fr)_minmax(min-content,1fr)] gap-[min(1.5vw,1.5svh)] [container-type:inline-size]">
        {" "}
        <h1 className="flex items-center gap-[4cqw] px-[1cqw] pb-[1.5cqw] before:h-px before:flex-1 before:bg-current before:opacity-60 after:h-px after:flex-1 after:bg-current after:opacity-60">
          <span className="sr-only">Skyttemusikkåren</span>
          <span
            aria-hidden="true"
            className="block aspect-548/176 max-h-[15svh] w-[29%] bg-current mask-[url(/logotext.png)] mask-alpha mask-contain mask-center mask-no-repeat"
          />
        </h1>
        <div className="grid min-h-0 w-full grid-cols-[46fr_54fr] gap-[1cqw]">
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
        <div className="grid grid-cols-[19fr_56fr_19fr] gap-[2cqw]">
          <figure className="relative min-h-0 overflow-hidden">
            <Image
              src="/3.jpg"
              alt="Trumpetare under en repetition"
              fill
              sizes="19vw"
              className="object-cover object-[40%_center] grayscale"
            />
          </figure>
          <div className="flex flex-col justify-center py-[1svh] text-center font-[Georgia,serif] text-[clamp(0.875rem,min(3.35cqw,3svh),1.75rem)] leading-[1.12]">
            <p>
              När Eskilstuna Skyttemusikkår bildades 1861 marscherade vi i täten
              för skyttarna och deras familjer på väg till skjutbanan, och det
              var då Reveljen tog form. I dag ger vi temakonserter i Eskilstuna
              konserthall, spelar på Fristadstorget och medverkar vid stadens
              nationaldagsfirande.
            </p>
            <p className="mt-[1svh] text-[1.15em] italic">
              Välkommen att lyssna på oss!
            </p>
            <div
              aria-hidden="true"
              className="mt-[1svh] flex items-center gap-[2cqw] text-[1.5em] leading-none before:h-px before:flex-1 before:bg-current before:opacity-60 after:h-px after:flex-1 after:bg-current after:opacity-60"
            >
              ∞
            </div>
          </div>
          <figure className="relative min-h-0 overflow-hidden">
            <Image
              src="/4.jpg"
              alt="Musiker under en repetition"
              fill
              sizes="19vw"
              className="object-cover object-[45%_center] grayscale"
            />
          </figure>
        </div>
      </section>
    </main>
  );
}
