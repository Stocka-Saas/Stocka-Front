import { Children, cloneElement, isValidElement } from 'react';
import { reduzMovimento } from './util.js';

// Título que entra palavra por palavra (cada palavra sobe dentro de um .pal).
// Com "reduzir movimento" ligado, fica o texto puro.
export default function Titulo({ children, ...props }) {
  if (reduzMovimento()) return <h2 {...props}>{children}</h2>;
  let i = 0;
  const parte = filhos =>
    Children.map(filhos, n => {
      if (typeof n === 'string')
        return n.split(/(\s+)/).filter(Boolean).map((w, k) =>
          /^\s+$/.test(w) ? w : (
            <span className="pal" key={k}>
              <span style={{ '--i': i++ }}>{w}</span>
            </span>
          ),
        );
      if (isValidElement(n) && n.props.children != null) return cloneElement(n, {}, parte(n.props.children));
      return n;
    });
  return (
    <h2 {...props} aria-label={texto(children).replace(/\s+/g, ' ').trim()}>
      {parte(children)}
    </h2>
  );
}

const texto = n => (typeof n === 'string' || typeof n === 'number' ? String(n) : Array.isArray(n) ? n.map(texto).join('') : isValidElement(n) ? texto(n.props.children) : '');
