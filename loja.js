// Monta a loja a partir do apps.json. Para mudar um texto ou criar um app, edite só aquele arquivo.
const $ = s => document.querySelector(s);
/** Cria um elemento. Texto entra sempre como texto, nunca como HTML. */
function el(nome, dados = {}, ...filhos) {
  const e = document.createElement(nome);
  for (const [k, v] of Object.entries(dados)) if (v !== undefined && v !== '') k === 'clique' ? e.addEventListener('click', v) : k === 'estilo' ? Object.entries(v).forEach(x => e.style.setProperty(...x)) : e.setAttribute(k, v);
  e.append(...filhos.flat().filter(x => x !== null && x !== undefined && x !== ''));
  return e;
}
const desenho = (d, caixa = '0 0 24 24') => { const s = el('span'); s.innerHTML = `<svg class="traco" viewBox="${caixa}" aria-hidden="true"><path d="${d}"/></svg>`; return s.firstChild; };
const SOL = 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', LUA = 'M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z', FECHAR = 'M6 6l12 12M18 6 6 18';

// ---------- Tema
const escuroDoSistema = matchMedia('(prefers-color-scheme: dark)');
const escuro = () => (document.documentElement.dataset.tema ?? (escuroDoSistema.matches ? 'escuro' : 'claro')) === 'escuro';
function mostrarTema() {
  $('#tema').replaceChildren(desenho(escuro() ? SOL : LUA));
  $('#tema').setAttribute('aria-label', escuro() ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
  $('meta[name=theme-color]').content = escuro() ? '#0d1013' : '#f4f5f6';
}
$('#tema').onclick = () => {
  const novo = escuro() ? 'claro' : 'escuro';
  document.documentElement.dataset.tema = novo;
  try { localStorage.setItem('verity:tema', novo); } catch { /* vale até fechar */ }
  mostrarTema();
};
escuroDoSistema.addEventListener('change', mostrarTema);
mostrarTema();
addEventListener('scroll', () => $('.topo').classList.toggle('rolou', scrollY > 6), { passive: true });

// ---------- Instalação
const IPHONE = /iPhone|iPad|iPod/.test(navigator.userAgent);
const tela = dentro => `<svg viewBox="0 0 104 84" aria-hidden="true"><rect class="d-tela" x="2" y="2" width="100" height="80" rx="14"/>${dentro}</svg>`;
const pontos3 = '<rect class="d-linha" x="14" y="16" width="56" height="12" rx="6"/><circle class="d-toque" cx="85" cy="22" r="13"/><g fill="#fff"><circle cx="85" cy="16" r="1.900"/><circle cx="85" cy="22" r="1.900"/><circle cx="85" cy="28" r="1.900"/></g><rect class="d-linha" x="14" y="42" width="76" height="8" rx="4"/><rect class="d-linha" x="14" y="58" width="50" height="8" rx="4"/>';
const compartilhar = '<rect class="d-linha" x="14" y="14" width="76" height="8" rx="4"/><rect class="d-linha" x="14" y="30" width="56" height="8" rx="4"/><circle class="d-toque" cx="52" cy="61" r="15"/><path class="d-risco" d="M52 65V52M48 56l4-4 4 4M46 61v7h12v-7"/>';
const item = '<rect class="d-linha" x="14" y="14" width="60" height="8" rx="4"/><rect class="d-toque" x="10" y="30" width="84" height="24" rx="9"/><path class="d-risco" d="M24 36v12M18 42h12"/><rect x="40" y="39" width="42" height="6" rx="3" fill="#fff"/><rect class="d-linha" x="14" y="62" width="48" height="8" rx="4"/>';
const pronto = (icone) => `<g class="d-linha"><rect x="14" y="14" width="20" height="20" rx="6"/><rect x="42" y="14" width="20" height="20" rx="6"/><rect x="70" y="14" width="20" height="20" rx="6"/><rect x="14" y="48" width="20" height="20" rx="6"/></g><image href="${icone}" x="40" y="44" width="28" height="28"/>`;
const GUIAS = {
  android: { nome: 'Android', passos: [[pontos3, 'Toque nos 3 pontinhos', 'Com o app aberto no Chrome, no canto de cima.'], [item, 'Adicionar à tela inicial', 'Se aparecer “Instalar aplicativo”, é a mesma coisa.'], [null, 'Confirme e pronto', 'O ícone aparece junto dos seus outros apps.']] },
  iphone: { nome: 'iPhone', passos: [[compartilhar, 'Toque em Compartilhar', 'Com o app aberto no Safari, no botão com a seta para cima.'], [item, 'Adicionar à Tela de Início', 'Role a lista para baixo até achar.'], [null, 'Toque em Adicionar', 'O ícone aparece junto dos seus outros apps.']] }
};
function abrirGuia(app, qual = IPHONE ? 'iphone' : 'android') {
  const d = $('#instalar'), abas = Object.entries(GUIAS).map(([k, g]) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(k === qual), clique: () => abrirGuia(app, k) }, g.nome));
  const passos = el('ol', { class: 'passos' }, GUIAS[qual].passos.map(([figura, titulo, texto]) => {
    const li = el('li'); li.innerHTML = tela(figura ?? pronto(encodeURI(app.icone)));
    li.append(el('div', {}, el('b', {}, titulo), el('p', {}, texto)));
    return li;
  }));
  d.replaceChildren(fechar(d), el('div', { class: 'dentro' }, el('h2', { id: 'instalar-nome' }, `Colocar o ${app.nome} na tela inicial`), el('div', { class: 'abas', role: 'tablist', 'aria-label': 'Seu celular' }, abas), passos, el('a', { class: 'botao cheio largo', href: app.abrir, estilo: { width: '100%', 'margin-top': '18px' } }, `Abrir o ${app.nome}`)));
  if (!d.open) d.showModal();
}

// ---------- Peças
const fechar = d => el('div', { class: 'pegador' }, el('button', { class: 'redondo', type: 'button', 'aria-label': 'Fechar', clique: () => d.close() }, desenho(FECHAR)));
const versaoDe = a => (a.versao ? `Versão ${a.versao}` : 'Primeira versão');
const cabeca = (a, titulo, dados = {}) => [el('img', { src: a.icone, alt: '', width: 84, height: 84 }), el('div', {}, el(titulo, dados, a.nome), el('p', {}, a.subtitulo), el('small', {}, `${a.categoria}. ${versaoDe(a)}`))];

function mostrarDestaque(a) {
  $('#destaque').replaceChildren(el('article', { class: 'destaque', estilo: { '--cor': a.cor, '--letra': a.letra } },
    el('div', { class: 'fala' }, el('div', { class: 'de' }, el('img', { src: a.icone, alt: '', width: 40, height: 40 }), [a.nome, a.versao].filter(Boolean).join(' ')),
      el('h1', {}, a.chamada || a.subtitulo), el('p', {}, a.aviso),
      el('div', { class: 'acoes' }, el('a', { class: 'botao cheio', href: a.abrir }, `Abrir o ${a.nome}`), el('a', { class: 'botao', href: `#${a.id}` }, 'Ver detalhes'))),
    el('div', { class: 'aparelhos' }, a.prints.slice(0, 2).map(p => el('img', { src: p.arquivo, alt: p.texto, width: 473, height: 946 })))));
}
const cartao = a => el('li', { class: 'app' },
  el('button', { class: 'cabeca', type: 'button', clique: () => { location.hash = a.id; }, 'aria-label': `Detalhes do ${a.nome}` }, cabeca(a, 'h3')),
  el('div', { class: 'dupla' }, el('a', { class: 'botao cheio', href: a.abrir, 'aria-label': `Abrir o ${a.nome}` }, 'Abrir'), el('a', { class: 'botao', href: `#${a.id}`, 'aria-label': `Detalhes e instalação do ${a.nome}` }, 'Detalhes')));

function mostrarGaveta(a) {
  const d = $('#gaveta');
  d.style.setProperty('--marca', escuro() && a.letra === '#ffffff' ? '#b78ae6' : a.letra === '#ffffff' ? a.cor : '#4c86f0');
  d.replaceChildren(fechar(d), el('div', { class: 'dentro' },
    el('div', { class: 'cabeca' }, cabeca(a, 'h2', { id: 'gaveta-nome' })),
    el('div', { class: 'dupla' }, el('a', { class: 'botao cheio', href: a.abrir }, 'Abrir'), el('button', { class: 'botao', type: 'button', clique: () => abrirGuia(a) }, 'Como instalar')),
    a.apk ? el('a', { class: 'botao', href: a.apk, estilo: { width: '100%', 'margin-top': '10px' } }, 'Baixar APK (Android)') : null,
    el('div', { class: 'prints', tabindex: 0, role: 'region', 'aria-label': `Telas do ${a.nome}` }, a.prints.map((p, k) => el('img', { src: p.arquivo, alt: p.texto, width: 473, height: 946, loading: k > 2 ? 'lazy' : 'eager' }))),
    el('ul', { class: 'selos' }, a.selos.map(s => el('li', {}, s))),
    el('h3', {}, 'Para que serve'), el('p', {}, a.resumo),
    el('ul', { class: 'pontos', estilo: { 'margin-top': '10px' } }, a.destaques.map(x => el('li', {}, x))),
    a.nota ? el('p', { class: 'nota' }, a.nota) : null,
    el('h3', {}, a.versao ? `Novidades da ${a.versao}` : 'Novidades'), el('ul', { class: 'pontos' }, a.novidades.map(x => el('li', {}, x))),
    el('a', { class: 'codigo', href: a.codigo, target: '_blank', rel: 'noreferrer' }, 'Código no GitHub')));
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

// ---------- Começo
try {
  const { loja, apps } = await (await fetch('apps.json', { cache: 'no-cache' })).json();
  // Os apps ficam no mesmo endereço: a versão e as novidades vêm direto deles
  await Promise.all(apps.filter(a => a.versaoAutomatica).map(async a => {
    try {
      const r = await fetch(a.versaoAutomatica, { cache: 'no-cache', signal: AbortSignal.timeout(3000) });
      const v = await r.json();
      if (r.ok && v.versao) { a.versao = v.versao; if (v.novidades?.length) a.novidades = v.novidades; }
    } catch { /* fica o que está no apps.json */ }
  }));
  $('#frase').textContent = loja.frase;
  mostrarDestaque(apps.find(a => a.id === loja.destaque) ?? apps[0]);
  $('#lista').replaceChildren(...apps.map(cartao));
  $('#rodape').replaceChildren(el('p', {}, `Desenvolvido por ${loja.autor}`), el('a', { href: `mailto:${loja.email}?subject=${encodeURIComponent('Sugestão para a Verity')}` }, 'Mandar sugestão'), el('a', { href: loja.github, target: '_blank', rel: 'noreferrer' }, 'GitHub'));

  // Cada app tem o seu link: verity/#mist. O botão voltar do celular fecha a gaveta
  const abrir = () => { const a = apps.find(x => `#${x.id}` === location.hash); if (a) mostrarGaveta(a); else { $('#instalar').close(); $('#gaveta').close(); } };
  $('#gaveta').addEventListener('close', () => { if (apps.some(x => `#${x.id}` === location.hash)) history.replaceState(null, '', location.pathname + location.search); });
  for (const d of [$('#gaveta'), $('#instalar')]) {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    new MutationObserver(() => document.body.classList.toggle('preso', !!$('dialog[open]'))).observe(d, { attributes: true, attributeFilter: ['open'] });
  }
  addEventListener('hashchange', abrir);
  abrir();
} catch {
  $('#lista').replaceChildren(el('li', { class: 'app' }, el('p', {}, 'Não consegui carregar os apps. Confira a internet e abra de novo.')));
}
