# Estruturação do website corporativo da AssocIA

Exercício da aula "EI1 - 7. Website Corporativo". O website é o cartão de visita da AssocIA. Está separado do MVP (a aplicação) e não o contém.

## 1. Páginas e site map

| Página | Endereço | Para que serve |
|---|---|---|
| Início | `/` | Apresenta o problema, a proposta de valor e leva à demonstração |
| Funcionalidades | `/funcionalidades` | Detalha as 3 funcionalidades, os alertas e a comparação com as alternativas |
| Planos | `/planos` | Preços (Normal e Premium), 1.º mês grátis, câmaras grátis |
| Para câmaras | `/camaras` | Proposta para as câmaras municipais (conta gratuita) |
| Sobre nós | `/sobre` | História, missão, visão, valores, equipa e vídeo pitch |
| Notícias | `/noticias` | Marcos do projeto |
| FAQ | `/faq` | Perguntas frequentes |
| Pedir demonstração | `/demonstracao` | Formulário de contacto (CTA principal) e contactos |
| Privacidade | `/privacidade` | Como são tratados os dados do formulário |

```mermaid
flowchart TD
    I[Início] --> F[Funcionalidades]
    I --> P[Planos]
    I --> C[Para câmaras]
    I --> S[Sobre nós]
    I --> N[Notícias]
    I --> Q[FAQ]
    I ==> D[Pedir demonstração]
    F ==> D
    P ==> D
    C ==> D
    S ==> D
    N ==> D
    Q ==> D
    D --> PR[Privacidade]
```

Hierarquia: todas as páginas estão a um clique do Início, pelo menu do cabeçalho e pelo rodapé. O botão "Pedir demonstração" está fixo no cabeçalho e no fim de todas as páginas (setas duplas no diagrama). O rodapé liga também à Privacidade.

## 2. Ação principal: pedir uma demonstração

O CTA principal é **"Pedir demonstração"**: o visitante deixa nome, email, associação (ou câmara) e concelho, e a equipa marca uma demonstração de 15 minutos.

Porque é prioritário:
- **Responde à principal barreira da jornada do cliente:** a desconfiança da IA num tema legal (etapa "Interessa-se"). Ver a plataforma com um caso real, com a fonte e a data de cada regra, convence mais do que qualquer texto.
- **É o passo que o plano de marketing prevê** (ações 1 e 2): sessões e demonstrações com cada associação, com um documento da própria associação.
- **O objetivo SMART mede-se aqui:** associações que experimentam a AssocIA. Cada pedido de demonstração é um lead qualificado, com concelho, que permite acompanhar de perto.
- **O produto ainda está em piloto:** o registo self-service ainda não está aberto ao público, por isso um "Criar conta" seria uma promessa que o site não cumpre.
- **Serve os dois públicos:** o mesmo formulário tem a opção "Trabalho numa câmara", porque as câmaras são o canal de divulgação e a fonte das regras do concelho.

CTAs secundários: "Ver como funciona" (no hero, para quem ainda não está convencido), "Ver planos" e "Saber mais para câmaras".

## 3. Conteúdos da homepage (copy)

**Hero**
- Etiqueta: Para associações juvenis, desportivas, culturais e recreativas
- Título: **Nenhum prazo esquecido.** É a promessa central da marca (4.1.2): curta, fácil de lembrar e ligada ao problema que mais custa às associações, falhar um prazo.
- Descritivo: Que licenças pedir, a quem e até quando? A AssocIA diz-lhe, junta os prazos e os sócios da associação num só sítio e avisa antes de cada prazo. Menos papelada, mais associação!
- CTA: Pedir demonstração · Ver como funciona
- Nota: Demonstração de 15 minutos · 1.º mês grátis · sem compromisso

**O problema**
- Título: Quem dirige uma associação fá-lo por gosto. A burocracia não espera por isso.
- Descritivo: Um prazo falhado custa um apoio, uma coima ou o cancelamento do evento. E ninguém sabe de cor o que pede cada entidade.
- 5 entidades: Câmara, IGAC, SPA, Audiogest e seguradora: uma festa com música pode depender de todas, cada uma com o seu prazo.
- Até 1.500 €: O apoio pontual do IPDJ que se perde quando se falha o prazo da candidatura.
- A cada mandato: Quando a direção muda, o que se sabia sobre prazos e licenças perde-se com ela.

**O que faz**
- Título: Tudo o que a associação precisa de tratar, num só sítio
- Calendário de obrigações com IA: A IA lê as atas e o plano de atividades, propõe prazos e mostra de onde os tirou. A direção confirma.
- Checklist de licenças por evento: Descreva o evento e veja o que tratar, com quem e até quando, agrupado por entidade.
- Gestão de sócios: Fichas de sócios, quotas por mandato, convocatórias da AG e lista de sócios com direito a voto.
- Extras: Alertas por email 30, 15 e 7 dias antes · Um perfil para cada pessoa da equipa · Regras do concelho com fonte e data · Funciona no computador e no telemóvel

**Como funciona**
- Título: Do primeiro documento ao primeiro alerta
- 1. Registe a associação: Nome, concelho e mandato. Escolha o plano e comece o mês grátis.
- 2. Convide a equipa: Cada pessoa entra com o seu perfil: Direção, Mesa da AG ou Colaborador.
- 3. Carregue os documentos e crie os eventos: A IA propõe os prazos; a checklist de licenças sai do evento.
- 4. Receba os avisos a tempo: Por email, 30, 15 e 7 dias antes de cada prazo, para quem trata dele.

**Confiança**
- Título: Cada regra tem fonte e data de verificação
- Descritivo: A IA propõe, a direção decide. As licenças saem de regras fixas, tiradas dos requerimentos da câmara e das fontes oficiais. Quando um caso é ambíguo, a AssocIA diz a quem perguntar em vez de decidir por si.
- Confiável · Simples · Próxima (os 3 atributos da marca, secção 4.1.4 do relatório)

**Piloto no Sardoal** (no lugar dos testemunhos, que ainda não existem)
- Título: Nasceu num problema real, numa associação de jovens do Sardoal
- Descritivo: A Associação de Jovens do Sardoal (AJS) acompanha o projeto como associação piloto. As regras do concelho já estão na AssocIA, tiradas dos requerimentos da Câmara Municipal.
- Nota: Em 2027, as associações do Sardoal vão experimentar a AssocIA na preparação dos seus eventos. Os testemunhos aparecem aqui quando houver.
- Vídeo pitch: [inserir link]

**Planos**
- Título: Dois planos, 1.º mês grátis nos dois
- Normal, 200 €/ano: Para associações pequenas, com a direção a tratar de tudo.
- Premium, 300 €/ano: Para equipas com mais gente: mesa da AG e colaboradores.

**Notícias**
- Título: O que há de novo (os 3 marcos mais recentes)

**Para câmaras municipais**
- Título: Publique os modelos de pedido do seu concelho. Todas as associações ficam a saber.
- Descritivo: A conta municipal é gratuita. Os seus requerimentos passam a ser as regras do concelho na checklist de cada evento.

**CTA secundário (fim da página)**
- Título: Traga a sua última ata e veja os prazos que estão a chegar.
- Descritivo: Mostramos-lhe a AssocIA em 15 minutos, com um evento da sua associação. Sem compromisso.
- Botões: Pedir demonstração · Ver planos

## Coerência com a marca
- Público: direções voluntárias de pequenas associações (4.1.1). Linguagem simples, sem jargão, tratamento por "você".
- Promessa: nenhum prazo esquecido. Mensagem: "Menos papelada, mais associação!" (4.1.2).
- Visual: verde-escuro e dourado do logótipo, fundos claros e quentes, vermelho só para os prazos urgentes, letra sem serifa (Plus Jakarta Sans), cartões arredondados e ícones de linha, sem fotografias de banco de imagens (4.1.5). As ilustrações do produto são desenhadas no próprio site, com o caso de referência.
- Dados (para o relatório e o pitch; o site não usa este número): "cerca de 69 mil associações" vem da Conta Satélite da Economia Social 2019/2020 (INE/CASES, dados de 2020): 73 851 entidades, das quais 93,4% são associações com fins altruísticos.
