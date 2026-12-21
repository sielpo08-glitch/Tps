'use strict';
// Config e stato
const FILE_FOOD = 'data/food.json';      // prodotti food -> JSON
const FILE_NONFOOD = 'data/nonfood.xml'; // prodotti non food -> XML
const S = { prodotti: [], cart: {}, tab: 'tutti', cat: '', q: '', ord: '' };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EUR = n => n.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
const eurPdf = n => 'EUR ' + n.toFixed(2).replace('.', ',');
const passo = p => (p.unita === 'kg' ? 0.5 : 1);
const qta = n => String(n).replace('.', ',');
const trova = id => S.prodotti.find(p => p.id === id);

// Lettura file remoti: SOLO XMLHttpRequest
function leggi(url, tipo, ok, ko) {
  const r = new XMLHttpRequest();
  r.open('GET', url);
  if (tipo === 'xml') r.overrideMimeType('text/xml');
  r.onreadystatechange = function () {
    if (r.readyState !== 4) return;
    if (r.status === 200) {
      try {
        if (tipo === 'xml') { if (!r.responseXML || r.responseXML.querySelector('parsererror')) throw 0; ok(r.responseXML); }
        else ok(JSON.parse(r.responseText));
      } catch (e) { ko('Il file ' + url + ' non è valido.'); }
    } else ko('Impossibile leggere ' + url + ' (stato ' + r.status + '). Apri il sito da un server (es. Live Server, Vercel), non con file://.');
  };
  r.send();
}

/* Dai due formati si ottiene lo stesso oggetto prodotto */
function daJSON(d) {
  return d.prodotti.map(p => ({ id: p.id, gruppo: 'food', nome: p.nome, categoria: p.categoria, prezzo: +p.prezzo,
    unita: p.unita, iva: +p.iva, emoji: p.emoji, descrizione: p.descrizione, car: p.caratteristiche || {} }));
}
function daXML(x) {
  const t = (p, s) => (p.querySelector(s) || {}).textContent || '';
  return [...x.querySelectorAll('prodotto')].map(p => ({ id: p.getAttribute('id'), gruppo: 'nonfood', nome: t(p, 'nome'),
    categoria: t(p, 'categoria'), prezzo: parseFloat(t(p, 'prezzo')), unita: t(p, 'unita'), iva: parseFloat(t(p, 'iva')),
    emoji: t(p, 'emoji'), descrizione: t(p, 'descrizione'),
    car: Object.fromEntries([...p.querySelectorAll('caratteristiche > c')].map(c => [c.getAttribute('nome'), c.textContent])) }));
}

function carica() {
  let attesi = 2; const errori = [];
  const fine = () => {
    if (--attesi) return;
    if (errori.length) $('#avviso').textContent = errori.join(' ');
    aggiornaCategorie(); render();
  };
  leggi(FILE_FOOD, 'json', d => { S.prodotti.push(...daJSON(d)); fine(); }, e => { errori.push(e); fine(); });
  leggi(FILE_NONFOOD, 'xml', x => { S.prodotti.push(...daXML(x)); fine(); }, e => { errori.push(e); fine(); });
}

// Catalogo
function visibili() {
  const q = S.q.toLowerCase();
  let l = S.prodotti.filter(p => (S.tab === 'tutti' || p.gruppo === S.tab) && (!S.cat || p.categoria === S.cat) &&
    (!q || (p.nome + ' ' + p.categoria + ' ' + p.descrizione).toLowerCase().includes(q)));
  if (S.ord === 'az') l.sort((a, b) => a.nome.localeCompare(b.nome));
  if (S.ord === 'asc') l.sort((a, b) => a.prezzo - b.prezzo);
  if (S.ord === 'desc') l.sort((a, b) => b.prezzo - a.prezzo);
  return l;
}
function aggiornaCategorie() {
  const cats = [...new Set(S.prodotti.filter(p => S.tab === 'tutti' || p.gruppo === S.tab).map(p => p.categoria))].sort();
  if (!cats.includes(S.cat)) S.cat = '';
  $('#cat').innerHTML = '<option value="">Tutte</option>' + cats.map(c => `<option${c === S.cat ? ' selected' : ''}>${esc(c)}</option>`).join('');
}
function render() {
  const l = visibili();
  $('#risultati').textContent = l.length + (l.length === 1 ? ' prodotto' : ' prodotti');
  $('#griglia').innerHTML = l.length ? l.map(p => {
    const car = Object.entries(p.car).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    return `<article class="card"><div class="foto">Immagine non disponibile</div>
    <div class="corpo"><h3>${esc(p.nome)}</h3><p class="cat">${esc(p.categoria)} (${p.gruppo === 'food' ? 'food' : 'non food'})</p><p class="desc">${esc(p.descrizione)}</p>
    ${car ? `<details><summary>Caratteristiche</summary><dl>${car}</dl></details>` : ''}
    <p class="prezzo"><strong>${EUR(p.prezzo)}</strong> <span>/ ${esc(p.unita)}</span></p>
    <button class="primario" data-add="${esc(p.id)}">Aggiungi al carrello</button></div></article>`;
  }).join('') : '<p class="vuoto">Nessun prodotto trovato. Prova a cambiare ricerca o categoria.</p>';
}

// Carrello
const totale = () => Object.entries(S.cart).reduce((s, [id, q]) => s + Math.round(trova(id).prezzo * q * 100) / 100, 0);
function aggiungi(id, d) {
  const p = trova(id); const q = Math.round(((S.cart[id] || 0) + d * passo(p)) * 100) / 100;
  if (q <= 0) delete S.cart[id]; else S.cart[id] = q;
  renderCarrello();
}
function renderCarrello() {
  const ids = Object.keys(S.cart);
  $('#conta').textContent = ids.length;
  $('#totale').textContent = EUR(totale());
  $('#righe').innerHTML = ids.length ? ids.map(id => {
    const p = trova(id), q = S.cart[id];
    return `<div class="riga"><div><b>${esc(p.nome)}</b><span class="muted">${EUR(p.prezzo)} / ${esc(p.unita)}</span>
    <div class="qta"><button data-d="-1" data-id="${esc(id)}" aria-label="Diminuisci">−</button><span>${qta(q)} ${esc(p.unita)}</span>
    <button data-d="1" data-id="${esc(id)}" aria-label="Aumenta">+</button></div></div>
    <div><strong>${EUR(Math.round(p.prezzo * q * 100) / 100)}</strong><br><button class="rm" data-rm="${esc(id)}">Rimuovi</button></div></div>`;
  }).join('') : '<p class="vuoto">Il carrello è vuoto.</p>';
  $('#vaiCassa').disabled = !ids.length;
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2600); }

// Scontrino PDF (jsPDF)
function scontrino(c) {
  if (!window.jspdf) { toast('Libreria PDF non caricata: controlla la connessione.'); return false; }
  const righe = Object.entries(S.cart).map(([id, q]) => ({ p: trova(id), q }));
  const aliquote = {};
  righe.forEach(({ p, q }) => { aliquote[p.iva] = (aliquote[p.iva] || 0) + Math.round(p.prezzo * q * 100) / 100; });
  const W = 80, M = 5, H = 115 + righe.length * 14 + Object.keys(aliquote).length * 5;
  const doc = new window.jspdf.jsPDF({ unit: 'mm', format: [W, H] });
  const num = Date.now().toString().slice(-8);
  let y = 10;
  const riga = (a, b, bold) => { doc.setFont('courier', bold ? 'bold' : 'normal'); doc.text(a, M, y); if (b) doc.text(b, W - M, y, { align: 'right' }); y += 4.2; };
  const linea = () => { doc.line(M, y - 2.5, W - M, y - 2.5); y += 1.5; };
  doc.setFont('courier', 'bold'); doc.setFontSize(14); doc.text('NEGOZIO ONLINE', W / 2, y, { align: 'center' }); y += 5;
  doc.setFontSize(8); doc.setFont('courier', 'normal'); doc.text('SCONTRINO NON FISCALE', W / 2, y, { align: 'center' }); y += 6;
  riga('N. ' + num, new Date().toLocaleString('it-IT'));
  linea();
  riga('Cliente', '', true);
  [c.nome + ' ' + c.cognome, c.indirizzo, c.cap + ' ' + c.citta, c.email, 'Tel. ' + c.tel].forEach(t =>
    doc.splitTextToSize(t, W - 2 * M).forEach(s => riga(s)));
  linea();
  righe.forEach(({ p, q }) => {
    doc.setFont('courier', 'bold');
    doc.splitTextToSize(p.nome, W - 2 * M).forEach(s => { doc.text(s, M, y); y += 4; });
    riga(`  ${qta(q)} ${p.unita} x ${p.prezzo.toFixed(2).replace('.', ',')}`, eurPdf(Math.round(p.prezzo * q * 100) / 100));
    y += 1;
  });
  linea();
  doc.setFontSize(11); riga('TOTALE', eurPdf(totale()), true); doc.setFontSize(8);
  y += 1; riga('di cui IVA (prezzi IVA inclusa)', '');
  Object.entries(aliquote).forEach(([a, lordo]) => {
    const imp = lordo / (1 + a / 100); riga(`  ${a}% su ${imp.toFixed(2).replace('.', ',')}`, eurPdf(lordo - imp));
  });
  y += 4; doc.setFont('courier', 'bold'); doc.text('Grazie per l\'acquisto!', W / 2, y, { align: 'center' });
  doc.save('scontrino-' + num + '.pdf');
  return true;
}

// Eventi
$('#griglia').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { aggiungi(b.dataset.add, 1); toast('Prodotto aggiunto'); } });
$('#righe').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.d) aggiungi(b.dataset.id, +b.dataset.d);
  if (b.dataset.rm) { delete S.cart[b.dataset.rm]; renderCarrello(); }
});
document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  S.tab = b.dataset.tab; aggiornaCategorie(); render();
}));
$('#cerca').addEventListener('input', e => { S.q = e.target.value.trim(); render(); });
$('#cat').addEventListener('change', e => { S.cat = e.target.value; render(); });
$('#ord').addEventListener('change', e => { S.ord = e.target.value; render(); });
$('#apriCarrello').addEventListener('click', () => { $('#drawer').hidden = false; });
$('#chiudiCarrello').addEventListener('click', () => { $('#drawer').hidden = true; });
$('#svuota').addEventListener('click', () => { S.cart = {}; renderCarrello(); });
$('#vaiCassa').addEventListener('click', () => $('#cassa').showModal());
$('#annulla').addEventListener('click', () => $('#cassa').close());
$('#modulo').addEventListener('submit', e => {
  e.preventDefault();
  const dati = Object.fromEntries(new FormData(e.target));
  if (scontrino(dati)) { S.cart = {}; renderCarrello(); $('#cassa').close(); $('#drawer').hidden = true; e.target.reset(); toast('Scontrino generato'); }
});

renderCarrello();
carica();
