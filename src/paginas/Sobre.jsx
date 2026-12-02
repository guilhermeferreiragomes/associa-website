import { atributos, equipa, licenciatura } from '../conteudo.js';
import { CabecalhoPagina, Iniciais, Seccao, Titulo } from '../componentes/base.jsx';
import { CTAFinal, Video } from '../componentes/blocos.jsx';

export default function Sobre() {
  return (
    <>
      <CabecalhoPagina
        sobre="Sobre nós"
        titulo="Devolver o tempo aos voluntários, para se dedicarem à associação"
        texto="Somos sete estudantes do Iscte. Conhecemos o problema de perto, numa associação de jovens do Sardoal, e foi por isso que criámos a AssocIA."
      />
      <Seccao>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold text-verde">A nossa história</h2>
            <p className="mt-3 text-sm leading-relaxed text-mut">
              Numa associação de jovens, organizar uma festa com música obrigava a tratar com a câmara, a SPA, a Audiogest
              e a seguradora, cada uma com o seu prazo. A informação estava em papéis, em grupos de WhatsApp e na memória
              de quem já tinha feito. A cada nova direção, começava-se do zero.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-verde">Missão</h2>
            <p className="mt-3 text-sm leading-relaxed text-mut">
              Dar a quem dirige uma associação a certeza de saber o que tratar, com quem e até quando, para que nenhum
              prazo seja esquecido e o conhecimento passe de direção para direção.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-verde">Visão</h2>
            <p className="mt-3 text-sm leading-relaxed text-mut">
              Que cada associação tenha a burocracia do ano planeada e que cada concelho partilhe as suas regras com todas as
              associações, a partir dos modelos da própria câmara.
            </p>
          </div>
        </div>
      </Seccao>
      <Seccao fundo="bege">
        <Titulo sobre="Valores" titulo="Confiável, simples e próxima" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {atributos.map((a) => (
            <div key={a.titulo} className="rounded-[22px] bg-white p-6">
              <h3 className="text-lg font-semibold">{a.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mut">{a.texto}</p>
            </div>
          ))}
        </div>
      </Seccao>
      <Seccao>
        <Titulo sobre="Equipa" titulo="Quem está por trás da AssocIA" texto={`Licenciatura em ${licenciatura}.`} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {equipa.map((p) => (
            <li key={p.nome} className="flex items-center gap-4 rounded-[22px] border border-linha p-5">
              <Iniciais nome={p.nome} className="size-14 text-lg" />
              <div>
                <p className="font-semibold">{p.nome}</p>
                <p className="text-sm text-mut">{p.funcao}</p>
              </div>
            </li>
          ))}
        </ul>
      </Seccao>
      <Seccao fundo="bege">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Titulo
            sobre="Vídeo"
            titulo="A AssocIA em menos de 3 minutos"
            texto="Do grupo de WhatsApp em pânico à festa com tudo tratado a tempo."
          />
          <Video />
        </div>
      </Seccao>
      <CTAFinal />
    </>
  );
}
