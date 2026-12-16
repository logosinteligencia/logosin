import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Política de Privacidade | Logos Inteligência de Negócios</title>
        <meta name="description" content="Leia a Política de Privacidade da LOGOS Inteligência de Negócios e saiba como tratamos seus dados pessoais." />
        <link rel="canonical" href="https://logosinteligencianegocios.com.br/politica-de-privacidade" />
        <meta property="og:title" content="Política de Privacidade | Logos Inteligência de Negócios" />
        <meta property="og:description" content="Leia a Política de Privacidade da LOGOS Inteligência de Negócios." />
        <meta property="og:url" content="https://logosinteligencianegocios.com.br/politica-de-privacidade" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="pt-28 pb-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Política de Privacidade
            </h1>
            <p className="text-sm text-muted-foreground mb-12">
              Logos Inteligência de Negócios
            </p>

            <div className="prose prose-lg max-w-none text-foreground">
              <p className="text-muted-foreground mb-8">
                Última atualização: agosto de 2026
              </p>

              <p className="mb-6">
                A Logos Inteligência de Negócios coleta dados pessoais como nome, e-mail profissional e cargo quando você preenche formulários em nossos canais de comunicação.
              </p>

              <p className="mb-6">
                <strong>Finalidade:</strong> os dados coletados são utilizados exclusivamente para envio de materiais solicitados e comunicações sobre nossos produtos e serviços.
              </p>

              <p className="mb-6">
                <strong>Compartilhamento:</strong> seus dados não são compartilhados com terceiros sem seu consentimento expresso.
              </p>

              <p className="mb-6">
                <strong>Seus direitos:</strong> você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail{" "}
                <a href="mailto:lais@logosinteligencianegocios.com.br" className="text-primary hover:underline">
                  lais@logosinteligencianegocios.com.br
                </a>.
              </p>

              <p className="mb-6">
                Em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
