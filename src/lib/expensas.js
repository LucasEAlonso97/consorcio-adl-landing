const ars = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0
});

export const formatARS = (value) => ars.format(value);

// Versión sin espacio, para que entre en una ventana
export const formatShort = (value) => ars.format(value).replace(/\s/g, '');

export const formatCoef = (coef) =>
  `${coef.toLocaleString('es-AR', { minimumFractionDigits: 1 })}%`;

export const sumAmounts = (expenses) => expenses.reduce((acc, e) => acc + e.amount, 0);

// Reparte en pesos enteros y asigna los pesos sobrantes a los mayores restos,
// de modo que la suma de las unidades siempre coincide con el total.
export function prorate(total, units) {
  const rows = units.map((u) => {
    const exact = (total * u.coef) / 100;
    return { id: u.id, amount: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  let left = Math.round(total) - rows.reduce((acc, r) => acc + r.amount, 0);
  for (const row of [...rows].sort((a, b) => b.rest - a.rest)) {
    if (left <= 0) break;
    row.amount += 1;
    left -= 1;
  }
  return Object.fromEntries(rows.map((r) => [r.id, r.amount]));
}

export function dueInfo(daysLeft) {
  const date = new Date();
  date.setDate(date.getDate() + daysLeft);
  return {
    label: date.toLocaleDateString('es-AR', { day: 'numeric', month: 'long' }),
    status: daysLeft <= 15 ? 'urgent' : daysLeft <= 45 ? 'warning' : 'ok'
  };
}
