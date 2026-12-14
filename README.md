# Website corporativo da AssocIA

Cartão de visita da AssocIA (UC Empreendedorismo e Inovação I, Iscte). É um site estático feito com React, Vite e Tailwind CSS, separado da aplicação (MVP).

O documento do exercício da aula (site map, CTA principal e copy da homepage) está em [`docs/estrutura-website.md`](docs/estrutura-website.md).

Link: https://guilhermeferreiragomes.github.io/associa-website/

## Correr no computador
É preciso ter o Node.js instalado.

```
npm install
npm run dev
```

Abre em http://localhost:5173.

## Antes de publicar: substituir as marcas
Todo o texto editável está em [`src/conteudo.js`](src/conteudo.js).

| O quê | Onde | Valor atual |
|---|---|---|
| Email | `contactos.email` | `geral.associa@gmail.com` |
| Instagram | `contactos.instagram` e `contactos.instagramUrl` | `@associa.pt` |
| Formulário | `formspreeId` | `xvkrrgez` (conta Formspree de geral.associa@gmail.com) |
| Vídeo pitch | `videoPitchUrl` | `https://www.youtube.com/embed/n33fp2qVgK4` |
| Notícias | `noticias` | 3 marcos do projeto |

## Estrutura
- `src/conteudo.js`: textos, planos, equipa, notícias, FAQ e contactos
- `src/paginas/`: uma página por ficheiro
- `src/componentes/`: cabeçalho, rodapé, botões, blocos reutilizados e ilustrações do produto
- `public/`: logótipo
