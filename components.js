export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export function highlightCard(label, value, detail, accent = 'bg-[#e9f4ed] text-[#377b5f]') {
  return `<article class="min-w-0 rounded-md border border-stone-200 bg-white p-5 shadow-sm"><div class="flex items-start justify-between gap-2"><h3 class="text-sm font-medium text-stone-500">${escapeHtml(label)}</h3><span aria-hidden="true" class="grid h-8 w-8 shrink-0 place-items-center rounded ${accent}">●</span></div><p class="mt-5 break-words font-['Manrope',sans-serif] text-2xl font-extrabold text-[#182124]">${escapeHtml(value)}</p><p class="mt-2 text-xs text-stone-500">${escapeHtml(detail)}</p></article>`;
}

export function metricGroup(title, metrics) {
  return `<article class="rounded-md border border-stone-200 bg-white p-5"><h3 class="font-['Manrope',sans-serif] text-sm font-bold">${escapeHtml(title)}</h3><dl class="mt-4 divide-y divide-stone-100">${metrics.map(([label, value]) => `<div class="flex items-baseline justify-between gap-4 py-2"><dt class="text-xs text-stone-500">${escapeHtml(label)}</dt><dd class="text-right text-sm font-bold text-stone-800">${escapeHtml(value)}</dd></div>`).join('')}</dl></article>`;
}

export function panel(title, content, subtitle = '') {
  return `<article class="min-w-0 rounded-md border border-stone-200 bg-white p-5 sm:p-6"><h3 class="font-['Manrope',sans-serif] text-base font-bold">${escapeHtml(title)}</h3>${subtitle ? `<p class="mt-1 text-xs leading-5 text-stone-500">${escapeHtml(subtitle)}</p>` : ''}<div class="mt-5">${content}</div></article>`;
}

export function bars(items, maxValue) {
  if (!items.length) return emptyState();
  const maximum = Math.max(maxValue || 0, ...items.map((item) => item.value), 1);
  return `<ul class="space-y-4">${items.map((item) => `<li><div class="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm"><span class="font-medium text-stone-700">${escapeHtml(item.label)}</span><span class="font-semibold text-stone-900">${escapeHtml(item.display)}</span></div><progress class="h-2 w-full accent-[#c47762]" max="${maximum}" value="${Math.max(0, item.value)}" aria-label="${escapeHtml(`${item.label}: ${item.display}`)}">${escapeHtml(item.display)}</progress>${item.detail ? `<p class="mt-1 text-xs text-stone-500">${escapeHtml(item.detail)}</p>` : ''}</li>`).join('')}</ul>`;
}

export function table(headers, rows, caption) {
  if (!rows.length) return emptyState();
  return `<div class="overflow-x-auto"><table class="w-full min-w-[600px] text-left text-sm"><caption class="sr-only">${escapeHtml(caption)}</caption><thead><tr class="border-b border-stone-200 text-xs uppercase text-stone-500">${headers.map((header) => `<th scope="col" class="px-3 py-3 font-semibold first:pl-0">${escapeHtml(header)}</th>`).join('')}</tr></thead><tbody class="divide-y divide-stone-100">${rows.map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row" class="px-3 py-4 pl-0 font-semibold text-stone-800">${escapeHtml(cell)}</th>` : `<td class="px-3 py-4 text-stone-600">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function emptyState(message = 'No hay datos para los filtros seleccionados.') {
  return `<p class="rounded bg-stone-50 px-4 py-5 text-sm text-stone-500">${escapeHtml(message)}</p>`;
}