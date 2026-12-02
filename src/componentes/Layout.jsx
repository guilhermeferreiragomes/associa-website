import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { contactos, navegacao } from "../conteudo.js";
import { Botao } from "./base.jsx";
import Icone from "./Icone.jsx";

function Logo({ claro = false }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2"
      aria-label="AssocIA, página inicial"
    >
      <img src="./logo-marca.png" alt="" className="h-8 w-auto" />
      <span
        className={`text-xl font-bold tracking-tight ${claro ? "text-white" : "text-verde-logo"}`}
      >
        Assoc<span className="text-dourado">IA</span>
      </span>
    </Link>
  );
}

function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setAberto(false);
  }, [pathname]);

  const ligacao = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-verde ${isActive ? "text-verde" : "text-tinta"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-linha bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />
        <nav
          aria-label="Principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {navegacao.map((n) => (
            <NavLink key={n.para} to={n.para} className={ligacao}>
              {n.rotulo}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Botao para="/demonstracao">Pedir demonstração</Botao>
        </div>
        <button
          className="inline-flex size-11 items-center justify-center rounded-full bg-fundo lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-movel"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((a) => !a)}
        >
          <Icone nome={aberto ? "x" : "menu"} />
        </button>
      </div>
      {aberto && (
        <nav
          id="menu-movel"
          aria-label="Principal"
          className="border-t border-linha bg-white px-5 pb-6 lg:hidden"
        >
          <ul className="flex flex-col py-2">
            {navegacao.map((n) => (
              <li key={n.para}>
                <NavLink
                  to={n.para}
                  className={({ isActive }) =>
                    `block py-3 text-base font-medium ${isActive ? "text-verde" : ""}`
                  }
                >
                  {n.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
          <Botao para="/demonstracao" className="w-full">
            Pedir demonstração
          </Botao>
        </nav>
      )}
    </header>
  );
}

function Rodape() {
  const grupos = [
    {
      titulo: "Produto",
      itens: [
        { rotulo: "Funcionalidades", para: "/funcionalidades" },
        { rotulo: "Planos", para: "/planos" },
        { rotulo: "Para câmaras", para: "/camaras" },
      ],
    },
    {
      titulo: "AssocIA",
      itens: [
        { rotulo: "Sobre nós", para: "/sobre" },
        { rotulo: "Notícias", para: "/noticias" },
        { rotulo: "Perguntas frequentes", para: "/faq" },
      ],
    },
    {
      titulo: "Contacto",
      itens: [
        { rotulo: "Pedir demonstração", para: "/demonstracao" },
        { rotulo: "Privacidade", para: "/privacidade" },
      ],
    },
  ];
  return (
    <footer className="bg-tinta text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo claro />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Menos papelada, mais associação! Prazos, licenças e sócios da sua
            associação num só sítio.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-white/80">
            <a
              href={`mailto:${contactos.email}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <Icone nome="mail" className="size-4" />
              {contactos.email}
            </a>
            <a
              href={contactos.instagramUrl}
              className="inline-flex items-center gap-2 hover:text-white"
              rel="noopener"
              target="_blank"
            >
              <Icone nome="insta" className="size-4" />
              {contactos.instagram}
            </a>
          </div>
        </div>
        {grupos.map((g) => (
          <div key={g.titulo}>
            <p className="text-xs font-semibold tracking-[1px] text-white/50 uppercase">
              {g.titulo}
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {g.itens.map((i) => (
                <li key={i.para}>
                  <Link to={i.para} className="text-white/80 hover:text-white">
                    {i.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-white/50 sm:flex-row sm:justify-between sm:px-8">
          <p>Todos os direitos reservados © 2026 AssocIA</p>
          <p>
            Projeto da UC Conceção e Viabilidade de Projeto de Base Tecnológica
            · {contactos.local}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      {/* Botão e não ligação "#...": com HashRouter, um "#" mudaria de página. */}
      <button
        type="button"
        onClick={() => document.getElementById("conteudo")?.focus()}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar para o conteúdo
      </button>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Rodape />
    </>
  );
}
