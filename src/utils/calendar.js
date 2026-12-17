const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const firstDay = (month) => {
  const [year, mon] = month.split("-").map(Number);
  return new Date(year, mon - 1, 1);
};

export const shiftMonth = (month, step) => {
  const d = firstDay(month);
  d.setMonth(d.getMonth() + step);
  return toKey(d).slice(0, 7);
};

// महिन्याचे दिवस + सुरुवातीला मागील महिन्याचे दिवस (muted)
export const buildMonth = (month) => {
  const first = firstDay(month);
  const total = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return Array.from({ length: first.getDay() + total }, (_, i) => {
    const d = new Date(first.getFullYear(), first.getMonth(), i + 1 - first.getDay());
    return { date: toKey(d), day: d.getDate(), muted: toKey(d).slice(0, 7) !== month };
  });
};
