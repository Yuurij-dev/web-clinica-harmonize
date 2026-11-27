import { Brand } from "@/components/brand";
import { appPrivacyUrl, appTermsUrl } from "@/lib/links";

export function Footer({ appLoginUrl, appSignupUrl }: { appLoginUrl: string; appSignupUrl: string }) {
  return <footer className="site-footer on-dark"><div className="page-container">
    <div className="footer-grid">
      <div className="footer-brand"><Brand light /><p>Gestão para clínicas, com mais clareza em cada etapa.</p></div>
      <div><h3>Explore</h3><a href="#beneficios">Benefícios</a><a href="#funcionalidades">Funcionalidades</a><a href="#sistema">O sistema</a></div>
      <div><h3>Harmonize+</h3><a href="#planos">Planos</a><a href="#faq">Dúvidas frequentes</a><a href={appSignupUrl}>Teste grátis</a></div>
      <div><h3>Sua conta</h3><a href={appLoginUrl}>Entrar no sistema</a><a href="#inicio">Voltar ao início</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Harmonize+. Todos os direitos reservados.</span>
      <nav aria-label="Documentos legais" className="footer-legal">
        <a href={appTermsUrl}>Termos de Uso</a>
        <a href={appPrivacyUrl}>Política de Privacidade</a>
      </nav>
    </div>
  </div></footer>;
}
