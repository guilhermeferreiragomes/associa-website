// Todo o conteúdo editável do site num só ficheiro.
// Os valores entre [ ] são marcas para substituir antes de publicar (ver README.md).

export const contactos = {
  email: 'associa@[inserir-dominio].pt',
  instagram: '@associa',
  instagramUrl: 'https://www.instagram.com/[inserir-conta]',
  facebookUrl: 'https://www.facebook.com/[inserir-pagina]',
  local: 'Iscte – Instituto Universitário de Lisboa',
};

// ID do formulário no Formspree (gratuito). Ex.: 'xyzabcd' em https://formspree.io/f/xyzabcd
// Enquanto estiver vazio, o formulário não envia e mostra o email de contacto.
export const formspreeId = '';

// Vídeo pitch: link do YouTube (formato embed: https://www.youtube.com/embed/ID).
// Enquanto estiver vazio, aparece a marca [inserir link].
export const videoPitchUrl = '';

export const navegacao = [
  { rotulo: 'Funcionalidades', para: '/funcionalidades' },
  { rotulo: 'Planos', para: '/planos' },
  { rotulo: 'Para câmaras', para: '/camaras' },
  { rotulo: 'Sobre nós', para: '/sobre' },
  { rotulo: 'Notícias', para: '/noticias' },
  { rotulo: 'FAQ', para: '/faq' },
];

export const problema = [
  {
    valor: '5 entidades',
    texto: 'Câmara, IGAC, SPA, Audiogest e seguradora: uma festa com música pode depender de todas, cada uma com o seu prazo.',
  },
  {
    valor: 'Até 1.500 €',
    texto: 'O apoio pontual do IPDJ que se perde quando se falha o prazo da candidatura.',
    destaque: true,
  },
  {
    valor: 'A cada mandato',
    texto: 'Quando a direção muda, o que se sabia sobre prazos e licenças perde-se com ela.',
  },
];

export const funcionalidades = [
  {
    id: 'calendario',
    icone: 'cal',
    ia: true,
    titulo: 'Calendário de obrigações com IA',
    resumo: 'A IA lê as atas e o plano de atividades, propõe prazos e mostra de onde os tirou. A direção confirma.',
    detalhe: [
      'Carregue a ata ou o plano de atividades em PDF ou Word.',
      'Cada proposta vem com o trecho do documento de onde saiu.',
      'Nada entra no calendário sem um "Confirmar" de quem tem permissão.',
      'Junte prazos à mão: RCBE, IPDJ, assembleia geral, fim do mandato.',
    ],
  },
  {
    id: 'licencas',
    icone: 'ticket',
    titulo: 'Checklist de licenças por evento',
    resumo: 'Descreva o evento e veja o que tratar, com quem e até quando, agrupado por entidade.',
    detalhe: [
      'Tipo de evento, local, datas, lotação e o que inclui (DJ, música ao vivo, bebidas).',
      'Cada regra mostra a fonte e a data de verificação.',
      'Nos casos ambíguos, diz a quem perguntar em vez de decidir por si.',
      'Cada tarefa tratada fica com o nome de quem a tratou.',
    ],
  },
  {
    id: 'socios',
    icone: 'users',
    titulo: 'Gestão de sócios',
    resumo: 'Fichas de sócios, quotas por mandato, convocatórias da AG e lista de sócios com direito a voto.',
    detalhe: [
      'Fichas de sócio com a quota do mandato sempre à vista.',
      'Registo de pagamentos de quotas.',
      'Convocatória da assembleia geral com pré-visualização e data limite de envio.',
      'Lista de sócios com direito a voto calculada a partir das quotas em dia.',
    ],
  },
];

export const extras = [
  'Alertas por email 30, 15 e 7 dias antes',
  'Um perfil para cada pessoa da equipa',
  'Regras do concelho com fonte e data',
  'Funciona no computador e no telemóvel',
];

export const passos = [
  { titulo: 'Registe a associação', texto: 'Nome, concelho e mandato. Escolha o plano e comece o mês grátis.' },
  { titulo: 'Convide a equipa', texto: 'Cada pessoa entra com o seu perfil: Direção, Mesa da AG ou Colaborador.' },
  { titulo: 'Carregue os documentos e crie os eventos', texto: 'A IA propõe os prazos; a checklist de licenças sai do evento.' },
  { titulo: 'Receba os avisos a tempo', texto: 'Por email, 30, 15 e 7 dias antes de cada prazo, para quem trata dele.' },
];

export const atributos = [
  {
    titulo: 'Confiável',
    texto: 'Cada regra mostra a fonte e a data de verificação. A IA indica de onde tirou cada prazo e nada entra no calendário sem a confirmação da direção.',
  },
  {
    titulo: 'Simples',
    texto: 'Linguagem clara, sem jargão: tarefas em vez de leis. Pensada para voluntários sem formação administrativa.',
  },
  {
    titulo: 'Próxima',
    texto: 'Feita para a realidade de cada concelho, a partir dos requerimentos da câmara. Quando há dúvida, diz a quem perguntar.',
  },
];

export const planos = [
  {
    nome: 'Normal',
    preco: '200 €',
    equivalente: 'Cerca de 16,67 € por mês',
    para: 'Para associações pequenas, com a direção a tratar de tudo.',
    itens: [
      'Perfil Direção',
      'Até 3 contas pessoais',
      'Calendário de obrigações com IA',
      'Checklists de licenças por evento',
      'Sócios, quotas e convocatórias',
      'Alertas por email',
    ],
  },
  {
    nome: 'Premium',
    preco: '300 €',
    equivalente: '25 € por mês',
    para: 'Para equipas com mais gente: mesa da AG e colaboradores.',
    recomendado: true,
    itens: [
      'Os 3 perfis: Direção, Mesa da AG e Colaborador',
      'Contas ilimitadas',
      'Tudo o que o plano Normal inclui',
      'Colaboradores tratam das tarefas dos eventos',
      'Alertas para cada perfil responsável',
    ],
  },
];

export const comparacao = {
  colunas: ['Papel e Excel', 'Software de sócios', 'Portais públicos', 'IA generalista', 'AssocIA'],
  linhas: [
    { criterio: 'Sócios e quotas', valores: [false, true, false, false, true] },
    { criterio: 'Licenças de cada evento', valores: [false, false, false, 'parcial', true] },
    { criterio: 'Regras do concelho com fonte e data', valores: [false, false, 'parcial', false, true] },
    { criterio: 'Prazos a partir das atas', valores: [false, false, false, 'parcial', true] },
    { criterio: 'Alertas antes do prazo', valores: [false, 'parcial', false, false, true] },
    { criterio: 'Passa para a direção seguinte', valores: [false, 'parcial', false, false, true] },
  ],
};

export const camaras = {
  beneficios: [
    {
      titulo: 'Pedidos mais completos',
      texto: 'As associações sabem que requerimento usar, que documentos juntar e com que antecedência.',
    },
    {
      titulo: 'Uma regra, todas as associações',
      texto: 'Os modelos de pedido da câmara passam a ser as regras do concelho, vistas por todas as associações.',
    },
    {
      titulo: 'Atualizações que chegam a quem interessa',
      texto: 'Quando a câmara muda um modelo, as checklists atualizam-se e quem tem eventos afetados é avisado.',
    },
  ],
};

export const equipa = [
  { nome: 'Laura Coelho', funcao: 'Gestão de projeto' },
  { nome: 'Guilherme Gomes', funcao: 'Backend e integração de IA' },
  { nome: 'Margarida Barqueta', funcao: 'Frontend' },
  { nome: 'João Alves', funcao: 'Base de dados e base de conhecimento' },
  { nome: 'Luísa Almas', funcao: 'Relatório e business case' },
  { nome: 'Maria João Santos', funcao: 'Design, marca e marketing' },
  { nome: 'Ema Gomes', funcao: 'Design, marca e marketing' },
];
export const licenciatura = 'Informática e Gestão de Empresas, Iscte';

// Só factos verdadeiros do projeto. Acrescentar as novas notícias no topo.
export const noticias = [
  {
    data: 'dez 2026',
    titulo: 'Protótipo da AssocIA apresentado no Iscte',
    texto: 'Em dezembro mostramos o protótipo: contas e convites, painel de próximos prazos, calendário com alertas, checklist de licenças, sócios, quotas e convocatórias.',
  },
  {
    data: 'nov 2026',
    titulo: 'Regras do Sardoal tiradas dos requerimentos da câmara',
    texto: 'As regras de licenciamento do Sardoal passam a seguir os modelos de pedido da Câmara Municipal: ruído e recinto com 15 dias de antecedência e Audiogest para a música gravada.',
  },
  {
    data: 'out 2026',
    titulo: 'Arranque do projeto com a Associação de Jovens do Sardoal',
    texto: 'A AssocIA nasce de um problema real numa associação de jovens do Sardoal, que acompanha o projeto como associação piloto.',
  },
];

export const faq = [
  {
    p: 'Preciso de saber de leis para usar a AssocIA?',
    r: 'Não. A AssocIA traduz as regras em tarefas com prazo e responsável. Cada regra mostra a fonte, para quem quiser confirmar.',
  },
  {
    p: 'A IA decide que licenças a associação precisa?',
    r: 'Não. As licenças saem de regras fixas por tipo de evento e por concelho, com fonte e data. A IA só lê os documentos da associação e propõe prazos, que a direção confirma, edita ou rejeita.',
  },
  {
    p: 'O que acontece quando o enquadramento de um evento não é claro?',
    r: 'A tarefa aparece como "Enquadramento a confirmar" e a AssocIA indica a quem perguntar, normalmente o serviço de licenciamento da câmara.',
  },
  {
    p: 'Em que concelhos funciona?',
    r: 'Começamos pelo Sardoal, onde as regras já estão carregadas a partir dos requerimentos da câmara. Os outros concelhos entram à medida que as câmaras aderem. As regras nacionais (IGAC, SPA, Audiogest, seguros) valem para todos.',
  },
  {
    p: 'Quanto custa?',
    r: 'O plano Normal custa 200 € por ano e o Premium 300 € por ano. Os dois têm o 1.º mês grátis. Para as câmaras municipais é gratuito.',
  },
  {
    p: 'Quem da associação pode usar?',
    r: 'Cada pessoa tem a sua conta, com um perfil: Direção, Mesa da AG ou Colaborador. Cada ação fica registada com o nome e o perfil de quem a fez.',
  },
  {
    p: 'Os dados da associação ficam protegidos?',
    r: 'Cada associação só vê os seus dados, e as permissões de cada perfil são verificadas no servidor. Durante o piloto, os testes com IA usam apenas documentos fictícios ou anonimizados.',
  },
  {
    p: 'O que acontece quando a direção muda?',
    r: 'O calendário, as checklists, os documentos e o histórico ficam na associação. A nova direção recebe os convites e continua de onde a anterior ficou.',
  },
];
