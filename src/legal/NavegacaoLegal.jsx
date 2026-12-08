import { ArrowLeftIcon, FileTextIcon, ShieldCheckIcon } from '@phosphor-icons/react';
import './legal.css';

export default function NavegacaoLegal({ pagina }) {
  return (
    <nav className="nav-legal" aria-label="Navegação das páginas legais">
      <a className="nav-legal-voltar" href="/">
        <ArrowLeftIcon size={17} weight="bold" aria-hidden="true" />
        Stocka
      </a>
      <div className="nav-legal-documentos">
        <a href="/termos" aria-current={pagina === 'termos' ? 'page' : undefined}>
          <FileTextIcon size={18} aria-hidden="true" />
          Termos de uso
        </a>
        <a href="/privacidade" aria-current={pagina === 'privacidade' ? 'page' : undefined}>
          <ShieldCheckIcon size={18} aria-hidden="true" />
          Privacidade
        </a>
      </div>
    </nav>
  );
}
