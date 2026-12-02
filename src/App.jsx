import { Route, Routes } from 'react-router-dom';
import { Botao, CabecalhoPagina, Seccao } from './componentes/base.jsx';
import Layout from './componentes/Layout.jsx';
import Camaras from './paginas/Camaras.jsx';
import Demonstracao from './paginas/Demonstracao.jsx';
import Faq from './paginas/Faq.jsx';
import Funcionalidades from './paginas/Funcionalidades.jsx';
import Inicio from './paginas/Inicio.jsx';
import Noticias from './paginas/Noticias.jsx';
import Planos from './paginas/Planos.jsx';
import Privacidade from './paginas/Privacidade.jsx';
import Sobre from './paginas/Sobre.jsx';

function NaoEncontrada() {
  return (
    <>
      <CabecalhoPagina titulo="Esta página não existe" texto="Pode ter mudado de sítio." />
      <Seccao>
        <Botao para="/">Voltar ao início</Botao>
      </Seccao>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="funcionalidades" element={<Funcionalidades />} />
        <Route path="planos" element={<Planos />} />
        <Route path="camaras" element={<Camaras />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="noticias" element={<Noticias />} />
        <Route path="faq" element={<Faq />} />
        <Route path="demonstracao" element={<Demonstracao />} />
        <Route path="privacidade" element={<Privacidade />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
