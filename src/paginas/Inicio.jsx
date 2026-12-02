import {
  atributos,
  extras,
  funcionalidades,
  passos,
  problema,
} from "../conteudo.js";
import {
  Botao,
  Cartao,
  Etiqueta,
  EtiquetaIA,
  Seccao,
  Titulo,
} from "../componentes/base.jsx";
import {
  CartoesPlanos,
  CTAFinal,
  LigacaoSeta,
  ListaNoticias,
  Video,
} from "../componentes/blocos.jsx";
import Icone from "../componentes/Icone.jsx";
import {
  CartaoProximosPrazos,
  CartaoRegra,
} from "../componentes/ilustracoes.jsx";

function Hero() {
  return (
    <section className="bg-fundo">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <Etiqueta className="py-1">
            Para associações juvenis, desportivas, culturais e recreativas
          </Etiqueta>
          <h1 className="mt-5 text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-[68px]">
            Nenhum prazo <span className="text-azul">esquecido.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mut">
            Que licenças pedir, a quem e até quando? A AssocIA diz-lhe, junta os
            prazos e os sócios da associação num só sítio e avisa antes de cada
            prazo.{" "}
            <b className="font-semibold text-tinta">
              Menos papelada, mais associação!
            </b>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Botao para="/demonstracao" grande>
              Pedir demonstração
            </Botao>
            <Botao para="/funcionalidades" variante="claro" grande>
              Ver como funciona
            </Botao>
          </div>
          <p className="mt-4 text-sm text-mut2">
            Demonstração de 15 minutos, 1º mês grátis, sem compromisso
          </p>
        </div>
        <div className="relative">
          <CartaoProximosPrazos />
          <div className="relative mt-4 ml-auto w-fit rounded-2xl border-[1.5px] border-verde bg-white px-4 py-3 shadow-lg sm:-mr-4">
            <EtiquetaIA>Gerado pela IA</EtiquetaIA>
            <p className="mt-2 text-sm font-medium">
              A IA encontrou 3 prazos na ata n.º 12
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Problema() {
  return (
    <Seccao>
      <Titulo
        sobre="O problema"
        titulo="Quem dirige uma associação fá-lo por gosto. A burocracia não espera por isso."
        texto="Um prazo falhado custa um apoio, uma coima ou o cancelamento do evento. E ninguém sabe de cor o que pede cada entidade."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {problema.map((p) => (
          <div key={p.valor} className="rounded-[22px] border border-linha p-6">
            <p
              className={`text-3xl font-semibold tracking-tight ${p.destaque ? "text-vermelho" : "text-verde"}`}
            >
              {p.valor}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mut">{p.texto}</p>
          </div>
        ))}
      </div>
    </Seccao>
  );
}

function Funcionalidades() {
  return (
    <Seccao fundo="bege">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Titulo
          sobre="O que faz"
          titulo="Tudo o que a associação precisa de tratar, num só sítio"
        />
        <LigacaoSeta para="/funcionalidades">
          Ver todas as funcionalidades
        </LigacaoSeta>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {funcionalidades.map((f) => (
          <Cartao key={f.id} className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-verde-claro text-verde">
                <Icone nome={f.icone} />
              </span>
              {f.ia && <EtiquetaIA>IA</EtiquetaIA>}
            </div>
            <h3 className="mt-5 text-lg font-semibold">{f.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mut">{f.resumo}</p>
          </Cartao>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap gap-3">
        {extras.map((e) => (
          <li
            key={e}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium"
          >
            <Icone nome="check" className="size-4 text-verde" />
            {e}
          </li>
        ))}
      </ul>
    </Seccao>
  );
}

function ComoFunciona() {
  return (
    <Seccao>
      <Titulo
        sobre="Como funciona"
        titulo="Do primeiro documento ao primeiro alerta"
      />
      <ol className="mt-10 grid gap-8 md:grid-cols-4">
        {passos.map((p, i) => (
          <li key={p.titulo}>
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-verde text-sm font-semibold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 font-semibold">{p.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mut">{p.texto}</p>
          </li>
        ))}
      </ol>
    </Seccao>
  );
}

function Confianca() {
  return (
    <section className="bg-fundo">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid items-center gap-10 rounded-[28px] bg-tinta px-7 py-12 text-white md:grid-cols-2 md:px-12">
          <div>
            <h2 className="text-3xl leading-tight font-semibold">
              Cada regra tem fonte e data de verificação
            </h2>
            <p className="mt-4 text-white/75">
              A IA propõe, a direção decide. As licenças saem de regras fixas,
              tiradas dos requerimentos da câmara e das fontes oficiais. Quando
              um caso é ambíguo, a AssocIA diz a quem perguntar em vez de
              decidir por si.
            </p>
          </div>
          <div className="text-tinta">
            <CartaoRegra />
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {atributos.map((a) => (
            <div key={a.titulo}>
              <h3 className="text-lg font-semibold text-verde">{a.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mut">{a.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Piloto() {
  return (
    <Seccao>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Titulo
            sobre="Piloto no Sardoal"
            titulo="Nasceu num problema real, numa associação de jovens do Sardoal"
            texto="A Associação de Jovens do Sardoal (AJS) acompanha o projeto como associação piloto. As regras do concelho já estão na AssocIA, tiradas dos requerimentos da Câmara Municipal."
          />
          <p className="mt-6 rounded-2xl bg-creme px-5 py-4 text-sm text-creme-texto">
            Em 2027, as associações do Sardoal vão experimentar a AssocIA na
            preparação dos seus eventos.
          </p>
        </div>
        <Video />
      </div>
    </Seccao>
  );
}

export default function Inicio() {
  return (
    <>
      <Hero />
      <Problema />
      <Funcionalidades />
      <ComoFunciona />
      <Confianca />
      <Piloto />
      <Seccao fundo="bege">
        <Titulo
          centro
          sobre="Planos"
          titulo="Dois planos, 1.º mês grátis nos dois"
          texto="Subscrição anual. Para as câmaras municipais é gratuito."
        />
        <div className="mt-12">
          <CartoesPlanos />
        </div>
      </Seccao>
      <Seccao>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Titulo sobre="Notícias" titulo="O que há de novo" />
          <LigacaoSeta para="/noticias">Todas as notícias</LigacaoSeta>
        </div>
        <div className="mt-10">
          <ListaNoticias limite={3} />
        </div>
      </Seccao>
      <Seccao fundo="bege">
        <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <Titulo
            sobre="Para câmaras municipais"
            titulo="Publique os modelos de pedido do seu concelho. Todas as associações ficam a saber."
            texto="A conta municipal é gratuita. Os seus requerimentos passam a ser as regras do concelho na checklist de cada evento."
          />
          <div className="flex md:justify-end">
            <Botao para="/camaras" variante="verde" grande>
              Saber mais para câmaras
            </Botao>
          </div>
        </div>
      </Seccao>
      <CTAFinal />
    </>
  );
}
