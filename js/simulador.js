/* Simulador da casa própria. Conta de exemplo: não consulta banco e não guarda nada. */
(function () {
  const LIMITE = 0.30; // a Caixa informa parcela de até 30% da renda familiar bruta

  function calcular({ valor, entrada, anos, juros, renda, sistema }) {
    const n = Math.round(anos * 12), F = valor - entrada;
    if (![valor, entrada, anos, juros].every(Number.isFinite) || valor <= 0 || entrada < 0 || F <= 0 || n < 1 || n > 420 || juros < 0 || juros > 40) return null;
    const i = Math.pow(1 + juros / 100, 1 / 12) - 1;
    const fator = sistema === 'SAC' ? 1 / n + i : i ? i / (1 - Math.pow(1 + i, -n)) : 1 / n; // primeira parcela para cada real financiado
    const primeira = F * fator, ultima = sistema === 'SAC' ? F / n * (1 + i) : primeira;
    const r = { financiado: F, primeira, ultima, rendaMinima: primeira / LIMITE, parteEntrada: entrada / valor };
    if (renda > 0) { r.parcelaMaxima = renda * LIMITE; r.compra = r.parcelaMaxima / fator + entrada; r.cabe = primeira <= r.parcelaMaxima; }
    return r;
  }
  if (typeof document === 'undefined') { globalThis.simularPH = calcular; return; }

  const $ = id => document.getElementById(id);
  const num = t => { t = String(t).replace(/[R$\s]/g, ''); return t === '' ? NaN : Number(/,/.test(t) || /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t); };
  const reais = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

  const q = new URLSearchParams(location.search), veio = Number(q.get('valor')), cod = (q.get('cod') || '').replace(/[^\w-]/g, '').slice(0, 10);
  if (veio >= 30000 && veio <= 20000000) { $('s-valor').value = veio.toLocaleString('pt-BR'); $('s-entrada').value = Math.round(veio * .2).toLocaleString('pt-BR'); }

  function mostrar() {
    const sistema = $('s-sistema').value, renda = num($('s-renda').value);
    const d = { valor: num($('s-valor').value), entrada: num($('s-entrada').value || '0'), anos: num($('s-anos').value), juros: num($('s-juros').value), renda, sistema };
    const r = calcular(d), conta = $('s-conta');
    if (!r) {
      $('s-sai').textContent = 'Confira os valores';
      $('s-detalhe').textContent = 'A entrada precisa ser menor que o valor do imóvel e o prazo vai até 35 anos.';
      $('s-renda-sai').textContent = ''; conta.value = ''; $('s-vai').hidden = true; return;
    }
    $('s-sai').textContent = reais(r.primeira) + ' por mês';
    $('s-detalhe').textContent = (sistema === 'SAC' ? `É a primeira parcela. Ela diminui até cerca de ${reais(r.ultima)} no fim.` : 'Parcela igual do começo ao fim, antes da correção do contrato.') + ` Financiado: ${reais(r.financiado)}. Entrada: ${Math.round(r.parteEntrada * 100)}% do valor.`;
    $('s-renda-sai').textContent = r.compra
      ? (r.cabe ? `A parcela cabe em 30% da renda informada (${reais(r.parcelaMaxima)}). ` : `A parcela passa de 30% da renda informada (${reais(r.parcelaMaxima)}). Tente uma entrada maior ou um imóvel de menor valor. `) + `Com essa entrada e esses juros, a conta chega a um imóvel de até ${reais(r.compra)}.`
      : `Para essa parcela ficar em 30% da renda, a família precisaria de cerca de ${reais(r.rendaMinima)} por mês.`;
    conta.value = `${cod ? 'Imóvel ' + cod + ', ' : ''}valor ${reais(d.valor)}, entrada ${reais(d.entrada)}, ${d.anos} anos, juros de exemplo ${String(d.juros).replace('.', ',')}% ao ano, ${sistema}: primeira parcela ${reais(r.primeira)}`;
    $('s-vai').hidden = false; $('s-vai').textContent = 'Vai junto no pedido: ' + conta.value + '. A sua renda não é enviada.';
  }
  ['s-valor', 's-entrada', 's-anos', 's-juros', 's-renda', 's-sistema'].forEach(k => $(k).addEventListener('input', mostrar));
  mostrar();
})();
