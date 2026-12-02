import { camaras } from '../conteudo.js';
import { Botao, CabecalhoPagina, Cartao, Seccao, Titulo } from '../componentes/base.jsx';
import { CTAFinal } from '../componentes/blocos.jsx';
import Icone from '../componentes/Icone.jsx';
import { CartaoRegra } from '../componentes/ilustracoes.jsx';

const passos = [
  'A câmara carrega os seus modelos de pedido, em branco.',
  'A AssocIA propõe a ficha de cada um: antecedência, documentos a juntar e quando se aplica.',
  'A câmara confirma e publica. As associações do concelho passam a vê-los na checklist de cada evento.',
];

export default function Camaras() {
  return (
    <>
      <CabecalhoPagina
        sobre="Para câmaras municipais"
        titulo="Pedidos que chegam completos e a tempo"
        texto="Os modelos de pedido da câmara passam a ser as regras do concelho na AssocIA. A conta municipal é gratuita."
      />
      <Seccao>
        <div className="grid gap-5 md:grid-cols-3">
          {camaras.beneficios.map((b) => (
            <div key={b.titulo} className="rounded-[22px] border border-linha p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-verde-claro text-verde">
                <Icone nome="bld" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{b.titulo}</h2>
              <p className="mt-2 text-sm leading-relaxed text-mut">{b.texto}</p>
            </div>
          ))}
        </div>
      </Seccao>
      <Seccao fundo="bege">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <Titulo sobre="Como funciona" titulo="Do requerimento à checklist" />
            <ol className="mt-8 flex flex-col gap-5">
              {passos.map((p, i) => (
                <li key={p} className="flex gap-4">
                  <span className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-verde text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed">{p}</p>
                </li>
              ))}
            </ol>
          </div>
          <CartaoRegra />
        </div>
      </Seccao>
      <Seccao>
        <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">0 € para as câmaras, sempre</h2>
            <p className="mt-3 text-mut">
              Começámos pelo Sardoal. Trabalha numa câmara e quer pôr as regras do seu concelho na AssocIA? Fale connosco.
            </p>
          </div>
          <Cartao className="border border-linha">
            <p className="text-5xl font-bold">0 €</p>
            <p className="mt-1 text-sm text-mut">Conta municipal gratuita</p>
            <Botao para="/demonstracao?perfil=camara" variante="verde" className="mt-5 w-full">
              Falar connosco
            </Botao>
          </Cartao>
        </div>
      </Seccao>
      <CTAFinal
        titulo="Quer as regras do seu concelho na AssocIA?"
        texto="Mostramos-lhe como os modelos da câmara chegam às associações, em 15 minutos."
      />
    </>
  );
}
