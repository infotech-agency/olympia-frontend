import { business } from './business';

export function localDate() {
  const date = new Date();
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}

export function normalizeMobile(value: string) {
  const mobile = value.replace(/[\s()\-]/g, '').replace(/^(?:\+91|91)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(mobile) ? '+91 ' + mobile : '';
}

export function quoteLink(values: Record<string, string>) {
  const message = [
    'Hi Olympia Relocare, I’d like a quote for my move.', '',
    'Name: ' + values.name, 'Mobile: ' + values.mobile,
    'Move type: ' + values.moveType,
    'Moving from: ' + values.pickup, 'Moving to: ' + values.drop,
    'Preferred date: ' + (values.date || 'Flexible'),
  ].join('\n');
  return business.whatsapp + '?text=' + encodeURIComponent(message);
}
