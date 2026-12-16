import { useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoFull from "@/assets/LOGOS-principal-colorida-negativa.png.asset.json";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Serviços", href: "#solucoes" },
  { label: "Como funciona", href: "#processo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Sobre", href: "#sobre" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMobileNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setIsOpen(false);
    window.history.pushState(null, "", href);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  return (
    <nav className="brand-inverse fixed left-0 right-0 top-0 z-50 border-b border-foreground/10 bg-background/95 text-foreground backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <a href="#inicio" className="flex items-center" aria-label="Logos Inteligência de Negócios — início">
          <img
            src={logoFull.url}
            alt="Logos Inteligência de Negócios"
            className="h-9 w-auto sm:h-11"
            width={1744}
            height={572}
            loading="eager"
          />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <Button asChild variant="brand">
            <a
              href="https://wa.me/5541997117276"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 font-semibold"
            >
              Contato
            </a>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-foreground/10 hover:text-foreground md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-foreground/10 bg-background md:hidden"
          >
            <div className="flex flex-col gap-4 p-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileNavigation(event, link.href)}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <Button asChild variant="brand">
                <a
                  href="https://wa.me/5541997117276"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full text-center font-semibold"
                >
                  Contato
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
