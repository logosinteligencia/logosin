import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="contato" className="brand-inverse py-28 bg-background text-foreground relative overflow-hidden text-center">

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold tracking-normal uppercase text-primary mb-4">
            Vamos conversar?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold max-w-[700px] mx-auto mb-5">
            Pronto para ter clareza sobre o seu negócio?
          </h2>
          <p className="text-muted-foreground max-w-[480px] mx-auto mb-10 leading-relaxed">
            Uma conversa de 30 minutos pode mostrar exatamente onde estão os seus
            maiores gargalos — e como resolvê-los.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" variant="brand"><a
              href="https://wa.me/5541997117276"
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 font-semibold"
            >
              Falar pelo WhatsApp
            </a></Button>
            <Button asChild size="lg" variant="outline"><a
              href="mailto:lais@logosinteligencianegocios.com.br"
              className="h-12 border-foreground/20 bg-transparent text-foreground hover:bg-muted hover:text-foreground"
            >
              Enviar e-mail →
            </a></Button>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
