import { CabecalhoPagina, Cartao, Seccao } from '../componentes/base.jsx';
import { CartoesPlanos, CTAFinal, LigacaoSeta } from '../componentes/blocos.jsx';
import Icone from '../componentes/Icone.jsx';

const notas = [
  { icone: 'cal', t: '1.º mês grátis', d: 'Nos dois planos. Experimente com a equipa antes de pagar.' },
  { icone: 'users', t: 'Uma conta por pessoa', d: 'Cada membro tem a sua conta e o seu perfil. O histórico fica na associação.' },
  { icone: 'bld', t: 'Câmaras: grátis', d: 'A conta municipal é gratuita, para publicar as regras do concelho.' },
];

export default function Planos() {
  return (
    <>
      <CabecalhoPagina
        sobre="Planos"
        titulo="Um preço anual, sem surpresas"
        texto="Por menos do que custa perder um apoio, a burocracia do ano fica planeada. Os dois planos têm o 1.º mês grátis."
      />
      <Seccao fundo="bege" semTopo>
        <CartoesPlanos />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {notas.map((n) => (
            <Cartao key={n.t}>
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-verde-claro text-verde">
                <Icone nome={n.icone} />
              </span>
              <h2 className="mt-4 font-semibold">{n.t}</h2>
              <p className="mt-1 text-sm text-mut">{n.d}</p>
            </Cartao>
          ))}
        </div>
        <p className="mt-8 text-sm text-mut">
          Valores por associação e por ano. As quotas dos sócios registam-se na AssocIA, mas não geram faturas.{' '}
          <LigacaoSeta para="/faq">Perguntas frequentes</LigacaoSeta>
        </p>
      </Seccao>
      <CTAFinal titulo="Não sabe que plano escolher?" texto="Numa demonstração de 15 minutos vemos juntos o que faz sentido para a sua associação." />
    </>
  );
}
