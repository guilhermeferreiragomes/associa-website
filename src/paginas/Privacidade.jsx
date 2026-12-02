import { contactos } from '../conteudo.js';
import { CabecalhoPagina, Seccao } from '../componentes/base.jsx';

export default function Privacidade() {
  return (
    <>
      <CabecalhoPagina sobre="Privacidade" titulo="Como tratamos os seus dados" />
      <Seccao>
        <div className="max-w-3xl space-y-5 text-sm leading-relaxed text-mut">
          <p>
            Este site recolhe dados pessoais apenas no formulário "Pedir demonstração": nome, email, associação ou câmara,
            concelho e, se os indicar, telemóvel, cargo e mensagem.
          </p>
          <p>
            Usamos estes dados só para responder ao seu pedido e marcar a demonstração. Não os vendemos nem os usamos para
            publicidade. O envio do formulário passa pelo serviço Formspree.
          </p>
          <p>
            Pode pedir para consultar, corrigir ou apagar os seus dados a qualquer momento, escrevendo para{' '}
            <a href={`mailto:${contactos.email}`} className="font-medium text-verde underline">
              {contactos.email}
            </a>
            .
          </p>
          <p>Este site não usa cookies de publicidade nem de análise.</p>
        </div>
      </Seccao>
    </>
  );
}
