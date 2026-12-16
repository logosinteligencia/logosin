import { motion } from "framer-motion";
import { BarChart3, Clock, Link2, Puzzle, Eye, ClipboardList } from "lucide-react";

const dores = [
  {
    icon: BarChart3,
    title: "Dados espalhados em planilhas",
    desc: "Informações em Excel, e-mail e sistemas diferentes — sem uma visão unificada do negócio.",
  },
  {
    icon: Clock,
    title: "Relatórios que chegam tarde",
    desc: "Quando o relatório fica pronto, a decisão já era pra ter sido tomada ontem.",
  },
  {
    icon: Link2,
    title: "Sistemas que não conversam",
    desc: "ERP, CRM, financeiro, RH — cada um no seu mundo, sem integração entre eles.",
  },
  {
    icon: Puzzle,
    title: "Processos que dependem de pessoas",
    desc: "Se a pessoa chave sair, o processo vai junto. Falta padronização e rastreabilidade.",
  },
  {
    icon: Eye,
    title: "Falta de visibilidade estratégica",
    desc: "Você não sabe, em tempo real, como está a saúde financeira e operacional da sua empresa.",
  },
  {
    icon: ClipboardList,
    title: "Compliance e auditoria difíceis",
    desc: "Rastrear evidências e garantir conformidade consome horas — e ainda gera risco.",
  },
];

const DoresSection = () => {
  return (
    <section className="py-24 bg-section-soft border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-normal uppercase text-primary mb-4">
            Você se identifica?
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold max-w-[640px]">
            Esses problemas travam o crescimento do seu negócio
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[540px] leading-relaxed">
            Se você responde "sim" para algum desses, a Logos pode te ajudar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dores.map((d, i) => (
            <motion.div
              key={d.title}
              className="p-7 rounded-lg bg-background border border-border hover:border-primary/30 hover:bg-primary/[0.03] transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="w-11 h-11 rounded-lg bg-copper flex items-center justify-center mb-5">
                <d.icon className="text-petroleum" size={20} />
              </div>
              <h3 className="font-display font-bold text-base mb-2">{d.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoresSection;
