const firstDay = Date.UTC(2026, 7, 1);
const millisecondsPerDay = 86400000;

export const products = [
  { id: 'a', name: 'Producto A', price: 50, subscriptionPrice: 10 },
  { id: 'b', name: 'Producto B', price: 120, subscriptionPrice: 14 },
  { id: 'c', name: 'Producto C', price: 80, subscriptionPrice: 12 },
];

export const platforms = [
  { id: 'instagram', name: 'Instagram', color: 'bg-pink-500' },
  { id: 'tiktok', name: 'TikTok', color: 'bg-stone-800' },
  { id: 'youtube', name: 'YouTube', color: 'bg-red-500' },
];

export const commissionRate = 0.15;

export const campaigns = products.flatMap((product) => platforms.map((platform) => ({
  id: `${product.id}-${platform.id}`,
  name: `${product.name} · ${platform.name}`,
  product: product.id,
  platform: platform.id,
  start: '2026-08-01',
  end: '2026-11-30',
})));

export const dailyRecords = Array.from({ length: 122 }, (_, day) => {
  const date = new Date(firstDay + day * millisecondsPerDay).toISOString().slice(0, 10);

  return products.flatMap((product, productIndex) => platforms.map((platform, platformIndex) => {
    const variation = (day + productIndex * 3 + platformIndex * 2) % 7;
    const impressions = 850 + productIndex * 140 + platformIndex * 110 + variation * 35 + day * 2;
    const clicks = Math.floor(impressions * (0.055 + platformIndex * 0.005));
    const leads = Math.floor(clicks * (0.48 + productIndex * 0.02));
    const qualified = Math.floor(leads * 0.7);
    const sales = Math.min(qualified, 2 + (day + productIndex + platformIndex) % 5);
    const attendees = Math.floor(leads * 0.65);
    const approved = Math.floor(attendees * 0.7);
    const subscribersStart = 60 + productIndex * 12 + platformIndex * 6 + day * 2;
    const subscribersEnd = subscribersStart + 2;
    const likes = 55 + variation * 4 + platformIndex * 8;

    return {
      date, product: product.id, platform: platform.id, campaign: `${product.id}-${platform.id}`,
      unitPrice: product.price,
      audienceStart: (day * 9 + productIndex * 3 + platformIndex) * 10000,
      impressions, reach: Math.floor(impressions * 0.72), activeUsers: Math.floor(impressions * 0.24),
      clicks, leads, qualified, sales, attendees, approved,
      registrations: leads, started: leads, completed: sales,
      cost: 12 + productIndex * 4 + platformIndex * 2 + variation,
      likes, comments: 8 + variation, shares: 6 + platformIndex + variation,
      saves: 12 + productIndex * 2 + variation,
      posts: day % 7 === productIndex ? 1 : 0,
      stories: day % 3 === platformIndex ? 1 : 0,
      reels: day % 6 === productIndex + platformIndex ? 1 : 0,
      videos: day % 9 === productIndex + platformIndex ? 1 : 0,
      subscribersStart, cancellations: 1, subscribersEnd,
      subscriptionPrice: product.subscriptionPrice,
      promoters: 5 + variation, passives: 3, detractors: 1 + platformIndex,
      satisfied: 8 + variation, responses: 12 + variation,
      retentionDaysTotal: subscribersEnd * (42 + productIndex * 3),
      durationDaysTotal: sales * (2 + platformIndex),
    };
  }));
}).flat();

export const dataRange = { start: '2026-08-01', end: '2026-11-30' };