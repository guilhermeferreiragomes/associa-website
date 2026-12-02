import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { contactos, formspreeId } from '../conteudo.js';
import { Botao, CabecalhoPagina, Cartao, Seccao } from '../componentes/base.jsx';
import Icone from '../componentes/Icone.jsx';

const campo =
  'h-12 w-full rounded-full border-[1.2px] border-[#D8D5CC] bg-white px-5 text-sm placeholder:text-mut2 focus:border-verde focus:outline-none';

function Campo({ id, rotulo, opcional, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold">
        {rotulo} {opcional && <span className="font-normal text-mut2">(opcional)</span>}
      </label>
      {children}
    </div>
  );
}

const oQueAcontece = [
  { icone: 'mail', t: 'Respondemos em 2 dias úteis', d: 'Para combinar dia e hora, presencial ou por videochamada.' },
  { icone: 'clock', t: 'Demonstração de 15 minutos', d: 'Com um evento ou uma ata da sua associação, se quiser.' },
  { icone: 'shield', t: 'Sem compromisso', d: 'Depois, se fizer sentido, o 1.º mês é grátis.' },
];

export default function Demonstracao() {
  const [params] = useSearchParams();
  const [perfil, setPerfil] = useState(params.get('perfil') === 'camara' ? 'camara' : 'associacao');
  const [estado, setEstado] = useState('inicial'); // inicial | a_enviar | enviado | erro | sem_formulario

  async function enviar(e) {
    e.preventDefault();
    if (!formspreeId) {
      setEstado('sem_formulario');
      return;
    }
    setEstado('a_enviar');
    try {
      const resposta = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      });
      setEstado(resposta.ok ? 'enviado' : 'erro');
    } catch {
      setEstado('erro');
    }
  }

  const camara = perfil === 'camara';

  return (
    <>
      <CabecalhoPagina
        sobre="Pedir demonstração"
        titulo="Veja a AssocIA a funcionar com a sua associação"
        texto="Deixe-nos o seu contacto. Marcamos uma demonstração de 15 minutos, à sua medida."
      />
      <Seccao fundo="bege" semTopo>
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Cartao className="p-7 md:p-9">
            {estado === 'enviado' ? (
              <div className="py-10 text-center" role="status">
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-verde-claro text-verde">
                  <Icone nome="check" className="size-7" />
                </span>
                <h2 className="mt-5 text-2xl font-semibold">Pedido enviado</h2>
                <p className="mt-2 text-mut">Obrigado! Entramos em contacto nos próximos 2 dias úteis.</p>
                <Botao para="/" variante="claro" className="mt-6">
                  Voltar ao início
                </Botao>
              </div>
            ) : (
              <form onSubmit={enviar} className="flex flex-col gap-5" noValidate={false}>
                <fieldset>
                  <legend className="mb-2 text-[13px] font-semibold">Quem é?</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      ['associacao', 'Faço parte de uma associação'],
                      ['camara', 'Trabalho numa câmara'],
                    ].map(([v, r]) => (
                      <label
                        key={v}
                        className={`inline-flex h-10 cursor-pointer items-center rounded-full border-[1.2px] px-5 text-sm font-medium ${
                          perfil === v ? 'border-verde bg-verde text-white' : 'border-[#D8D5CC] bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="perfil"
                          value={v}
                          checked={perfil === v}
                          onChange={() => setPerfil(v)}
                          className="sr-only"
                        />
                        {r}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Campo id="nome" rotulo="Nome">
                    <input id="nome" name="nome" required autoComplete="name" className={campo} />
                  </Campo>
                  <Campo id="email" rotulo="Email">
                    <input id="email" name="email" type="email" required autoComplete="email" className={campo} />
                  </Campo>
                  <Campo id="entidade" rotulo={camara ? 'Câmara municipal' : 'Associação'}>
                    <input id="entidade" name="entidade" required className={campo} />
                  </Campo>
                  <Campo id="concelho" rotulo="Concelho">
                    <input id="concelho" name="concelho" required className={campo} />
                  </Campo>
                  <Campo id="telemovel" rotulo="Telemóvel" opcional>
                    <input id="telemovel" name="telemovel" type="tel" autoComplete="tel" className={campo} />
                  </Campo>
                  <Campo id="cargo" rotulo={camara ? 'Serviço' : 'Cargo na associação'} opcional>
                    <input id="cargo" name="cargo" className={campo} />
                  </Campo>
                </div>
                <Campo id="mensagem" rotulo="O que gostava de ver?" opcional>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={4}
                    placeholder={camara ? 'Ex.: como publicar os modelos de pedido do concelho' : 'Ex.: vamos organizar uma festa com DJ em julho'}
                    className="w-full rounded-[22px] border-[1.2px] border-[#D8D5CC] bg-white px-5 py-3 text-sm placeholder:text-mut2 focus:border-verde focus:outline-none"
                  />
                </Campo>
                <label className="flex items-start gap-3 text-sm text-mut">
                  <input type="checkbox" name="consentimento" value="sim" required className="mt-0.5 size-4 accent-verde" />
                  <span>
                    Aceito que a AssocIA use estes dados só para responder a este pedido.{' '}
                    <Link to="/privacidade" className="font-medium text-verde underline">
                      Privacidade
                    </Link>
                  </span>
                </label>
                {/* Campo escondido contra spam (Formspree). */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                {estado === 'erro' && (
                  <p role="alert" className="rounded-2xl bg-vermelho-claro px-4 py-3 text-sm text-vermelho">
                    Não foi possível enviar o pedido. Tente novamente ou escreva para {contactos.email}.
                  </p>
                )}
                {estado === 'sem_formulario' && (
                  <p role="alert" className="rounded-2xl bg-creme px-4 py-3 text-sm text-creme-texto">
                    O formulário ainda não está ligado. Por agora, escreva-nos para{' '}
                    <a href={`mailto:${contactos.email}`} className="font-semibold underline">
                      {contactos.email}
                    </a>
                    .
                  </p>
                )}
                <Botao type="submit" grande className="self-start" disabled={estado === 'a_enviar'}>
                  {estado === 'a_enviar' ? 'A enviar…' : 'Pedir demonstração'}
                </Botao>
              </form>
            )}
          </Cartao>
          <div className="flex flex-col gap-5">
            {oQueAcontece.map((o) => (
              <div key={o.t} className="flex gap-4">
                <span className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-white text-verde">
                  <Icone nome={o.icone} />
                </span>
                <div>
                  <h2 className="font-semibold">{o.t}</h2>
                  <p className="text-sm text-mut">{o.d}</p>
                </div>
              </div>
            ))}
            <Cartao className="mt-2">
              <p className="text-xs font-semibold tracking-[1px] text-mut2 uppercase">Contactos</p>
              <a href={`mailto:${contactos.email}`} className="mt-3 flex items-center gap-2 text-sm font-medium">
                <Icone nome="mail" className="size-4 text-verde" />
                {contactos.email}
              </a>
              <a href={contactos.instagramUrl} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 text-sm font-medium">
                <Icone nome="insta" className="size-4 text-verde" />
                {contactos.instagram}
              </a>
              <p className="mt-2 flex items-center gap-2 text-sm text-mut">
                <Icone nome="pin" className="size-4 text-verde" />
                {contactos.local}
              </p>
            </Cartao>
          </div>
        </div>
      </Seccao>
    </>
  );
}
