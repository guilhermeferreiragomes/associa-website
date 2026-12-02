// Ilustrações do produto, desenhadas em HTML com dados fictícios do caso de referência
// (festa com 3 DJs no Mercado Municipal do Sardoal). Não são capturas da aplicação.
import { Cartao, Etiqueta, EtiquetaIA, Iniciais } from './base.jsx';
import Icone from './Icone.jsx';

function Data({ dia, mes, urgente }) {
  return (
    <div
      className={`flex h-12 w-14 flex-none flex-col items-center justify-center rounded-[14px] bg-[#EFEDE7] leading-none font-bold ${
        urgente ? 'text-vermelho' : ''
      }`}
    >
      <span className="text-lg">{dia}</span>
      <span className="mt-1 text-[10px] font-semibold tracking-wide text-mut uppercase">{mes}</span>
    </div>
  );
}

export function CartaoProximosPrazos() {
  const prazos = [
    { dia: 16, mes: 'out', t: 'Licença especial de ruído', e: 'Câmara Municipal do Sardoal', d: '7 dias', urg: true },
    { dia: 16, mes: 'out', t: 'Licença de direitos conexos', e: 'Audiogest', d: '7 dias', urg: true },
    { dia: 31, mes: 'dez', t: 'Confirmação anual do RCBE', e: 'Obrigação anual', d: '83 dias' },
  ];
  return (
    <Cartao className="shadow-[0_20px_60px_-30px_rgba(31,31,35,0.35)]">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-semibold">Próximos prazos</p>
        <Etiqueta cor="cinza">Exemplo</Etiqueta>
      </div>
      <ul>
        {prazos.map((p) => (
          <li key={p.t} className="flex items-center gap-4 border-t border-[#EEECE6] py-3.5 first:border-t-0">
            <Data dia={p.dia} mes={p.mes} urgente={p.urg} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{p.t}</p>
              <p className="truncate text-xs text-mut">{p.e}</p>
            </div>
            <Etiqueta cor={p.urg ? 'vermelho' : 'verde'}>{p.d}</Etiqueta>
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

export function CartaoPropostaIA() {
  return (
    <Cartao className="border-[1.5px] border-azul/40">
      <div className="flex flex-wrap items-center gap-2">
        <EtiquetaIA />
        <span className="text-xs text-mut">Ata n.º 12 da Assembleia Geral</span>
      </div>
      <p className="mt-4 font-semibold">AG de aprovação de contas</p>
      <p className="text-sm text-mut">até 31 mar 2027 · Mesa da AG</p>
      <blockquote className="mt-4 rounded-2xl bg-fundo px-4 py-3 text-sm text-[#4a4a46] italic">
        "…a assembleia geral para aprovação do relatório e contas realiza-se até ao final de março…"
      </blockquote>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex h-9 items-center rounded-full bg-tinta px-4 text-xs font-semibold text-white">Confirmar</span>
        <span className="inline-flex h-9 items-center rounded-full border-[1.5px] border-[#D8D5CC] px-4 text-xs font-semibold">Editar</span>
        <span className="inline-flex h-9 items-center rounded-full border-[1.5px] border-[#D8D5CC] px-4 text-xs font-semibold text-vermelho">Rejeitar</span>
      </div>
    </Cartao>
  );
}

export function CartaoChecklist() {
  const tarefas = [
    { t: 'Pedido de cedência do Mercado Municipal', e: 'Câmara', feito: 'Tiago Lopes' },
    { t: 'Licença especial de ruído', e: 'Câmara', prazo: 'até 16 out' },
    { t: 'Licença de recinto', e: 'Câmara', prazo: 'até 16 out', confirmar: true },
    { t: 'Licença de direitos de autor', e: 'SPA', prazo: 'até 16 out' },
    { t: 'Licença de direitos conexos', e: 'Audiogest', prazo: 'até 16 out' },
    { t: 'Seguro de responsabilidade civil', e: 'Seguradora', prazo: 'até 16 out' },
  ];
  return (
    <Cartao>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Festa com 3 DJs · 31 out</p>
          <p className="text-xs text-mut">Mercado Municipal do Sardoal · 300 pessoas</p>
        </div>
        <span className="text-sm text-mut">1 de 10</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E2E8E3]">
        <i className="block h-full w-[10%] bg-verde" />
      </div>
      <ul className="mt-2">
        {tarefas.map((t) => (
          <li key={t.t} className="flex items-start gap-3 border-t border-[#EEECE6] py-3 first:border-t-0">
            <span
              className={`mt-0.5 inline-flex size-5 flex-none items-center justify-center rounded-md border-[1.5px] ${
                t.feito ? 'border-verde bg-verde text-white' : 'border-[#BDBAB0] bg-white'
              }`}
            >
              {t.feito && <Icone nome="check" className="size-3.5" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{t.t}</p>
              <p className="text-xs text-mut">
                {t.e}
                {t.feito && ` · Tratada por ${t.feito} (Direção)`}
              </p>
              {t.confirmar && (
                <Etiqueta cor="creme" className="mt-1.5">
                  Enquadramento a confirmar · perguntar à câmara
                </Etiqueta>
              )}
            </div>
            {t.prazo && <span className="text-xs font-semibold whitespace-nowrap text-vermelho">{t.prazo}</span>}
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

export function CartaoRegra() {
  return (
    <Cartao>
      <p className="text-[11px] font-semibold tracking-[1px] text-mut2 uppercase">Câmara Municipal do Sardoal</p>
      <p className="mt-2 font-semibold">Licença especial de ruído</p>
      <p className="mt-1 text-sm text-mut">
        Eventos com música amplificada · 15 dias antes · no mesmo requerimento da licença de recinto
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Etiqueta>
          <Icone nome="shield" className="size-3.5" />
          Fonte: requerimento da câmara · verificada a 26 nov 2026
        </Etiqueta>
      </div>
    </Cartao>
  );
}

export function CartaoSocios() {
  const socios = [
    { n: 'Beatriz Ramos', q: 'Em dia', ok: true },
    { n: 'Carlos Duarte', q: 'Em atraso', ok: false },
    { n: 'Diana Freitas', q: 'Em dia', ok: true },
  ];
  return (
    <Cartao>
      <div className="flex items-center justify-between">
        <p className="font-semibold">Sócios</p>
        <Etiqueta>72 com direito a voto</Etiqueta>
      </div>
      <ul className="mt-2">
        {socios.map((s) => (
          <li key={s.n} className="flex items-center gap-3 border-t border-[#EEECE6] py-3 first:border-t-0">
            <Iniciais nome={s.n} className="size-8 text-[11px]" />
            <span className="flex-1 text-sm font-medium">{s.n}</span>
            <Etiqueta cor={s.ok ? 'verde' : 'vermelho'}>{s.q}</Etiqueta>
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-2xl bg-fundo px-4 py-3 text-xs text-mut">
        Convocatória da AG · Os estatutos exigem 8 dias de antecedência · enviar até 1 jan
      </p>
    </Cartao>
  );
}

export function CartaoAlerta() {
  return (
    <Cartao className="max-w-sm">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-vermelho-claro text-vermelho">
          <Icone nome="bell" />
        </span>
        <div>
          <p className="text-sm font-semibold">Faltam 15 dias</p>
          <p className="text-xs text-mut">Email da AssocIA · para a Direção</p>
        </div>
      </div>
      <p className="mt-4 text-sm">
        A <b>licença especial de ruído</b> da festa de 31 out tem de dar entrada na câmara até <b>16 out</b>.
      </p>
    </Cartao>
  );
}
