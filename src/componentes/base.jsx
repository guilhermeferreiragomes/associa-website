import { Link } from 'react-router-dom';
import Icone from './Icone.jsx';

const ESTILOS = {
  escuro: 'bg-tinta text-white hover:bg-black',
  verde: 'bg-verde text-white hover:bg-verde-escuro',
  claro: 'bg-white text-tinta border-[1.5px] border-[#D8D5CC] hover:border-tinta',
  branco: 'bg-white text-tinta hover:bg-fundo',
};

/** Botão em pílula; com `para` é uma ligação interna. */
export function Botao({ para, href, variante = 'escuro', grande = false, className = '', children, ...resto }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors ${
    grande ? 'h-13 px-8 text-[15px]' : 'h-11 px-6 text-sm'
  } ${ESTILOS[variante]} ${className}`;
  if (para) {
    return (
      <Link to={para} className={classes} {...resto}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...resto}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...resto}>
      {children}
    </button>
  );
}

export function Etiqueta({ cor = 'verde', className = '', children }) {
  const cores = {
    verde: 'bg-verde-claro text-verde-escuro',
    vermelho: 'bg-vermelho-claro text-vermelho',
    creme: 'bg-creme text-creme-texto',
    azul: 'bg-white text-azul border border-azul font-medium',
    cinza: 'bg-[#E9E7E1] text-[#5A5A56]',
  };
  return (
    <span
      className={`inline-flex min-h-6 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${cores[cor]} ${className}`}
    >
      {children}
    </span>
  );
}

export function EtiquetaIA({ children = 'Proposta da IA' }) {
  return (
    <Etiqueta cor="azul">
      <Icone nome="spark" className="size-3.5" />
      {children}
    </Etiqueta>
  );
}

/** Secção com largura máxima e espaçamento vertical. */
export function Seccao({ id, fundo = 'branco', semTopo = false, className = '', children }) {
  const fundos = { branco: 'bg-white', bege: 'bg-fundo', escuro: 'bg-tinta text-white' };
  return (
    <section id={id} className={`${fundos[fundo]} ${className}`}>
      <div className={`mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24 ${semTopo ? 'pt-0 md:pt-0' : ''}`}>{children}</div>
    </section>
  );
}

export function Titulo({ sobre, titulo, texto, centro = false, className = '' }) {
  return (
    <div className={`${centro ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {sobre && <p className="mb-3 text-xs font-semibold tracking-[1px] text-mut2 uppercase">{sobre}</p>}
      <h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl">{titulo}</h2>
      {texto && <p className="mt-4 text-base leading-relaxed text-mut md:text-lg">{texto}</p>}
    </div>
  );
}

/** Cabeçalho das páginas interiores. */
export function CabecalhoPagina({ sobre, titulo, texto }) {
  return (
    <section className="bg-fundo">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-8 md:pt-20 md:pb-16">
        {sobre && <p className="mb-3 text-xs font-semibold tracking-[1px] text-mut2 uppercase">{sobre}</p>}
        <h1 className="max-w-3xl text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl">{titulo}</h1>
        {texto && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mut">{texto}</p>}
      </div>
    </section>
  );
}

export function Cartao({ className = '', children }) {
  return <div className={`rounded-[22px] bg-white p-6 ${className}`}>{children}</div>;
}

export function Iniciais({ nome, className = '' }) {
  const ini = nome
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join('');
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-verde-medio font-semibold text-[#1d3a2a] ${className}`}
      aria-hidden="true"
    >
      {ini}
    </span>
  );
}
