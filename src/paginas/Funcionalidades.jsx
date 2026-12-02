import { comparacao, funcionalidades } from '../conteudo.js';
import { CabecalhoPagina, EtiquetaIA, Seccao, Titulo } from '../componentes/base.jsx';
import { CTAFinal } from '../componentes/blocos.jsx';
import Icone from '../componentes/Icone.jsx';
import { CartaoAlerta, CartaoChecklist, CartaoPropostaIA, CartaoSocios } from '../componentes/ilustracoes.jsx';

const ILUSTRACAO = {
  calendario: <CartaoPropostaIA />,
  licencas: <CartaoChecklist />,
  socios: <CartaoSocios />,
};

function Celula({ valor }) {
  if (valor === true) return <Icone nome="check" className="mx-auto size-5 text-verde" aria-label="Sim" />;
  if (valor === 'parcial') return <span className="text-xs font-medium text-creme-texto">Em parte</span>;
  return <span className="text-mut2" aria-label="Não">—</span>;
}

export default function Funcionalidades() {
  return (
    <>
      <CabecalhoPagina
        sobre="Funcionalidades"
        titulo="O que tratar, com quem e até quando"
        texto="Três funcionalidades principais e alertas por email antes de cada prazo. Pensadas para voluntários sem formação administrativa."
      />
      {funcionalidades.map((f, i) => (
        <Seccao key={f.id} id={f.id} fundo={i % 2 ? 'bege' : 'branco'}>
          <div className={`grid items-center gap-12 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-verde-claro text-verde">
                  <Icone nome={f.icone} />
                </span>
                {f.ia && <EtiquetaIA>IA</EtiquetaIA>}
              </div>
              <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-tight">{f.titulo}</h2>
              <p className="mt-4 text-lg leading-relaxed text-mut">{f.resumo}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {f.detalhe.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm">
                    <Icone nome="check" className="mt-0.5 size-4 text-verde" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className={i % 2 ? '' : 'rounded-[28px] bg-fundo p-4 sm:p-6'}>{ILUSTRACAO[f.id]}</div>
          </div>
        </Seccao>
      ))}
      <Seccao>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-vermelho-claro text-vermelho">
              <Icone nome="bell" />
            </span>
            <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-tight">Alertas por email, a tempo</h2>
            <p className="mt-4 text-lg leading-relaxed text-mut">
              30, 15 e 7 dias antes de cada prazo, o aviso chega a quem trata dele: a Direção, a Mesa da AG ou os
              colaboradores do evento.
            </p>
          </div>
          <div className="flex justify-center rounded-[28px] bg-fundo p-6">
            <CartaoAlerta />
          </div>
        </div>
      </Seccao>
      <Seccao fundo="bege">
        <Titulo
          sobre="Comparação"
          titulo="Os programas que existem tratam de sócios. A AssocIA trata da burocracia."
          texto="A alternativa de referência continua a ser o papel, o Excel e os telefonemas para a câmara."
        />
        <div className="mt-10 overflow-x-auto rounded-[22px] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="px-5 py-4 text-left text-[11px] font-semibold tracking-[0.8px] text-mut2 uppercase" scope="col">
                  <span className="sr-only">Critério</span>
                </th>
                {comparacao.colunas.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className={`px-4 py-4 text-center text-xs font-semibold ${c === 'AssocIA' ? 'bg-verde-claro text-verde-escuro' : 'text-mut'}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparacao.linhas.map((l) => (
                <tr key={l.criterio} className="border-t border-[#EEECE6]">
                  <th scope="row" className="px-5 py-4 text-left font-medium">
                    {l.criterio}
                  </th>
                  {l.valores.map((v, i) => (
                    <td key={i} className={`px-4 py-4 text-center ${i === l.valores.length - 1 ? 'bg-verde-claro/60' : ''}`}>
                      <Celula valor={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-mut2">
          Software de sócios: por exemplo SM Sócios, QuotaGest, Portal do Sócio ou AssoConnect. Portais públicos: ePortugal,
          IGAC e balcões das câmaras. IA generalista: assistentes como o ChatGPT.
        </p>
      </Seccao>
      <CTAFinal />
    </>
  );
}
