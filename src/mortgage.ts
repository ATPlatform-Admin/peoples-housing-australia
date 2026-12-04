export const proposedTerms = [10, 15, 20] as const;
export const proposedRate = 1;
export const monthlyFee = 200;

export function monthlyRepayment(principal: number, annualRate: number, years: number) {
  const payments = years * 12;
  const rate = annualRate / 1200;
  if (rate === 0) return principal / payments;
  return principal * rate / -Math.expm1(-payments * Math.log1p(rate));
}

const aud = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  maximumFractionDigits: 0,
});

export function money(value: number) {
  return aud.format(Math.abs(value));
}
