import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BubbleBackdrop } from "@/components/landing/bubble-backdrop";
import { ProductPreview } from "@/components/product-preview";

export function Hero({ appSignupUrl }: { appSignupUrl: string }) {
  return <section className="hero-section on-dark" id="inicio">
    <BubbleBackdrop />
    <div className="page-container hero-grid">
      <div className="hero-copy">
        <p className="hero-eyebrow">GESTÃO PARA CLÍNICAS</p>
        <h1>Harmonize<span>+</span></h1>
        <p className="hero-statement">Sua clínica em ordem.<br />Você no seu melhor.</p>
        <p className="hero-description">Agenda, clientes e gestão no mesmo lugar para uma rotina mais leve e decisões mais claras.</p>
        <div className="hero-actions">
          <Button asChild size="lg"><a href={appSignupUrl}><span className="hero-button-long">Começar teste grátis</span><span className="hero-button-short">Teste grátis</span><ArrowRight aria-hidden="true" /></a></Button>
          <Button asChild size="lg" variant="onDark"><a href="#sistema"><Play aria-hidden="true" className="fill-current" /><span className="hero-button-long">Conhecer o sistema</span><span className="hero-button-short">Ver o sistema</span></a></Button>
        </div>
        <p className="hero-note">3 dias para explorar o Harmonize+.</p>
      </div>
      <div className="hero-visual"><ProductPreview compact view="agenda" /><span className="preview-caption">Prévia ilustrativa do sistema</span></div>
    </div>
  </section>;
}
