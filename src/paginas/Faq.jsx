import { useId, useState } from 'react';
import { faq } from '../conteudo.js';
import { CabecalhoPagina, Seccao } from '../componentes/base.jsx';
import { CTAFinal } from '../componentes/blocos.jsx';
import Icone from '../componentes/Icone.jsx';

function Pergunta({ p, r }) {
  const [aberta, setAberta] = useState(false);
  const id = useId();
  return (
    <li className="border-t border-linha first:border-t-0">
      <h2>
        <button
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold"
          aria-expanded={aberta}
          aria-controls={id}
          onClick={() => setAberta((a) => !a)}
        >
          {p}
          <span className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-fundo">
            <Icone nome={aberta ? 'menos' : 'mais'} className="size-4" />
          </span>
        </button>
      </h2>
      <div id={id} hidden={!aberta} className="pb-5 text-sm leading-relaxed text-mut">
        {r}
      </div>
    </li>
  );
}

export default function Faq() {
  return (
    <>
      <CabecalhoPagina sobre="Perguntas frequentes" titulo="Dúvidas sobre a AssocIA" />
      <Seccao>
        <ul className="mx-auto max-w-3xl">
          {faq.map((f) => (
            <Pergunta key={f.p} {...f} />
          ))}
        </ul>
      </Seccao>
      <CTAFinal titulo="Não encontrou a resposta?" texto="Peça uma demonstração e tire as dúvidas com a equipa." />
    </>
  );
}
