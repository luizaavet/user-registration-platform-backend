export function isValidEmail(email: string): boolean {
  if (!email) return false;

  const basicRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  if (!basicRegex.test(email)) return false;

  const [, domain] = email.toLowerCase().split('@');

  if (domain.startsWith('gmail.')) {
    return domain === 'gmail.com';
  }

  return true;
}
