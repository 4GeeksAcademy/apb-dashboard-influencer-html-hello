import { products, dailyRecords, commissionRate, dataRange } from './data.js';

const productPrices = Object.fromEntries(products.map((product) => [product.id, product.price]));
const dayMilliseconds = 86400000;

export const initialFilters = { start: '2026-11-01', end: dataRange.end, product: 'all', platform: 'all' };

export function filterRecords(filters) {
  return dailyRecords.filter((record) => record.date >= filters.start && record.date <= filters.end
    && (filters.product === 'all' || record.product === filters.product)
    && (filters.platform === 'all' || record.platform === filters.platform));
}

export function unattributedRecords(filters) {
  return dailyRecords.filter((record) => record.date >= filters.start && record.date <= filters.end
    && (filters.product === 'all' || record.product == null || record.product === filters.product)
    && (filters.platform === 'all' || record.platform == null || record.platform === filters.platform)
    && ((filters.product !== 'all' && record.product == null) || (filters.platform !== 'all' && record.platform == null)));
}

export function previousFilters(filters) {
  const start = Date.parse(`${filters.start}T00:00:00Z`);
  const end = Date.parse(`${filters.end}T00:00:00Z`);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return null;
  const previousEnd = start - dayMilliseconds;
  const previousStart = previousEnd - (end - start);
  const formatDate = (time) => new Date(time).toISOString().slice(0, 10);
  if (formatDate(previousStart) < dataRange.start || filters.end > dataRange.end) return null;
  return { ...filters, start: formatDate(previousStart), end: formatDate(previousEnd) };
}

export const percent = (numerator, denominator) => denominator ? numerator / denominator * 100 : null;
export const number = (value, digits = 0) => value == null ? 'No disponible' : new Intl.NumberFormat('es-ES', { useGrouping: 'always', maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
export const money = (value) => value == null ? 'No disponible' : new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', useGrouping: 'always' }).format(value);
export const percentage = (value) => value == null ? 'No disponible' : `${number(value, 1)} %`;

export function summarize(records) {
  const sum = (field) => records.reduce((total, record) => total + record[field], 0);
  const sales = sum('sales');
  const missingPrice = records.some((record) => record.sales && record.unitPrice == null && productPrices[record.product] == null);
  const revenue = missingPrice ? null : records.reduce((total, record) => total + record.sales * (record.unitPrice ?? productPrices[record.product] ?? 0), 0);
  const commissions = revenue == null ? null : revenue * commissionRate;
  const cost = sum('cost');
  const impressions = sum('impressions');
  const clicks = sum('clicks');
  const leads = sum('leads');
  const interactions = sum('likes') + sum('comments') + sum('shares') + sum('saves');
  const firstDate = records.length ? records.reduce((first, record) => record.date < first ? record.date : first, records[0].date) : null;
  const lastDate = records.length ? records.reduce((last, record) => record.date > last ? record.date : last, records[0].date) : null;
  const firstSnapshot = records.filter((record) => record.date === firstDate);
  const lastSnapshot = records.filter((record) => record.date === lastDate);
  const subscriberStart = firstSnapshot.reduce((total, record) => total + record.subscribersStart, 0);
  const subscriberEnd = lastSnapshot.reduce((total, record) => total + record.subscribersEnd, 0);
  const mrr = lastSnapshot.reduce((total, record) => total + record.subscribersEnd * record.subscriptionPrice, 0);
  const responsesNps = sum('promoters') + sum('passives') + sum('detractors');

  return {
    count: records.length, sales, revenue, commissions, cost, impressions, clicks, leads, interactions,
    qualified: sum('qualified'), attendees: sum('attendees'), approved: sum('approved'),
    reach: sum('reach'), activeUsers: sum('activeUsers'), registrations: sum('registrations'),
    likes: sum('likes'), comments: sum('comments'), shares: sum('shares'), saves: sum('saves'),
    posts: sum('posts'), stories: sum('stories'), reels: sum('reels'), videos: sum('videos'),
    conversion: percent(sales, clicks), ctr: percent(clicks, impressions), engagement: percent(interactions, impressions),
    qualification: percent(sum('qualified'), leads), attendance: percent(sum('attendees'), sum('registrations')),
    pass: percent(sum('approved'), sum('attendees')), completion: percent(sum('completed'), sum('started')),
    churn: percent(sum('cancellations'), subscriberStart),
    retention: subscriberEnd ? lastSnapshot.reduce((total, record) => total + record.retentionDaysTotal, 0) / subscriberEnd : null,
    duration: sales ? sum('durationDaysTotal') / sales : null,
    nps: responsesNps ? (sum('promoters') - sum('detractors')) / responsesNps * 100 : null,
    csat: percent(sum('satisfied'), sum('responses')),
    averagePrice: sales && revenue != null ? revenue / sales : null,
    roi: commissions == null ? null : percent(commissions - cost, cost), margin: commissions == null ? null : percent(commissions - cost, commissions),
    costPerResult: sales ? cost / sales : null, mrr: lastSnapshot.length ? mrr : null,
  };
}

export function groupRecords(records, field) {
  return Object.groupBy ? Object.groupBy(records, (record) => record[field] ?? 'unattributed') : records.reduce((groups, record) => {
    (groups[record[field] ?? 'unattributed'] ??= []).push(record);
    return groups;
  }, {});
}