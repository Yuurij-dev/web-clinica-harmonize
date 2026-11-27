import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BubbleBackdrop } from "@/components/landing/bubble-backdrop";

export function FinalCTA({ appSignupUrl }: { appSignupUrl: string }) {
  return <section className="final-cta on-dark">
    <BubbleBackdrop />
    <div className="page-container final-cta-inner">
      <div><p className="eyebrow">COMECE AGORA</p><h2>Sua clínica merece<br />uma rotina mais leve.</h2><p className="final-cta-text">Descubra uma forma mais clara de cuidar da gestão.</p></div>
      <div className="final-cta-action"><Button asChild size="lg"><a href={appSignupUrl}>Começar teste grátis <ArrowRight aria-hidden="true" /></a></Button><span>Explore por 3 dias.</span></div>
    </div>
  </section>;
}
