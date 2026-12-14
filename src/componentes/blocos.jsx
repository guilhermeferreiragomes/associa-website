import { Link } from 'react-router-dom';
import { noticias, planos, videoPitchUrl } from '../conteudo.js';
import { Botao, Cartao, Etiqueta } from './base.jsx';
import Icone from './Icone.jsx';

/** CTA secundário no fim das páginas. */
export function CTAFinal({
  titulo = 'Traga a sua última ata e veja os prazos que estão a chegar.',
  texto = 'Mostramos-lhe a AssocIA em 15 minutos, com um evento da sua associação. Sem compromisso.',
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-verde px-8 py-12 text-white md:flex-row md:items-center md:px-12">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-tight font-semibold md:text-3xl">{titulo}</h2>
            <p className="mt-3 text-white/80">{texto}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Botao para="/demonstracao" variante="branco" grande>
              Pedir demonstração
            </Botao>
            <Botao para="/planos" variante="verde" grande className="border-[1.5px] border-white/40">
              Ver planos
            </Botao>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CartoesPlanos({ comBotao = true }) {
  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {planos.map((p) => (
        <div
          key={p.nome}
          className={`relative flex flex-col rounded-[22px] bg-white p-7 ${
            p.recomendado ? 'border-[1.5px] border-verde shadow-[0_20px_60px_-35px_rgba(70,105,90,0.6)]' : ''
          }`}
        >
          {p.recomendado && (
            <span className="absolute -top-3 left-7 rounded-full bg-tinta px-3 py-1 text-xs font-semibold text-white">
              Recomendado
            </span>
          )}
          <p className="text-sm font-semibold text-mut">{p.nome}</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tight">{p.preco}</span>
            <span className="text-mut">por ano</span>
          </p>
          <p className="mt-1 text-sm text-mut2">{p.equivalente} · 1.º mês grátis</p>
          <p className="mt-4 text-sm text-mut">{p.para}</p>
          <ul className="mt-5 flex flex-1 flex-col gap-3 text-sm">
            {p.itens.map((i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Icone nome="check" className="mt-0.5 size-4 text-verde" />
                {i}
              </li>
            ))}
          </ul>
          {comBotao && (
            <Botao para="/demonstracao" variante={p.recomendado ? 'escuro' : 'claro'} className="mt-7 w-full">
              Pedir demonstração
            </Botao>
          )}
        </div>
      ))}
    </div>
  );
}

export function ListaNoticias({ limite }) {
  const lista = limite ? noticias.slice(0, limite) : noticias;
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {lista.map((n) => (
        <Cartao key={n.titulo} className="flex flex-col border border-linha">
          <Etiqueta cor="creme" className="self-start">
            {n.data}
          </Etiqueta>
          <h3 className="mt-4 text-lg leading-snug font-semibold">{n.titulo}</h3>
          <p className="mt-2 text-sm leading-relaxed text-mut">{n.texto}</p>
        </Cartao>
      ))}
    </div>
  );
}

export function Video() {
  if (videoPitchUrl) {
    return (
      <div className="aspect-video overflow-hidden rounded-[22px] bg-tinta">
        <iframe
          src={videoPitchUrl}
          title="Vídeo pitch da AssocIA"
          className="size-full"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-4 rounded-[22px] bg-tinta text-white">
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-white/10">
        <Icone nome="play" className="size-7" />
      </span>
      <p className="text-sm text-white/70">Vídeo pitch · [inserir link]</p>
    </div>
  );
}

export function LigacaoSeta({ para, children }) {
  return (
    <Link to={para} className="inline-flex items-center gap-2 text-sm font-semibold text-verde hover:text-verde-escuro">
      {children}
      <Icone nome="seta" className="size-4" />
    </Link>
  );
}
