import { CabecalhoPagina, Seccao } from '../componentes/base.jsx';
import { CTAFinal, ListaNoticias } from '../componentes/blocos.jsx';

export default function Noticias() {
  return (
    <>
      <CabecalhoPagina
        sobre="Notícias"
        titulo="O que há de novo na AssocIA"
        texto="O caminho do projeto, do Sardoal ao protótipo."
      />
      <Seccao>
        <ListaNoticias />
      </Seccao>
      <CTAFinal />
    </>
  );
}
