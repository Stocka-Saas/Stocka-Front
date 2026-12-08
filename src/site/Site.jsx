import Oferta from './secoes/Oferta.jsx';
import Cabecalho from './secoes/Cabecalho.jsx';
import Hero from './secoes/Hero.jsx';
import Faixa from './secoes/Faixa.jsx';
import ComoFunciona from './secoes/ComoFunciona.jsx';
import Vitrine from './secoes/Vitrine.jsx';
import Recursos from './secoes/Recursos.jsx';
import Equipe from './secoes/Equipe.jsx';
import Plataformas from './secoes/Plataformas.jsx';
import Planos from './secoes/Planos.jsx';
import Duvidas from './secoes/Duvidas.jsx';
import Final from './secoes/Final.jsx';
import Rodape from './secoes/Rodape.jsx';
import useEfeitos from './useEfeitos.js';
import './site.css';

export default function Site() {
  useEfeitos();
  return (
    <>
      <Oferta />
      <Cabecalho />
      <main id="topo">
        <Hero />
        <Faixa />
        <ComoFunciona />
        <Vitrine />
        <Recursos />
        <Equipe />
        <Plataformas />
        <Planos />
        <Duvidas />
        <Final />
      </main>
      <Rodape />
    </>
  );
}
