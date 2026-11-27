"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "#beneficios", label: "Benefícios" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#sistema", label: "O sistema" },
  { href: "#planos", label: "Planos" },
  { href: "#faq", label: "Dúvidas" },
];

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function SiteHeader({ appLoginUrl, appSignupUrl }: { appLoginUrl: string; appSignupUrl: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  // No topo o header é transparente sobre o hero escuro; ao rolar ganha fundo claro com blur.
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 12, () => false);
  const closeMenu = () => menuRef.current?.close();

  function openMenu() {
    menuRef.current?.showModal();
    setMenuOpen(true);
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) menuRef.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return <header className={`site-header ${scrolled ? "is-scrolled" : "on-dark"}`}>
    <div className="page-container flex h-[72px] items-center justify-between gap-5">
      <Brand light={!scrolled} />
      <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
        {navigation.map((item) => <a className="header-link" href={item.href} key={item.href}>{item.label}</a>)}
      </nav>
      <div className="hidden items-center gap-5 lg:flex">
        <a className="header-link header-login" href={appLoginUrl}>Entrar</a>
        <Button asChild size="sm"><a href={appSignupUrl}>Teste grátis <ArrowUpRight aria-hidden="true" /></a></Button>
      </div>
      <button aria-controls="mobile-menu" aria-expanded={menuOpen} aria-haspopup="dialog" aria-label="Abrir menu" className="grid size-11 place-items-center rounded-full lg:hidden" onClick={openMenu} type="button">
        <Menu aria-hidden="true" className="size-6" />
      </button>
    </div>
    {/* <dialog> modal nativo: prende o foco, fecha com Esc e devolve o foco ao botão. */}
    <dialog aria-label="Menu" className="menu-sheet" id="mobile-menu" onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }} onClose={() => setMenuOpen(false)} ref={menuRef}>
      <div className="menu-sheet-panel">
        <div className="flex items-center justify-between gap-4">
          <Brand />
          <button aria-label="Fechar menu" className="grid size-11 place-items-center rounded-full text-heading" onClick={closeMenu} type="button"><X aria-hidden="true" className="size-6" /></button>
        </div>
        <nav aria-label="Navegação móvel" className="mt-6">
          {navigation.map((item) => <a className="menu-sheet-link" href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>)}
        </nav>
        <div className="mt-auto grid gap-3 pt-8">
          <Button asChild><a href={appSignupUrl}>Teste grátis</a></Button>
          <Button asChild variant="outline"><a href={appLoginUrl}>Entrar</a></Button>
        </div>
      </div>
    </dialog>
  </header>;
}
