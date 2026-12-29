{
const $ = id => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)], PH = window.PH;
const base = document.documentElement.dataset.base || '';
const zap = t => `https://wa.me/${PH.whatsapp}?text=${encodeURIComponent(t)}`;
const num = t => { t = String(t).trim(); return Number(/,/.test(t) || /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t); };
const br = (n, d = 2) => n.toLocaleString('pt-BR', { maximumFractionDigits: d });
const semAcento = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const noAr = /(^|\.)phconectaimoveis\.com(\.br)?$/.test(location.hostname);
const guarda = { ler: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, por: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const evento = (n, d = {}) => { if (window.gtag) gtag('event', n, d); };
const hora = new Date().getHours(); if (hora >= 18 || hora < 5) document.documentElement.classList.add('tarde');

/* Links antigos continuam funcionando: anúncios e mensagens já enviadas */
const antigo = { '#anuncie': 'anuncie-seu-imovel.html', '#avaliacao': 'avaliacao-e-pericia.html', '#parceiros': 'seja-parceiro.html', '#sustentavel': 'investimentos-e-sustentabilidade.html', '#contas': 'casa-propria.html' };
const redireciona = () => { if (!document.body.dataset.inicio) return; const m = location.hash.match(/^#imovel-(.+)/), i = m && PH.imoveis.find(x => x.id === m[1]); if (i) location.replace(`imovel/${i.id}.html`); else if (antigo[location.hash]) location.replace(antigo[location.hash]); };
redireciona(); addEventListener('hashchange', redireciona);

/* De qual campanha a pessoa veio (só nesta visita) */
let campanha = ''; try { const u = new URLSearchParams(location.search).get('utm_campaign'); if (u) sessionStorage.setItem('ph-campanha', u.replace(/[^\w .-]/g, '').slice(0, 60)); campanha = sessionStorage.getItem('ph-campanha') || ''; } catch {}
const comOrigem = t => campanha ? `${t}\n\n(Ref.: ${campanha})` : t;

/* Condição com data: depois do prazo, o preço some sozinho. O preço de dados.js vale em todas as páginas */
PH.imoveis = PH.imoveis.filter(i => !['vendido', 'alugado', 'inativo'].includes(i.status));
PH.imoveis.forEach(i => { if (i.ate && new Date() > new Date(i.ate + 'T23:59:59')) { i.valor = i.depois; i.num = 0; i.venceu = 1; } });
$$('[data-valor]').forEach(e => { const i = PH.imoveis.find(x => x.id === e.dataset.valor); if (i) e.textContent = i.valor; });
$$('[data-ate]').forEach(e => { if (new Date() > new Date(e.dataset.ate + 'T23:59:59')) e.remove(); });
$$('[data-publicidade]').forEach(p => { if (!p.querySelector('[data-anuncio]')) p.remove(); });
$$('.cp').forEach(c => { if (!PH.imoveis.some(i => i.id === c.dataset.im)) c.remove(); });

/* Minha lista */
let gostos = guarda.ler('ph-favoritos', []);
const pintar = () => $$('[data-g]').forEach(b => { const on = gostos.includes(b.dataset.g); b.setAttribute('aria-pressed', on); if (b.dataset.txt) b.lastChild.textContent = on ? 'Na minha lista' : 'Guardar'; });
document.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (!g) return; const id = g.dataset.g; gostos = gostos.includes(id) ? gostos.filter(x => x !== id) : [...gostos, id]; guarda.por('ph-favoritos', gostos); pintar(); if (estado && estado.f === 'favoritos') mostrar(); });

/* Vitrine: fileiras para passear, grade para procurar */
let estado = null;
const cabe = (i, f) => f === 'todos' || (f === 'aluga' ? i.aluga : f === 'favoritos' ? gostos.includes(i.id) : f === 'casa' ? i.tipo === 'casa' : i.tipo === f || i.tambem === f);
function mostrar() {
  const { f, cidade, teto, quartos, texto, fin } = estado, palavras = semAcento(texto).split(/\s+/).filter(p => p.length > 1 && !['em', 'de', 'do', 'da', 'no', 'na', 'com', 'para'].includes(p));
  const ativo = f !== 'todos' || cidade || teto || quartos || palavras.length || fin;
  const lista = PH.imoveis.filter(i => {
    const alvo = semAcento([i.nome, i.onde, i.cidade, i.cod, i.resumo, i.desc, i.itens.join(' '), i.tipo === 'rural' ? 'rural sitio campo terra' : '', i.tipo === 'lote' ? 'terreno' : '', i.aluga ? 'alugar aluguel locacao' : '', i.finalidade === 'venda' ? 'comprar venda' : ''].join(' '));
    const soAluga = f === 'aluga' || fin === 'aluga';
    return cabe(i, f) && (!fin || (fin === 'aluga' ? i.aluga : i.finalidade === 'venda')) && (!cidade || i.cidade === cidade) && (!quartos || i.quartos >= quartos) && (!teto || (soAluga || (i.finalidade === 'aluguel') ? true : i.num && i.num <= teto)) && palavras.every(p => alvo.includes(p.length > 4 ? p.replace(/(oes|ao|s)$/, '') : p.replace(/s$/, '')));
  });
  $('fileiras').hidden = ativo; $('achados').hidden = !ativo;
  $$('[data-f]', $('filtros')).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  $('limpar').hidden = !ativo;
  if (!ativo) { $('resumo').textContent = `${PH.imoveis.length} imóveis. Passe para o lado e toque na capa.`; return; }
  const lst = f === 'favoritos';
  $('resumo').textContent = lista.length ? `${lista.length} ${lista.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}` : '';
  $('achados').innerHTML = lista.map(i => cartaoPH(i, base)).join('') || `<div class="vazio"><h3>${lst ? 'Sua lista ainda está vazia' : 'Esse imóvel ainda não chegou aqui'}</h3><p style="margin:10px 0 18px">${lst ? 'Toque no coração de um imóvel para guardar e comparar depois.' : 'Me conte o que você procura. Eu busco na região e aviso você.'}</p>${lst ? '' : `<a class="bt ouro" target="_blank" rel="noopener" href="${zap(comOrigem('Olá, Paulo Henrique! Procuro um imóvel e não encontrei no site.' + (texto ? ' Busquei por: ' + texto + '.' : '') + ' Pode me avisar quando chegar?'))}">Avise-me quando chegar</a>`}</div>`;
  pintar();
}
if ($('fileiras')) {
  const q = new URLSearchParams(location.search), zero = () => ({ f: 'todos', cidade: '', teto: 0, quartos: 0, texto: '', fin: '' });
  estado = zero(); if (q.get('ver')) estado.f = q.get('ver'); if (q.get('busca')) estado.texto = q.get('busca').slice(0, 80);
  const cidades = [...new Set(PH.imoveis.map(i => i.cidade))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  $('f-cidade').insertAdjacentHTML('beforeend', cidades.map(c => `<option>${c}</option>`).join(''));
  $('texto').value = estado.texto;
  const ir = () => $('imoveis').scrollIntoView();
  $('filtros').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { estado.f = b.dataset.f; mostrar(); evento('busca_imovel', { tipo: estado.f }); } };
  $('busca').onsubmit = e => { e.preventDefault(); estado.texto = $('texto').value; mostrar(); ir(); evento('busca_imovel', { termo: estado.texto }); };
  $$('[data-ver]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); estado = zero(); $('texto').value = ''; estado.f = a.dataset.ver; $$('.mais-filtros select').forEach(s => s.value = ''); mostrar(); ir(); evento('busca_imovel', { tipo: estado.f }); }));
  [['f-cidade', 'cidade'], ['f-teto', 'teto'], ['f-quartos', 'quartos'], ['f-fin', 'fin']].forEach(([id, k]) => $(id).onchange = e => { estado[k] = k === 'teto' || k === 'quartos' ? +e.target.value : e.target.value; mostrar(); });
  $('limpar').onclick = () => { estado = zero(); $('texto').value = ''; $$('.mais-filtros select').forEach(s => s.value = ''); mostrar(); };
  const vistos = guarda.ler('ph-vistos', []).map(id => PH.imoveis.find(i => i.id === id)).filter(Boolean);
  if (vistos.length) { $('vistos').hidden = false; $('vistos').querySelector('.trilho').innerHTML = vistos.map(i => cartaoPH(i, base)).join(''); }
  const minhaLista = () => { if (location.hash === '#lista') { estado = zero(); estado.f = 'favoritos'; mostrar(); ir(); } }; addEventListener('hashchange', minhaLista); setTimeout(minhaLista);
  mostrar(); if (q.get('ver') || q.get('busca')) ir();
}
$$('.fila').forEach(f => { const t = f.querySelector('.trilho'), s = f.querySelector('.setas'); if (!s) return; const v = () => s.classList.toggle('on', t.scrollWidth > t.clientWidth + 8); v(); addEventListener('resize', v); s.onclick = e => { const b = e.target.closest('button'); if (b) t.scrollBy({ left: +b.dataset.d * t.clientWidth * .8, behavior: 'smooth' }); }; });

/* Página do imóvel */
const P = document.body.dataset.imovel;
if (P) {
  guarda.por('ph-vistos', [P, ...guarda.ler('ph-vistos', []).filter(x => x !== P)].slice(0, 6));
  const i = PH.imoveis.find(x => x.id === P); evento('ver_imovel', { imovel: P });
  if (!i) $('situacao').hidden = false;
  const tela = $('tela'); if (tela) tela.onclick = () => {
    const d = tela.dataset, n = document.createElement(d.mp4 ? 'video' : 'iframe'), caixa = document.createElement('div'); caixa.className = 'tela'; n.title = tela.getAttribute('aria-label');
    if (!noAr && !/^localhost$/.test(location.hostname) && (d.yt || d.ig)) { caixa.style.cssText = 'display:grid;place-content:center;padding:24px;color:#fff;text-align:center;gap:14px'; caixa.append(Object.assign(document.createElement('p'), { textContent: 'No site oficial o vídeo toca aqui. Nesta prévia, use o link abaixo da capa.' })); return tela.replaceWith(caixa); }
    if (d.yt) { n.src = `https://www.youtube-nocookie.com/embed/${d.yt}?autoplay=1&playsinline=1&rel=0`; n.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; n.allowFullscreen = true; n.referrerPolicy = 'strict-origin-when-cross-origin'; }
    else if (d.mp4) { n.src = d.mp4; n.controls = n.autoplay = n.playsInline = true; }
    else n.src = d.ig;
    caixa.append(n); tela.replaceWith(caixa); evento('ver_video', { imovel: P });
  };
  $('partilhar').onclick = async () => {
    const url = document.querySelector('link[rel=canonical]').href, r = $('aviso');
    try { if (navigator.share) await navigator.share({ title: document.title, url }); else { await navigator.clipboard.writeText(url); r.textContent = 'Link copiado. É só colar na conversa.'; } evento('compartilhar', { imovel: P }); } catch (x) { if (x.name !== 'AbortError') r.textContent = url; }
  };
}

/* Formulários: gravam o pedido na planilha do PH e abrem o WhatsApp com tudo escrito */
$$('form.f').forEach(f => {
  const s = f.querySelector('.pronta'), isca = document.createElement('input');
  isca.name = 'site2'; isca.tabIndex = -1; isca.autocomplete = 'off'; isca.setAttribute('aria-hidden', 'true'); isca.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;min-height:0;padding:0;border:0'; f.append(isca);
  let enviado = '';
  f.onsubmit = async e => {
    e.preventDefault();
    const campos = [...new FormData(f)].filter(([k, v]) => k !== 'site2' && String(v).trim()).map(([k, v]) => [k, String(v).trim()]);
    const url = zap(comOrigem(f.dataset.abre + '\n\n' + campos.map(([k, v]) => `${k}: ${v}`).join('\n'))), a = document.createElement('a'), p = document.createElement('p');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.className = 'bt ouro'; a.textContent = 'Continuar no WhatsApp';
    const soZap = 'Falta um passo: toque no botão e envie a mensagem no WhatsApp, para o pedido chegar até mim.';
    p.textContent = soZap; s.replaceChildren(p, a);
    window.open(url, '_blank', 'noopener'); evento('formulario_whatsapp', { formulario: f.dataset.nome });
    if (!PH.leads || isca.value) return;
    /* Cópia do pedido na planilha. O Google não confirma o recebimento ao site, por isso o texto acima continua pedindo o WhatsApp. */
    const valor = n => campos.find(([k]) => k === n)?.[1] || '', limpo = v => (/^[=+\-@]/.test(v) ? ' ' + v : v).slice(0, 3000), corpo = new URLSearchParams();
    const linha = { Tipo: f.dataset.nome, Nome: valor('Nome'), WhatsApp: valor('WhatsApp'), Pedido: campos.filter(([k]) => k !== 'Nome' && k !== 'WhatsApp').map(([k, v]) => k + ': ' + v).join('\n'), Origem: [campanha].flat().filter(Boolean).map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '), 'Página': location.pathname };
    const chave = JSON.stringify(linha); if (chave === enviado) return; enviado = chave;
    for (const [n, v] of Object.entries(linha)) if (v && PH.leadsCampos[n]) corpo.set('entry.' + PH.leadsCampos[n], limpo(v));
    try { await fetch(PH.leads, { method: 'POST', mode: 'no-cors', keepalive: true, body: corpo }); } catch { enviado = ''; }
  };
  f.addEventListener('input', () => { s.replaceChildren(); });
});
if ($('p-perfil')) {
  const portas = { corretor: 'Corretor de imóveis', imobiliaria: 'Imobiliária', incorporadora: 'Incorporadora', construtora: 'Construtora', indicador: 'Indicador de clientes', anunciar: 'Empresa que quer anunciar' };
  const ver = () => { const c = /Corretor|Imobiliária/.test($('p-perfil').value); $('p-creci').hidden = !c; $('p-creci').querySelector('input').disabled = !c; };
  const abrir = busca => { const v = portas[new URLSearchParams(busca).get('perfil')]; if (v) $('p-perfil').value = v; ver(); };
  $('p-perfil').onchange = ver; abrir(location.search);
  $$('a[href^="?perfil="]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); abrir(new URL(a.href).search); $('cadastro').scrollIntoView(); $('p-perfil').focus({ preventScroll: true }); evento('porta_parceiro', { perfil: $('p-perfil').value }); }));
}
if ($('c-local')) $('c-local').onclick = () => {
  const i = $('c-mapa'), s = $('c-mapa-aviso'), falhou = () => { s.textContent = 'Não consegui pegar a localização. Sem problema: envie pelo WhatsApp.'; };
  if (!navigator.geolocation) return falhou(); s.textContent = 'Buscando...';
  navigator.geolocation.getCurrentPosition(p => { i.value = `https://www.google.com/maps?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`; s.textContent = 'Pronto, localização adicionada.'; }, falhou, { enableHighAccuracy: true, timeout: 15000 });
};

/* Contas */
if ($('alq')) { const c = () => { const n = num($('alq').value); $('ha').textContent = n > 0 ? br(n * +$('alq-tipo').value) + ' hectares' : 'Digite a área'; }; $('alq').oninput = $('alq-tipo').onchange = c; c(); }

/* Clima: dados reais do MET Norway. Sem resposta, avisa e indica o INMET */
if ($('clima')) {
  const lugares = { 'Porto Nacional': [-10.7081, -48.4172], Palmas: [-10.184, -48.3336], Mateiros: [-10.5464, -46.4168], Gurupi: [-11.7292, -49.0686], Araguaína: [-7.1911, -48.2072], 'Paraíso do Tocantins': [-10.1753, -48.8823] };
  const tempo = c => /thunder/.test(c) ? 'Trovoadas' : /heavyrain/.test(c) ? 'Chuva forte' : /rain|sleet/.test(c) ? 'Chuva' : /fog/.test(c) ? 'Neblina' : /^cloudy/.test(c) ? 'Nublado' : /partlycloudy/.test(c) ? 'Sol entre nuvens' : /fair/.test(c) ? 'Poucas nuvens' : 'Céu limpo';
  const tz = 'America/Araguaina', dia = d => new Date(d).toLocaleDateString('en-CA', { timeZone: tz });
  const sel = $('cidade-clima'), S = $('clima-corpo');
  sel.innerHTML = Object.keys(lugares).map(c => `<option>${c}</option>`).join(''); sel.value = guarda.ler('ph-cidade', 'Porto Nacional'); if (!sel.value) sel.value = 'Porto Nacional';
  const falha = () => { S.innerHTML = '<p style="margin-top:16px">A previsão não carregou agora. Você pode ver direto no <a href="https://portal.inmet.gov.br/" target="_blank" rel="noopener">INMET</a>.</p>'; };
  const ver = async () => {
    const c = sel.value, [lat, lon] = lugares[c], k = 'ph-clima-' + c; guarda.por('ph-cidade', c); S.innerHTML = '<p style="margin-top:16px">Buscando a previsão...</p>';
    try {
      let g = guarda.ler(k, null);
      if (!g || Date.now() - g.em > 36e5) { const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`); if (!r.ok) throw 0; const j = await r.json(); g = { em: Date.now(), at: j.properties.meta.updated_at, s: j.properties.timeseries.map(t => [t.time, t.data.instant.details.air_temperature, t.data.instant.details.relative_humidity, t.data.instant.details.wind_speed, (t.data.next_1_hours || t.data.next_6_hours || {}).summary?.symbol_code || '', t.data.next_1_hours?.details.precipitation_amount ?? null, t.data.next_6_hours?.details.precipitation_amount ?? 0]) }; guarda.por(k, g); }
      if (sel.value !== c) return;
      const a = g.s.filter(t => new Date(t[0]) <= new Date()).pop() || g.s[0], dias = {}; g.s.forEach(t => { (dias[dia(t[0])] ||= []).push(t); });
      const hoje = dia(Date.now()), prox = Object.keys(dias).filter(d => d > hoje).slice(0, 4);
      const chuva = l => { const h = l.filter(t => t[5] !== null); return (h.length ? h.reduce((x, t) => x + t[5], 0) : 0) + l.filter(t => t[5] === null).reduce((x, t) => x + t[6], 0); };
      S.innerHTML = `<div class="agora"><span class="grau">${Math.round(a[1])}°</span><p><b>${tempo(a[4])}</b><br>Umidade ${Math.round(a[2])}%, vento ${Math.round(a[3] * 3.6)} km/h</p></div><ul class="dias">${prox.map(d => { const l = dias[d], t = l.map(x => x[1]); return `<li><b>${new Date(d + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'long' })}</b>${Math.round(Math.min(...t))}° a ${Math.round(Math.max(...t))}°<br>Chuva: ${br(chuva(l), 0)} mm</li>`; }).join('')}</ul><small>Atualizado em ${new Date(g.at).toLocaleString('pt-BR', { timeZone: tz, dateStyle: 'short', timeStyle: 'short' })}. Dados: <a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway</a>, licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY 4.0</a>, com resumo próprio. Alertas oficiais: <a href="https://portal.inmet.gov.br/" target="_blank" rel="noopener">INMET</a>.</small>`;
    } catch { if (sel.value === c) falha(); }
  };
  sel.onchange = ver; ver();
}

/* Notícias e depoimentos: só aparecem quando existem de verdade */
const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
if ($('noticias') && PH.noticias.length) { $('noticias').hidden = false; $('noticias-lista').replaceChildren(...PH.noticias.map(n => { const a = el('a'); a.href = n.link; a.target = '_blank'; a.rel = 'noopener'; a.append(el('b', '', n.titulo), el('span', '', `${n.resumo} ${n.fonte}, ${n.data.split('-').reverse().join('/')}.`), el('i', '', 'Ler na fonte')); return a; })); }
if ($('dep')) { if (PH.depoimentos.length) $('dep').replaceChildren(...PH.depoimentos.map(d => { const a = el('div'); if (d.arquivo) { const k = d.tipo === 'foto' ? el('img') : el(d.tipo); k.src = base + d.arquivo; if (d.tipo === 'foto') { k.alt = d.nome; k.loading = 'lazy'; } else { k.controls = true; k.preload = 'none'; } a.append(k); } a.append(el('p', '', d.texto), el('b', '', `${d.nome}, ${d.cidade}`)); return a; })); else $('dep').remove(); }

/* Menu, links e filme */
$('abrir').onclick = () => { const on = $('menu').classList.toggle('on'); $('abrir').setAttribute('aria-expanded', on); };
addEventListener('keydown', e => { if (e.key === 'Escape' && $('menu').classList.contains('on')) { $('abrir').click(); $('abrir').focus(); } });
$('menu').onclick = e => { if (e.target.closest('a')) { $('menu').classList.remove('on'); $('abrir').setAttribute('aria-expanded', false); } };
$$('[data-zap]').forEach(a => { a.href = zap(comOrigem(a.dataset.zap)); a.target = '_blank'; a.rel = 'noopener'; });
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a) return; if (a.dataset.anuncio) evento('clique_anunciante', { empresa: a.dataset.anuncio }); else if (a.dataset.rede) evento('clique_rede', { rede: a.dataset.rede }); else if ('caixa' in a.dataset) evento('clique_simulador_caixa'); else if (a.href.includes('wa.me/')) evento('clique_whatsapp', { pagina: location.pathname }); else if (a.href.includes('whatsapp.com/channel')) evento('clique_canal', { canal: a.href }); });
$$('.filmes video').forEach(v => v.onplay = () => $$('.filmes video').forEach(o => o !== v && o.pause()));
const filme = $('filme');
if (filme) {
  const rodar = sim => { sim ? filme.play().catch(() => {}) : filme.pause(); };
  filme.onplay = filme.onpause = () => { $('pausa').textContent = filme.paused ? 'Reproduzir filme' : 'Pausar filme'; };
  $('pausa').onclick = () => { if (!filme.src) filme.src = filme.dataset.src; rodar(filme.paused); }; filme.onpause();
  /* o filme só baixa depois que a página abriu, e nunca em economia de dados */
  const pode = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData && !/2g|3g/.test(navigator.connection?.effectiveType || '');
  if (pode) addEventListener('load', () => setTimeout(() => { filme.src = filme.dataset.src; rodar(true); }, 600));
}
pintar();
if (PH.email) $$('[data-email]').forEach(e => { const a = document.createElement('a'); a.href = 'mailto:' + PH.email; a.textContent = PH.email; e.append(a); e.hidden = false; });

/* Contador de visitas reais: soma no robô do Google, no máximo uma vez a cada 24 horas por navegador.
   Só conta quem permitiu a medição. O bloco só aparece quando o total real chega ao mínimo de dados.js. */
const mostrarVisitas = total => {
  const c = $('visitas'); if (!c || !Number.isInteger(total) || total < (PH.contador?.minimo ?? 1000)) return;
  const n = c.querySelector('b'), texto = total.toLocaleString('pt-BR');
  c.querySelector('.so-leitor').textContent = texto; n.textContent = texto; c.hidden = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const olho = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; olho.disconnect();
    const t0 = performance.now(), passo = t => { const x = Math.min(1, Math.max(0, (t - t0) / 1600)); n.textContent = Math.round(total * (1 - Math.pow(1 - x, 3))).toLocaleString('pt-BR'); if (x < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  }, { threshold: .4 });
  olho.observe(c);
};
const visitar = async permitiu => {
  if (!PH.leads || !PH.contador) return;
  const agora = Date.now(), ultima = Number(guarda.ler('ph-visita', 0)), conta = permitiu && !navigator.webdriver && !(ultima <= agora && agora - ultima < 864e5);
  if (!conta && !$('visitas')) return;
  try {
    if (conta) { guarda.por('ph-visita', agora); if (guarda.ler('ph-visita', 0) !== agora) return; } // sem memória no navegador, não conta
    const r = await (await fetch(PH.leads, conta ? { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: '{"visita":1}' } : {})).json();
    if (conta && !r.ok) guarda.por('ph-visita', 0);
    mostrarVisitas(r.visitas);
  } catch { if (conta) guarda.por('ph-visita', 0); }
};

/* Medição de visitas: só no domínio oficial e com permissão */
if (noAr) {
  const medir = () => { const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=G-YEHW1Y035Z'; document.head.append(s); window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', 'G-YEHW1Y035Z'); if (P) evento('ver_imovel', { imovel: P }); };
  const r = guarda.ler('ph-medicao', null);
  setTimeout(() => visitar(r === true), 1500);
  if (r === true) medir();
  else if (r === null) {
    const c = document.createElement('div'); c.id = 'cookies'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', 'Contagem de visitas');
    c.innerHTML = `<span>Posso contar sua visita? <a href="${base}privacidade.html">Saiba mais</a></span><button data-r="0">Não</button><button data-r="1">Pode</button>`;
    c.onclick = e => { const b = e.target.closest('[data-r]'); if (b) { const s = b.dataset.r === '1'; guarda.por('ph-medicao', s); if (s) { medir(); visitar(true); } c.remove(); } };
    document.body.append(c);
  }
  if ($('rever')) $('rever').onclick = () => { try { localStorage.removeItem('ph-medicao'); } catch {} location.reload(); };
}
}
