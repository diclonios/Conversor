export function convertCurrency(amount, rate){
  const a = parseFloat(amount);
  if (isNaN(a) || typeof rate !== 'number') return '0.00';
  return (a * rate).toFixed(2);
}