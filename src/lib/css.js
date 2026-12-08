// Aceita estilo como texto CSS ("color:red;width:10px") ou objeto e devolve o objeto que o React espera.
export function css(style) {
  if (style == null || typeof style !== 'string') return style ?? undefined;
  const out = {};
  for (const decl of style.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    out[prop.startsWith('--') ? prop : prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = decl.slice(i + 1).trim();
  }
  return out;
}
