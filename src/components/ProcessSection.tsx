import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Diagnóstico", desc: "Entendemos sua operação, seus sistemas, suas dores e o que você precisa enxergar no negócio." },
  { num: "02", title: "Proposta sob medida", desc: "Apresentamos uma proposta clara, com escopo, prazo e entregáveis definidos — sem surpresas." },
  { num: "03", title: "Execução e entregas", desc: "Trabalhamos em ciclos curtos com entregas parciais para que você veja o resultado antes do final." },
  { num: "04", title: "Capacitação e suporte", desc: "Treinamos sua equipe e garantimos que a solução funcione de forma independente e sustentável." },
];

const ProcessSection = () => {
  return (
    <section id="processo" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-normal uppercase text-primary mb-4">
            Como trabalhamos
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px]">
            Do diagnóstico à entrega — sem complicação
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[540px] leading-relaxed">
            Um processo simples e transparente, onde você sabe exatamente o que esperar em cada etapa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className="text-center p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-full bg-copper flex items-center justify-center mx-auto mb-5">
                <span className="font-display font-extrabold text-lg text-petroleum">{s.num}</span>
              </div>
              <h3 className="font-display font-bold text-base mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
