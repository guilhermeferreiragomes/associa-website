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

### Ligar o formulário (Formspree, gratuito)
1. Criar conta em https://formspree.io com o email da AssocIA.
2. "New form". Copiar o ID do endereço (`https://formspree.io/f/ID`).
3. Pôr o ID em `formspreeId` no `src/conteudo.js`.

Os pedidos chegam por email. O plano gratuito aceita cerca de 50 envios por mês.

### Vídeo pitch
No YouTube: Partilhar → Incorporar. Copiar o endereço `https://www.youtube.com/embed/...` para `videoPitchUrl`.

## Publicar no GitHub Pages (gratuito)
1. Criar um repositório **público** no GitHub (por exemplo `associa-website`) e enviar esta pasta.
2. No repositório: Settings → Pages → Source: **GitHub Actions**.
3. Cada `push` para `main` publica o site com o workflow `.github/workflows/publicar.yml`.

O endereço fica `https://<utilizador>.github.io/associa-website/`. O site usa endereços com `#` (por exemplo `.../#/planos`), para funcionar no GitHub Pages sem configuração.

## Estrutura
- `src/conteudo.js`: textos, planos, equipa, notícias, FAQ e contactos
- `src/paginas/`: uma página por ficheiro
- `src/componentes/`: cabeçalho, rodapé, botões, blocos reutilizados e ilustrações do produto
- `public/`: logótipo

As ilustrações do produto são desenhadas em HTML com o caso de referência (festa com 3 DJs no Sardoal). Não são capturas da aplicação, para não haver fotografias nem dados desatualizados.

A pasta `public/capturas/` não é usada e pode ser apagada.
