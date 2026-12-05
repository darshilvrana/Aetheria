export function evaluatePasswordStrength(password = '') {
  const checks = {
    length: password.length >= 8,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /\d/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };

  let score = 0;
  if (checks.length) score += 1;
  if (checks.lower && checks.upper) score += 1;
  if (checks.number) score += 1;
  if (checks.symbol || password.length >= 12) score += 1;

  if (!password) {
    return { score: 0, label: 'Empty', colorClass: 'bg-gray-800', textClass: 'text-gray-500', checks };
  }
  if (score <= 1) {
    return { score: 1, label: 'Fragile Seal', colorClass: 'bg-rose-500', textClass: 'text-rose-400', checks };
  }
  if (score === 2) {
    return { score: 2, label: 'Mortal Ward', colorClass: 'bg-amber-500', textClass: 'text-amber-400', checks };
  }
  if (score === 3) {
    return { score: 3, label: 'Sovereign Lock', colorClass: 'bg-gold-400', textClass: 'text-gold-300', checks };
  }
  return { score: 4, label: 'Runic Vault', colorClass: 'bg-emerald-400', textClass: 'text-emerald-400', checks };
}
