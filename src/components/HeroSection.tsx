import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import laisPhoto from "@/assets/lais-hrynjcysyn.jpeg.asset.json";

const stats = [
  { value: "7+", label: "Anos de experiência" },
  { value: "30+", label: "Projetos entregues" },
  { value: "100%", label: "Foco em resultado" },
];

const marqueeItems = [
  "Power BI e dashboards",
  "Integração de sistemas",
  "Otimização de processos",
  "Gestão jurídica e compliance",
  "People Analytics",
  "Visibilidade financeira",
];

const HeroSection = () => {
  return (
    <section id="inicio" className="brand-inverse relative overflow-hidden bg-background pt-20 text-foreground">
      <div className="grid lg:min-h-[650px] lg:grid-cols-2">
        <div className="flex items-center px-6 py-16 sm:px-10 sm:py-20 lg:justify-end lg:py-24 lg:pl-12 lg:pr-14">
          <motion.div
            className="w-full max-w-[610px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-copper/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
              <span className="h-2 w-2 rounded-full bg-copper" aria-hidden="true" />
              Consultoria em Inteligência de Negócios
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.12] text-foreground sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
              Dados que fazem sentido.
              <span className="mt-2 block text-copper">Decisões que geram resultado.</span>
            </h1>

            <p className="mt-6 max-w-[560px] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Transformamos dados dispersos em dashboards claros, integramos seus
              sistemas e estruturamos processos para que você lidere com informação —
              não com achismo.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button asChild size="lg" variant="brand">
                <a
                  href="https://wa.me/5541997117276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 text-base font-semibold"
                >
                  <span className="sm:hidden">Consultoria gratuita</span>
                  <span className="hidden sm:inline">Quero uma consultoria gratuita</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a
                  href="#solucoes"
                  className="h-12 border-foreground/30 bg-transparent px-6 text-base text-foreground hover:bg-foreground hover:text-petroleum"
                >
                  Ver serviços →
                </a>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-foreground/15 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold text-copper sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted-foreground sm:text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative h-[440px] overflow-hidden sm:h-[520px] lg:h-auto lg:min-h-[650px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={laisPhoto.url}
            alt="Laís Hrynjcysyn, fundadora da Logos Inteligência de Negócios"
            width={960}
            height={1280}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-petroleum/25 via-transparent to-transparent lg:bg-gradient-to-r lg:from-petroleum lg:via-petroleum/40 lg:to-transparent"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <div className="relative z-10 overflow-hidden border-t border-foreground/10 bg-petroleum py-5" aria-label="Áreas de atuação">
        <div className="flex w-max animate-service-scroll">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
              {marqueeItems.map((item) => (
                <div key={`${group}-${item}`} className="flex shrink-0 items-center">
                  <span className="px-6 text-xs font-semibold uppercase tracking-[0.12em] text-foreground sm:px-8">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
