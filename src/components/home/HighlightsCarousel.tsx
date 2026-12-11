import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const slides = [
  {
    src: "/medicos.png",
    alt: "Mulher em consulta médica por videochamada",
    heading: "Telemedicina",
    emphasis: "Atendimento médico sem sair de casa.",
    description: "Mais praticidade e cuidado para sua família.",
  },
  {
    src: "/hero.png",
    alt: "Família usando internet em casa",
    heading: "Internet",
    emphasis: "Sem limite de velocidade",
    description: "Mais desempenho pra trabalhar, jogar e assistir sem travar.",
  },
  {
    src: "/tv.png",
    alt: "Família reunida assistindo televisão na sala",
    heading: "150",
    emphasis: "Canais de TV",
    description: "Filmes, esportes, notícias e programação para toda a família.",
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
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              aria-hidden={index !== current}
              className="relative h-full w-full shrink-0 overflow-hidden bg-primary text-primary-foreground"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="absolute inset-0 h-full w-full object-cover object-[55%_center]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-primary via-primary/65 to-primary/5" />
              <div className="section-shell relative flex h-full items-center pb-12 sm:pb-16">
                <div className="max-w-[67%] sm:max-w-[47%]">
                  <p className="font-display text-[clamp(1.35rem,4.7vw,5rem)] font-black uppercase leading-none">{slide.heading}</p>
                  <p className="mt-2 text-[clamp(0.9rem,2.5vw,2.8rem)] font-extrabold uppercase leading-tight text-highlight">{slide.emphasis}</p>
                  <p className="mt-2 max-w-sm text-[clamp(0.75rem,1.35vw,1.15rem)] leading-snug sm:mt-4">{slide.description}</p>
                </div>
              </div>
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