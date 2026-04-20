export function formatCurrency(amount, currency = 'INR') {
  const locales = { INR: 'en-IN', USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB', JPY: 'ja-JP' };
  const locale = locales[currency] || 'en-IN';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export const EXPENSE_CATEGORIES = [
  'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment',
  'Health', 'Utilities', 'Subscriptions', 'Other'
];

export const ALL_CATEGORIES = ['Income', ...EXPENSE_CATEGORIES];

export const CATEGORY_COLORS = {
  Food: '#f97316',
  Travel: '#3b82f6',
  Rent: '#8b5cf6',
  Shopping: '#ec4899',
  Entertainment: '#f59e0b',
  Health: '#10b981',
  Utilities: '#6366f1',
  Subscriptions: '#14b8a6',
  Income: '#22c55e',
  Other: '#94a3b8',
};
