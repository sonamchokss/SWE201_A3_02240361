/** Display formatting utilities */

export const formatCurrency = (amount, currency = 'USD') => {
  const n = parseFloat(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, minimumFractionDigits: 2,
  }).format(n);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const getTodayString = () => new Date().toISOString().split('T')[0];

export const truncate = (text, max = 50) => {
  if (!text || text.length <= max) return text || '';
  return text.substring(0, max) + '…';
};
