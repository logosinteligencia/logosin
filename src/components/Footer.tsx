import logoIcon from "@/assets/LOGOS-simbolo-colorida-negativa.svg.asset.json";

const Footer = () => {
  return (
    <footer className="brand-inverse py-8 border-t border-border bg-background text-foreground">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-2">
          <img src={logoIcon.url} alt="Logos Inteligência de Negócios" className="h-10 w-10 object-contain" width={500} height={500} />
          <span className="text-sm font-semibold">Inteligência de Negócios</span>
        </a>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Logos Inteligência de Negócios
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="https://wa.me/5541997117276"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://linkedin.com/company/logosinteligencia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/logosinteligencia/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Instagram
          </a>
          <a
            href="/politica-de-privacidade.html"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
