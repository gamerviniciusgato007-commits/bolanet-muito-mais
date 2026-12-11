import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import internetAsset from "@/assets/bolanet-internet.png.asset.json";

type Slide = {
  src: string;
  alt: string;
  copy?: { heading: string; emphasis: string; description: string };
};

const slides: Slide[] = [
  {
    src: "/destaque-telemedicina.webp",
    alt: "Mulher em consulta médica por videochamada no tablet",
    copy: {
      heading: "Telemedicina",
      emphasis: "Atendimento médico sem sair de casa.",
      description: "Mais praticidade e cuidado para sua família.",
    },
  },
  { src: internetAsset.url, alt: "Internet Bolanet sem limite de velocidade" },
  {
    src: "/destaque-tv.webp",
    alt: "Família no sofá assistindo à televisão com pipoca",
    copy: {
      heading: "150 canais de TV",
      emphasis: "",
      description: "Filmes, esportes, notícias e programação para toda a família.",
    },
  },
];

export function HighlightsCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % slides.length), 4000);
    return () => window.clearInterval(timer);
  }, []);

  function select(index: number) {
    setCurrent((index + slides.length) % slides.length);
  }

  return (
    <section id="inicio" aria-label="Destaques Bolanet" className="relative mt-18 overflow-hidden bg-primary lg:mt-20">
      <div className="relative aspect-[16/9] w-full">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              aria-hidden={index !== current}
              className={slide.copy
                ? "grid h-full w-full shrink-0 grid-cols-[42%_58%] bg-primary text-primary-foreground sm:grid-cols-[39%_61%]"
                : "h-full w-full shrink-0"}
            >
              {slide.copy && (
                <div className="relative z-10 flex min-w-0 flex-col justify-center px-3 pb-8 sm:px-8 sm:pb-12 lg:px-14">
                  <p className="font-display text-[clamp(0.95rem,3.3vw,4rem)] font-black uppercase leading-[1.05]">
                    {slide.copy.heading}
                  </p>
                  {slide.copy.emphasis && (
                    <p className="mt-1 text-[clamp(0.64rem,1.8vw,1.8rem)] font-extrabold uppercase leading-tight text-highlight sm:mt-3">
                      {slide.copy.emphasis}
                    </p>
                  )}
                  <p className="mt-1.5 text-[clamp(0.63rem,1.28vw,1.2rem)] leading-snug sm:mt-4">{slide.copy.description}</p>
                </div>
              )}
              <img
                src={slide.src}
                alt={slide.alt}
                fetchPriority={index === 0 ? "high" : "auto"}
                className={`h-full min-h-0 w-full object-cover ${slide.src === "/destaque-telemedicina.webp" ? "object-right" : slide.copy ? "object-[63%_center]" : ""}`}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-primary/70 to-transparent px-3 pb-3 pt-14 sm:px-7 sm:pb-6">
          <Button variant="carousel" size="iconLg" aria-label="Destaque anterior" onClick={() => select(current - 1)}>
            <ChevronLeft />
          </Button>
          <div className="flex gap-2" aria-label="Escolher destaque">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Mostrar destaque ${index + 1}`}
                aria-current={index === current}
                onClick={() => select(index)}
                className={`h-2.5 rounded-full transition-all ${index === current ? "w-8 bg-highlight shadow-glow" : "w-2.5 bg-primary-foreground/70 hover:bg-primary-foreground"}`}
              />
            ))}
          </div>
          <Button variant="carousel" size="iconLg" aria-label="Próximo destaque" onClick={() => select(current + 1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div className="bg-highlight px-4 py-4 text-center text-highlight-foreground shadow-glow-yellow sm:py-5">
        <p className="font-display text-lg font-black uppercase sm:text-2xl">NOSSA MELHOR CONEXÃO É VOCÊ</p>
      </div>
    </section>
  );
}