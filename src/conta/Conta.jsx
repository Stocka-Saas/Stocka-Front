import { useEffect, useRef, useState } from 'react';
import { BellIcon, CheckIcon, EyeIcon, EyeSlashIcon, WarningCircleIcon } from '@phosphor-icons/react';
import AceiteTermos from './AceiteTermos.jsx';
import './conta.css';

// Entrar, criar conta e recuperar a senha. Cada passo é uma tela do mesmo formulário.
const TOKEN = 'estoque_token';
const SEGMENTOS = [['conf', 'Confeitaria e padaria'], ['alim', 'Alimentos e bebidas'], ['cosm', 'Cosméticos e artesanato'], ['moda', 'Confecção e moda'], ['movel', 'Marcenaria e móveis'], ['outro', 'Outro segmento']];
const ETAPAS = ['Confirme seu e-mail', 'Seus dados de acesso', 'Sua empresa'];
const RECURSOS = ['Matéria-prima com aviso de mínimo', 'Produção e custo por unidade', 'Pedidos das lojas na fila'];
const REGRAS = [['8 caracteres ou mais', v => v.length >= 8], ['uma letra', v => /[a-zA-Z]/.test(v)], ['um número', v => /\d/.test(v)]];
const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Lido uma vez ao abrir a página (o endereço é limpo logo em seguida).
const criar = location.pathname.replace(/\/+$/, '') === '/criar-conta';
const hash = new URLSearchParams(location.hash.slice(1));
const veioDoGoogle = hash.has('google'), erroGoogle = hash.get('erro');
const recToken = new URLSearchParams(location.search).get('recuperar'); // link do e-mail
const querEsqueci = hash.has('esqueci');
if (location.hash || recToken) history.replaceState(null, '', location.pathname);

async function api(caminho, corpo) {
  let r;
  try {
    const headers = { 'X-Stocka-State': 'compact' };
    if (corpo !== undefined) headers['Content-Type'] = 'application/json';
    r = await fetch('/api' + caminho, { headers, ...(corpo === undefined ? {} : { method: 'POST', body: JSON.stringify(corpo) }) });
  } catch (e) { throw new Error('Sem conexão com o servidor. Tente de novo.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error([j.erro, j.detalhe].filter(Boolean).join('. ') || 'Algo deu errado. Tente de novo.');
  return j;
}
const exigir = (ok, texto) => { if (!ok) throw new Error(texto); };
const senhaOk = s => s && s.length >= 8 && /[a-zA-Z]/.test(s) && /\d/.test(s);

export default function Conta() {
  const [passo, setPasso] = useState(null); // null enquanto carrega a configuração
  const [d, setD] = useState({});           // o que a pessoa digitou, entre os passos
  const dRef = useRef(d); dRef.current = d;
  const [cfg, setCfg] = useState({ verificarEmail: true, google: 'desligado' });
  const [aviso, setAviso] = useState(null); // { texto, info }
  const [enviando, setEnviando] = useState(false);
  const form = useRef(null);

  const muda = (nome, valor) => setD(x => ({ ...x, [nome]: valor }));
  const mensagem = (texto, info) => setAviso(texto ? { texto, info: !!info, id: Date.now() + Math.random() } : null);
  const emailOk = () => EMAIL_RE.test((d.email || '').trim());

  function entrou(r, novo) {
    try {
      localStorage.setItem(TOKEN, r.token);
      if (novo) sessionStorage.setItem('estoque_novo', dRef.current.segmento || SEGMENTOS[0][0]);
    } catch (e) { return mensagem('Seu navegador bloqueou o armazenamento. Saia do modo privado e tente de novo.'); }
    location.replace('/app');
  }
  // Troca de passo; `extra` atualiza os dados junto.
  function ir(novo, extra) {
    if (extra) setD(x => ({ ...x, ...extra }));
    setPasso(novo);
    const p = PASSOS[novo];
    const dados = { ...dRef.current, ...extra };
    mensagem(p.aviso ? p.aviso(dados) : '', true);
  }

  const PASSOS = {
    entrar: {
      titulo: 'Entrar', sub: () => 'Acesse o seu estoque e a sua produção.', google: true,
      campos: () => <>
        <Campo nome="email" rotulo="E-mail" d={d} muda={muda} type="email" autoComplete="email" placeholder="voce@empresa.com" required />
        <Campo nome="senha" rotulo="Senha" d={d} muda={muda} type="password" autoComplete="current-password" required />
      </>,
      botao: 'Entrar',
      rodape: () => <><LinkBotao onClick={() => ir('esqueci')}>Esqueci minha senha</LinkBotao><Linha texto="Ainda não tem conta?" href="/criar-conta" rotulo="Criar conta grátis" /></>,
      async enviar() { exigir(emailOk(), 'Confira o e-mail.'); exigir(d.senha, 'Digite sua senha.'); entrou(await api('/auth/entrar', { email: d.email.trim(), senha: d.senha })); },
    },
    esqueci: {
      titulo: 'Esqueceu a senha?', sub: () => 'Enviamos um link e um código para o seu e-mail.',
      campos: () => <Campo nome="email" rotulo="E-mail" d={d} muda={muda} type="email" autoComplete="email" placeholder="voce@empresa.com" />,
      botao: 'Enviar link e código',
      rodape: () => <LinkBotao onClick={() => ir('entrar')}>Voltar para entrar</LinkBotao>,
      async enviar() {
        exigir(emailOk(), 'Confira o e-mail.');
        const r = await api('/auth/recuperar', { email: d.email.trim() });
        ir('rcodigo', { dev: r.dev && r.dev.codigo, codigo: '' });
      },
    },
    rcodigo: {
      titulo: 'Digite o código', sub: x => `Se ${x.email} tiver uma conta, o código de 6 números chega em instantes.`,
      aviso: x => x.dev ? `Modo de desenvolvimento (e-mail não configurado). Seu código é ${x.dev}.` : '',
      campos: () => <Campo nome="codigo" rotulo="Código" d={d} muda={muda} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" />,
      botao: 'Confirmar',
      rodape: () => <LinkBotao onClick={() => ir('esqueci')}>Trocar e-mail</LinkBotao>,
      async enviar() {
        exigir(/^\d{6}$/.test((d.codigo || '').trim()), 'Digite os 6 números do código.');
        await api('/auth/recuperar/conferir', { email: d.email.trim(), codigo: d.codigo.trim() });
        ir('nova', { senha: '', senha2: '' });
      },
    },
    nova: {
      titulo: 'Nova senha', sub: x => x.mascara ? `Conta ${x.mascara}.` : 'Escolha a nova senha.',
      campos: () => <>
        <Campo nome="senha" rotulo="Nova senha" d={d} muda={muda} type="password" autoComplete="new-password" />
        <Regras valor={d.senha} />
        <Campo nome="senha2" rotulo="Repita a senha" d={d} muda={muda} type="password" autoComplete="new-password" />
      </>,
      botao: 'Salvar e entrar',
      rodape: () => <LinkBotao onClick={() => ir('entrar')}>Voltar para entrar</LinkBotao>,
      async enviar() {
        exigir(senhaOk(d.senha), 'Use 8 caracteres ou mais, misturando letras e números.');
        exigir(d.senha === d.senha2, 'As senhas não são iguais.');
        entrou(await api('/auth/recuperar/concluir', d.recToken ? { token: d.recToken, senha: d.senha } : { email: d.email.trim(), codigo: d.codigo.trim(), senha: d.senha }));
      },
    },
    email: {
      titulo: 'Criar conta', sub: () => '7 dias grátis, sem cartão.', google: true,
      campos: () => <Campo nome="email" rotulo="Seu e-mail" d={d} muda={muda} type="email" autoComplete="email" placeholder="voce@empresa.com" required />,
      botao: 'Continuar',
      rodape: () => <Linha texto="Já tem conta?" href="/entrar" rotulo="Entrar" />,
      async enviar() {
        exigir(emailOk(), 'Confira o e-mail.');
        if (!cfg.verificarEmail) return ir('dados');
        const r = await api('/auth/cadastro/iniciar', { email: d.email.trim() });
        ir('codigo', { dev: r.codigoDev });
      },
    },
    codigo: {
      titulo: 'Confirme seu e-mail', sub: x => `Digite o código de 6 números enviado para ${x.email}.`,
      aviso: x => x.dev ? `Modo de desenvolvimento (e-mail não configurado). Seu código é ${x.dev}.` : '',
      campos: () => <Campo nome="codigo" rotulo="Código" d={d} muda={muda} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" />,
      botao: 'Confirmar',
      rodape: () => <>
        <LinkBotao onClick={async () => {
          try { const r = await api('/auth/cadastro/iniciar', { email: d.email.trim() }); ir('codigo', { dev: r.codigoDev }); mensagem(r.codigoDev ? `Novo código: ${r.codigoDev}` : 'Enviamos de novo. Confira também o spam.', true); }
          catch (e) { mensagem(e.message); }
        }}>Reenviar código</LinkBotao>
        <LinkBotao onClick={() => ir('email', { aceitouTermos: false, cadastroToken: null })}>Trocar e-mail</LinkBotao>
      </>,
      async enviar() {
        exigir(/^\d{6}$/.test((d.codigo || '').trim()), 'Digite os 6 números do código.');
        const { cadastroToken } = await api('/auth/cadastro/verificar', { email: d.email.trim(), codigo: d.codigo.trim() });
        ir('dados', { cadastroToken });
      },
    },
    dados: {
      titulo: 'Seus dados', sub: () => 'Seu nome e uma senha para entrar.',
      campos: () => <>
        <Campo nome="nome" rotulo="Seu nome" d={d} muda={muda} autoComplete="name" placeholder="Como podemos chamar você" />
        <Campo nome="senha" rotulo="Crie uma senha" d={d} muda={muda} type="password" autoComplete="new-password" />
        <Regras valor={d.senha} />
      </>,
      botao: 'Continuar',
      rodape: () => <LinkBotao onClick={() => ir('email', { aceitouTermos: false, cadastroToken: null })}>Voltar</LinkBotao>,
      async enviar() { exigir((d.nome || '').trim(), 'Informe seu nome.'); exigir(senhaOk(d.senha), 'Use 8 caracteres ou mais, misturando letras e números.'); ir('empresa'); },
    },
    empresa: {
      titulo: 'Sua empresa', sub: x => x.google ? `Conta Google: ${x.email}. Falta só isto.` : 'Falta só isto.',
      campos: () => <>
        <Campo nome="empresa" rotulo="Nome da empresa" d={d} muda={muda} autoComplete="organization" placeholder="Ex.: Doces da Ana" />
        <label>Segmento
          <select id="segmento" name="segmento" value={d.segmento || SEGMENTOS[0][0]} onChange={e => muda('segmento', e.target.value)}>
            {SEGMENTOS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
        </label>
        <AceiteTermos checked={d.aceitouTermos === true} onChange={valor => muda('aceitouTermos', valor)} />
      </>,
      botao: 'Criar conta',
      rodape: () => d.google ? <Linha texto="Quer usar outra conta?" href="/criar-conta" rotulo="Recomeçar" /> : <LinkBotao onClick={() => ir('dados')}>Voltar</LinkBotao>,
      async enviar() {
        exigir((d.empresa || '').trim(), 'Informe o nome da empresa.');
        exigir(d.aceitouTermos === true, 'Aceite os Termos de uso e confirme a leitura da Política de privacidade.');
        const base = { empresa: d.empresa.trim(), segmento: d.segmento || SEGMENTOS[0][0], aceitouTermos: true };
        const r = d.google ? await api('/auth/google/concluir', base)
          : await api('/auth/registrar', { ...base, nome: d.nome.trim(), senha: d.senha, ...(d.cadastroToken ? { cadastroToken: d.cadastroToken } : { email: d.email.trim() }) });
        entrou(r, true);
      },
    },
  };

  // Ao abrir: configuração, sessão já aberta, link de recuperação e volta do Google.
  useEffect(() => {
    document.title = (criar ? 'Criar conta' : 'Entrar') + ' · Stocka';
    (async () => {
      try { setCfg(await api('/auth/config')); } catch (e) {}
      let token = null;
      try { token = localStorage.getItem(TOKEN); } catch (e) {}
      if (token && !veioDoGoogle && !recToken) {
        const r = await fetch('/api/estado', { headers: { Authorization: 'Bearer ' + token, 'X-Stocka-State': 'compact' } }).catch(() => null);
        if (r && r.ok) return location.replace('/app');
      }
      ir(querEsqueci ? 'esqueci' : criar ? 'email' : 'entrar');
      if (erroGoogle) mensagem(erroGoogle);
      if (recToken) {
        try { const { email } = await api('/auth/recuperar/conferir', { token: recToken }); ir('nova', { mascara: email, recToken }); }
        catch (e) { ir('esqueci'); mensagem(e.message); }
      }
      if (veioDoGoogle) {
        try {
          const r = await api('/auth/google/sessao', {});
          if (r.token) return entrou(r);
          ir('empresa', { google: true, email: r.novo.email, nome: r.novo.nome });
        } catch (e) { mensagem(e.message); }
      }
    })();
  }, []);

  // Foco no primeiro campo a cada passo (só com mouse, para não abrir o teclado no celular).
  useEffect(() => {
    const primeiro = form.current?.querySelector('input');
    if (primeiro && matchMedia('(pointer: fine)').matches) primeiro.focus();
  }, [passo]);

  async function enviar(ev) {
    ev.preventDefault();
    if (enviando) return;
    setEnviando(true); mensagem('');
    try { await PASSOS[passo].enviar(); } catch (e) { mensagem(e.message); }
    setEnviando(false);
  }

  const p = passo && PASSOS[passo];
  const googleAtivo = cfg.google === 'ativo';
  const conteudoGoogle = <><img src="/google-logo.png" width="20" height="20" alt="" />Continuar com o Google</>;
  return (
    <>
      <div className="tela">
        <Painel passo={passo || (criar ? 'email' : 'entrar')} />
        <main className="lado">
          <div className="caixa-form">
            <h1>{p ? p.titulo : criar ? 'Criar conta' : 'Entrar'}</h1>
            <p className="sub">{p ? p.sub(d) : ''}</p>
            <form ref={form} noValidate onSubmit={enviar}>
              {p && <>
                {p.campos()}
                <button type="submit" className="btn btn-1" disabled={enviando}>{enviando ? 'Aguarde…' : p.botao}</button>
              </>}
            </form>
            <div className="rodape">{p && p.rodape()}</div>
            {p?.google && <>
              <div className="ou">ou</div>
              {googleAtivo ? (
                <a className="btn btn-g" href={cfg.googleUrl || '/api/auth/google'}>{conteudoGoogle}</a>
              ) : (
                <button className="btn btn-g" type="button" onClick={() => mensagem('O acesso com Google ainda está indisponível neste ambiente. Você pode usar seu e-mail.', true)}>
                  {conteudoGoogle}
                </button>
              )}
            </>}
          </div>
        </main>
      </div>
      <div className="toasts" aria-live="polite">
        {aviso && <Aviso key={aviso.id} {...aviso} fechar={() => setAviso(null)} />}
      </div>
    </>
  );
}

// Lado esquerdo: as três etapas do cadastro ou os recursos do sistema.
function Painel({ passo }) {
  const cadastro = ['email', 'codigo', 'dados', 'empresa'].includes(passo);
  const [recursoAtivo, setRecursoAtivo] = useState(0);
  const etapaAtual = passo === 'dados' ? 1 : passo === 'empresa' ? 2 : 0;
  const atual = cadastro ? etapaAtual : recursoAtivo;
  const textos = cadastro ? ETAPAS : RECURSOS;

  useEffect(() => {
    if (cadastro) return;

    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    let intervalo;

    function atualizarSequencia() {
      window.clearInterval(intervalo);
      if (movimentoReduzido.matches) {
        setRecursoAtivo(0);
        return;
      }
      intervalo = window.setInterval(() => {
        setRecursoAtivo(indice => (indice + 1) % RECURSOS.length);
      }, 3000);
    }

    atualizarSequencia();
    movimentoReduzido.addEventListener('change', atualizarSequencia);
    return () => {
      window.clearInterval(intervalo);
      movimentoReduzido.removeEventListener('change', atualizarSequencia);
    };
  }, [cadastro]);

  return (
    <aside className="painel">
      <a className="marca" href="/"><i><img src="/logo.svg" alt="" width="22" height="22" /></i>Stocka</a>
      <div className="chamada">
        <span className="selo">{cadastro ? '7 dias grátis, sem cartão' : 'Controle de estoque e produção'}</span>
        <h2>{cadastro ? 'Organize sua produção' : passo === 'entrar' ? 'Bom ter você de volta' : 'Recupere seu acesso'}</h2>
        <p>{cadastro ? 'Três passos rápidos para criar a sua conta.' : 'Estoque, produção e pedidos num só lugar.'}</p>
        <div className={'cartoes' + (cadastro ? '' : ' enfeite')}>
          {textos.map((t, n) => (
            <div key={n} className={'cartao' + (n === atual ? ' ativo' : '') + (cadastro && n < atual ? ' feito' : '')}>
              <b>{n + 1}</b><span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Campo({ nome, rotulo, d, muda, ...props }) {
  const [ver, setVer] = useState(false);
  const valor = d[nome] || '';
  const input = <input id={nome} name={nome} {...props} type={props.type === 'password' && ver ? 'text' : props.type} value={valor} onChange={e => muda(nome, e.target.value)} />;
  if (props.type === 'email')
    return (
      <label>{rotulo}
        <span className="envolve">{input}
          <CheckIcon className={'certo' + (EMAIL_RE.test(valor.trim()) ? ' on' : '')} weight="bold" aria-hidden="true" />
        </span>
      </label>
    );
  if (props.type !== 'password') return <label>{rotulo}{input}</label>;
  return (
    <label>{rotulo}
      <span className="envolve">{input}
        <button type="button" className="ver" onClick={() => setVer(v => !v)} aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'}>
          {ver ? <EyeSlashIcon size={20} aria-hidden="true" /> : <EyeIcon size={20} aria-hidden="true" />}
        </button>
      </span>
    </label>
  );
}

const Regras = ({ valor = '' }) => (
  <div className="regras">{REGRAS.map(([t, ok]) => <span key={t} className={ok(valor) ? 'ok' : undefined}>{t}</span>)}</div>
);
const LinkBotao = ({ onClick, children }) => <button type="button" className="link" onClick={onClick}>{children}</button>;
const Linha = ({ texto, href, rotulo }) => <span>{texto} <a href={href}>{rotulo}</a></span>;

// Aviso escuro no canto de baixo; erros em vermelho.
function Aviso({ texto, info, fechar }) {
  return (
    <div className={'ntf' + (info ? '' : ' erro')} role={info ? 'status' : 'alert'}>
      {info
        ? <BellIcon aria-hidden="true" />
        : <WarningCircleIcon weight="fill" color="#FF777A" aria-hidden="true" />}
      <div><strong>{info ? 'Aviso' : 'Algo não deu certo'}</strong>{texto}</div>
      <button type="button" onClick={fechar}>{info ? 'Ok' : 'Entendi'}</button>
    </div>
  );
}
