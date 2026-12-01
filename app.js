import { products, platforms, campaigns, dataRange } from './data.js';
import { initialFilters, filterRecords, unattributedRecords, previousFilters, summarize, groupRecords, percent, number, money, percentage } from './metrics.js';
import { highlightCard, metricGroup, panel, bars, table, emptyState } from './components.js';

const form = document.querySelector('#filters');
const fields = Object.fromEntries(['start', 'end', 'product', 'platform'].map((name) => [name, document.getElementById(name)]));
const rankingType = document.querySelector('#ranking-type');
const rankingSearch = document.querySelector('#ranking-search');
let currentRecords = [];

function displayDate(date) {
  return new Intl.DateTimeFormat('es-ES', { timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}

function setFilters(filters) {
  Object.entries(fields).forEach(([name, field]) => { field.value = filters[name]; });
}

function getFilters() {
  return Object.fromEntries(Object.entries(fields).map(([name, field]) => [name, field.value]));
}

function grouped(records, field, entities) {
  const groups = groupRecords(records, field);
  const options = groups.unattributed ? [...entities, { id: 'unattributed', name: 'Sin atribuir' }] : entities;
  return options.filter((entity) => groups[entity.id]).map((entity) => ({ ...entity, metrics: summarize(groups[entity.id]) }));
}

function comparison(current, previous) {
  if (current == null || previous == null || previous === 0) return 'Sin comparación disponible';
  const change = (current - previous) / previous * 100;
  return `${change > 0 ? '+' : ''}${percentage(change)} frente al periodo anterior`;
}

function renderHighlights(summary, previous) {
  const cards = [
    ['Importe de ventas', money(summary.revenue), comparison(summary.revenue, previous?.revenue), 'bg-[#e6f4ec] text-[#418361]'],
    ['Tus comisiones', money(summary.commissions), comparison(summary.commissions, previous?.commissions), 'bg-[#fcece6] text-[#ba7059]'],
    ['Impresiones', number(summary.impressions), comparison(summary.impressions, previous?.impressions), 'bg-[#edf1f8] text-[#617ba0]'],
    ['Engagement', percentage(summary.engagement), previous?.engagement == null ? 'Sin comparación disponible' : `${number(summary.engagement - previous.engagement, 1)} puntos frente al periodo anterior`, 'bg-[#fff1dc] text-[#ad7c38]'],
  ];
  document.querySelector('#highlights').innerHTML = cards.map((card) => highlightCard(...card)).join('');
}

function renderKpis(summary) {
  const groups = [
    ['Volumen', [['Ventas', number(summary.sales)], ['Inscripciones', number(summary.registrations)], ['Usuarios activos', number(summary.activeUsers)], ['Impresiones', number(summary.impressions)]]],
    ['Ingresos', [['Ventas', money(summary.revenue)], ['Comisiones (15 %)', money(summary.commissions)], ['MRR de suscripciones', money(summary.mrr)], ['Precio medio', money(summary.averagePrice)]]],
    ['Engagement', [['Tasa de engagement', percentage(summary.engagement)], ['Interacciones', number(summary.interactions)], ['Conversión', percentage(summary.conversion)]]],
    ['Retención', [['Churn', percentage(summary.churn)], ['Permanencia media', summary.retention == null ? 'No disponible' : `${number(summary.retention, 1)} días`], ['Compleción', percentage(summary.completion)]]],
    ['Rendimiento', [['Conversiones', number(summary.sales)], ['CTR', percentage(summary.ctr)], ['Conversión', percentage(summary.conversion)]]],
    ['Satisfacción', [['NPS', summary.nps == null ? 'No disponible' : number(summary.nps, 1)], ['CSAT', percentage(summary.csat)]]],
    ['Eficiencia', [['Coste por resultado', money(summary.costPerResult)], ['Margen', percentage(summary.margin)], ['Tiempo medio de venta', summary.duration == null ? 'No disponible' : `${number(summary.duration, 1)} días`]]],
  ];
  document.querySelector('#kpi-groups').innerHTML = groups.map(([title, metrics]) => metricGroup(title, metrics)).join('');
}

function renderDrivers(records, summary) {
  const platformGroups = grouped(records, 'platform', platforms);
  const productGroups = grouped(records, 'product', products);
  const funnel = [
    ['Impresiones', summary.impressions], ['Clics', summary.clicks], ['Leads', summary.leads],
    ['Leads cualificados', summary.qualified], ['Ventas', summary.sales],
  ];
  const funnelItems = funnel.map(([label, value], index) => ({ label, value, display: number(value), detail: index ? `${percentage(percent(value, funnel[index - 1][1]))} de la etapa anterior` : 'Inicio del embudo' }));
  const platformItems = platformGroups.map(({ name, metrics }) => ({ label: name, value: metrics.reach, display: `${number(metrics.reach)} personas`, detail: `Engagement ${percentage(metrics.engagement)} · ${number(metrics.sales)} conversiones` }));
  const productItems = productGroups.map(({ name, metrics }) => ({ label: name, value: metrics.commissions, display: money(metrics.commissions), detail: `Conversión ${percentage(metrics.conversion)}` }));
  const quality = metricGroup('Calidad de leads', [['Leads cualificados / leads', percentage(summary.qualification)], ['Asistentes / inscritos', percentage(summary.attendance)], ['Aprobados / asistentes', percentage(summary.pass)]]);
  const activityRows = platformGroups.map(({ name, metrics }) => [name, number(metrics.posts), number(metrics.stories), number(metrics.reels), number(metrics.videos)]);
  const engagementRows = platformGroups.map(({ name, metrics }) => [name, number(metrics.likes), number(metrics.comments), number(metrics.shares), number(metrics.saves)]);

  document.querySelector('#driver-content').innerHTML = [
    panel('Embudo de conversión', bars(funnelItems), 'De las impresiones a las ventas; tasa entre etapas.'),
    panel('Rendimiento por plataforma', bars(platformItems), 'Alcance de personas, engagement y conversiones.'),
    panel('Comisiones por producto', bars(productItems), 'Importe de comisiones y conversión por producto.'),
    quality,
    panel('Actividad por plataforma', table(['Plataforma', 'Posts', 'Stories', 'Reels', 'Vídeos'], activityRows, 'Actividad por plataforma')),
    panel('Interacciones por plataforma', table(['Plataforma', 'Me gusta', 'Comentarios', 'Compartidos', 'Guardados'], engagementRows, 'Interacciones por plataforma')),
  ].join('');
}

function bestLabel(value, best) {
  return value === best ? `${number(value)} · Mejor` : number(value);
}

function alerts(summary, previous) {
  if (!previous) return emptyState('No hay datos suficientes para comparar con el periodo anterior.');
  const messages = [];
  let hasComparison = false;
  if (summary.clicks >= 100 && previous.clicks >= 100 && previous.conversion > 0) {
    hasComparison = true;
    const change = (summary.conversion - previous.conversion) / previous.conversion * 100;
    if (change <= -20) messages.push(`Caída de conversión del ${percentage(Math.abs(change))} frente al periodo anterior.`);
    if (change >= 20) messages.push(`Pico de conversión del ${percentage(change)} frente al periodo anterior.`);
  }
  if (summary.sales >= 10 && previous.sales >= 10 && previous.costPerResult > 0) {
    hasComparison = true;
    const change = (summary.costPerResult - previous.costPerResult) / previous.costPerResult * 100;
    if (change >= 50) messages.push(`Coste por resultado ${percentage(change)} superior al periodo anterior.`);
  }
  if (!hasComparison) return emptyState('No hay datos suficientes para evaluar alertas.');
  if (!messages.length) return emptyState('Sin alertas para el periodo seleccionado.');
  return `<ul class="space-y-2">${messages.map((message) => `<li class="rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">${message}</li>`).join('')}</ul>`;
}

function renderOperations(records, summary, previous) {
  const productGroups = grouped(records, 'product', products);
  const platformGroups = grouped(records, 'platform', platforms);
  const campaignGroups = grouped(records, 'campaign', campaigns);
  const productRows = productGroups.map(({ name, price, metrics }) => [name, money(price), money(metrics.commissions), number(metrics.sales), percentage(metrics.roi)]);
  const bestReach = Math.max(...platformGroups.map(({ metrics }) => metrics.reach), 0);
  const bestEngagement = Math.max(...platformGroups.map(({ metrics }) => metrics.engagement ?? -Infinity));
  const bestSales = Math.max(...platformGroups.map(({ metrics }) => metrics.sales), 0);
  const platformRows = platformGroups.map(({ name, metrics }) => [name, bestLabel(metrics.reach, bestReach), metrics.engagement == null ? 'No disponible' : `${percentage(metrics.engagement)}${metrics.engagement === bestEngagement ? ' · Mejor' : ''}`, bestLabel(metrics.sales, bestSales)]);
  const campaignRows = campaignGroups.map(({ name, start, end, product, metrics }) => [name, start && end ? `${displayDate(start)} – ${displayDate(end)}` : 'No disponible', products.find((item) => item.id === product)?.name ?? 'Sin atribuir', number(metrics.sales), money(metrics.commissions), percentage(metrics.roi)]);
  document.querySelector('#operations-content').innerHTML = [
    panel('Productos', table(['Producto', 'Precio', 'Comisiones', 'Conversiones', 'ROI'], productRows, 'Resultados por producto'), 'ROI calculado sobre comisiones y costes atribuidos.'),
    panel('Plataformas', table(['Plataforma', 'Alcance', 'Engagement', 'Conversiones'], platformRows, 'Resultados por plataforma'), 'Se indica la mejor plataforma por métrica; los empates se comparten.'),
    panel('Campañas', table(['Campaña', 'Fechas', 'Producto', 'Conversiones', 'Comisiones', 'ROI'], campaignRows, 'Resultados por campaña'), 'Las métricas corresponden al periodo filtrado.'),
    panel('Alertas', alerts(summary, previous), 'Conversión: cambio relativo ≥ 20 % con 100 clics por periodo. Coste: aumento ≥ 50 % con 10 conversiones por periodo.'),
  ].join('');
}

function renderRanking() {
  const type = rankingType.value;
  const search = rankingSearch.value.trim().toLocaleLowerCase('es-ES');
  const summary = summarize(currentRecords);
  let rows;
  let criterion;
  if (type === 'products') {
    criterion = 'Ordenado por comisiones generadas.';
    rows = grouped(currentRecords, 'product', products).sort((left, right) => right.metrics.commissions - left.metrics.commissions).map(({ name, metrics }) => [name, money(metrics.commissions), percentage(metrics.conversion)]);
  } else if (type === 'platforms') {
    criterion = 'Ordenado por conversiones.';
    rows = grouped(currentRecords, 'platform', platforms).sort((left, right) => right.metrics.sales - left.metrics.sales).map(({ name, metrics }) => [name, number(metrics.sales), percentage(metrics.conversion)]);
  } else if (type === 'campaigns') {
    criterion = 'Ordenado por comisiones generadas.';
    rows = grouped(currentRecords, 'campaign', campaigns).sort((left, right) => right.metrics.commissions - left.metrics.commissions).map(({ name, metrics }) => [name, money(metrics.commissions), percentage(metrics.roi)]);
  } else {
    criterion = 'Campañas con al menos 100 clics y conversión inferior al 80 % de la tasa global.';
    rows = grouped(currentRecords, 'campaign', campaigns).filter(({ metrics }) => metrics.clicks >= 100 && summary.conversion != null && metrics.conversion < summary.conversion * 0.8).sort((left, right) => left.metrics.conversion - right.metrics.conversion).map(({ name, metrics }) => [name, number(metrics.clicks), percentage(metrics.conversion)]);
  }
  rows = rows.filter((row) => row[0].toLocaleLowerCase('es-ES').includes(search));
  const headers = type === 'platforms' ? ['Plataforma', 'Conversiones', 'Conversión'] : type === 'opportunities' ? ['Campaña', 'Clics', 'Conversión'] : ['Nombre', 'Comisiones', type === 'campaigns' ? 'ROI' : 'Conversión'];
  document.querySelector('#ranking-content').innerHTML = `<p class="mb-3 text-xs text-stone-500">${criterion}</p>${table(headers, rows, 'Listado seleccionado')}`;
}

function render() {
  const filters = getFilters();
  const invalid = !filters.start || !filters.end || filters.start > filters.end || filters.start < dataRange.start || filters.end > dataRange.end;
  document.querySelector('#filter-error').classList.toggle('hidden', !invalid);
  if (invalid) {
    currentRecords = [];
    document.querySelector('#period-label').textContent = 'Periodo no válido';
    ['#highlights', '#kpi-groups', '#driver-content', '#operations-content', '#ranking-content'].forEach((selector) => { document.querySelector(selector).innerHTML = emptyState('Selecciona un periodo válido.'); });
    return;
  }
  currentRecords = filterRecords(filters);
  const previousPeriod = previousFilters(filters);
  const previousRecords = previousPeriod ? filterRecords(previousPeriod) : [];
  const previous = previousRecords.length ? summarize(previousRecords) : null;
  const summary = summarize(currentRecords);
  const omitted = unattributedRecords(filters).length;
  document.querySelector('#period-label').textContent = `Periodo: ${displayDate(filters.start)} a ${displayDate(filters.end)} · Suscripciones al cierre del periodo${omitted ? ` · ${number(omitted)} registros sin atribución excluidos` : ''}`;
  if (!currentRecords.length) {
    ['#highlights', '#kpi-groups', '#driver-content', '#operations-content', '#ranking-content'].forEach((selector) => { document.querySelector(selector).innerHTML = emptyState(); });
    return;
  }
  renderHighlights(summary, previous);
  renderKpis(summary);
  renderDrivers(currentRecords, summary);
  renderOperations(currentRecords, summary, previous);
  renderRanking();
}

form.addEventListener('change', render);
form.addEventListener('reset', (event) => { event.preventDefault(); setFilters(initialFilters); render(); });
rankingType.addEventListener('change', renderRanking);
rankingSearch.addEventListener('input', renderRanking);
setFilters(initialFilters);
render();