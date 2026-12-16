import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    num: "01",
    label: "BI & DASHBOARDS",
    title: "Inteligência de Dados com Power BI",
    desc: "Dashboards executivos e operacionais que transformam seus dados brutos em decisões claras — conectados às suas fontes reais.",
    tags: ["Power BI", "KPIs", "Relatórios automáticos"],
  },
  {
    num: "02",
    label: "INTEGRAÇÃO",
    title: "Integração de Sistemas",
    desc: "Conectamos seu ERP, CRM, financeiro e plataformas como Conta Azul, Pipedrive, Asaas e outros — eliminando o trabalho manual.",
    tags: ["APIs", "Make / Zapier", "ERP"],
  },
  {
    num: "03",
    label: "PROCESSOS",
    title: "Otimização de Processos",
    desc: "Mapeamos, padronizamos e automatizamos seus processos para que a operação funcione com menos esforço e mais controle.",
    tags: ["BPM", "Automação", "Compliance"],
  },
  {
    num: "04",
    label: "JURÍDICO & COMPLIANCE",
    title: "Gestão Jurídica e Conformidade",
    desc: "Gestão de contratos, processos judiciais, monitoramento regulatório e gestão de riscos com dados rastreáveis.",
    tags: ["Compliance", "Auditoria", "Contratos"],
  },
  {
    num: "05",
    label: "RH & PESSOAS",
    title: "Dados e Indicadores para RH",
    desc: "Visibilidade real sobre headcount, turnover, custos com pessoas e conformidade — em tempo real, sem planilhas manuais.",
    tags: ["People Analytics", "Indicadores", "Dashboards"],
  },
  {
    num: "06",
    label: "FINANCEIRO",
    title: "Visibilidade Financeira e Controladoria",
    desc: "Consolidação de dados financeiros, DRE automatizado e painéis para Controllers e CFOs que precisam de precisão.",
    tags: ["DRE", "Controladoria", "Fluxo de caixa"],
  },
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-normal uppercase text-primary mb-4">
            O que fazemos
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px]">
            Soluções sob medida para o seu negócio
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[540px] leading-relaxed">
            Não vendemos pacotes prontos. Entendemos o seu contexto e entregamos
            o que faz sentido para você.
          </p>
        </motion.div>

        <div className="border-t border-border">
          {services.map((s, i) => (
            <motion.article
              key={s.num}
              className="group grid gap-5 border-b border-border py-8 md:grid-cols-[64px_minmax(0,1fr)] md:gap-7 lg:grid-cols-[80px_minmax(0,1fr)_260px] lg:py-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <p className="font-display text-3xl font-bold text-copper lg:text-4xl">
                {s.num}
              </p>

              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary/70">
                  {s.label}
                </p>
                <h3 className="mb-3 font-display text-xl font-bold sm:text-2xl">{s.title}</h3>
                <p className="max-w-[680px] text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {s.desc}
                </p>
              </div>

              <div className="flex flex-col items-start gap-5 md:col-start-2 lg:col-start-auto lg:justify-between">
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={`https://wa.me/5541997117276?text=${encodeURIComponent(`Olá, Laís! Gostaria de conversar sobre ${s.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Conversar no WhatsApp sobre ${s.title}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-copper"
                >
                  Falar no WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
