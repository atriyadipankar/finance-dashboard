import { useMemo } from 'react';
import { useApp } from '../store';
import { COLORS } from '../data';
import { TrendingUp, TrendingDown, AlertTriangle, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Insights() {
  const { state } = useApp();
  const { transactions } = state;

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const incomes = transactions.filter(t => t.type === 'income');

    // Category breakdown
    const catMap = {};
    expenses.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const topCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

    // Monthly comparison
    const monthMap = {};
    transactions.forEach(t => {
      const m = t.date.slice(0, 7);
      if (!monthMap[m]) monthMap[m] = { month: m, income: 0, expenses: 0 };
      if (t.type === 'income') monthMap[m].income += t.amount;
      else monthMap[m].expenses += t.amount;
    });
    const months = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
    const current = months[months.length - 1];
    const prev = months[months.length - 2];

    // Avg transaction
    const avgExpense = expenses.length ? Math.round(expenses.reduce((s, t) => s + t.amount, 0) / expenses.length) : 0;

    // Savings rate
    const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
    const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
    const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

    // Category data for chart
    const catData = Object.entries(catMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return { topCategory, months, current, prev, avgExpense, savingsRate, catData, totalIncome, totalExpenses };
  }, [transactions]);

  const { topCategory, months, current, prev, avgExpense, savingsRate, catData } = insights;

  const expenseChange = current && prev
    ? Math.round(((current.expenses - prev.expenses) / (prev.expenses || 1)) * 100)
    : 0;

  const tooltipStyle = {
    contentStyle: { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13 },
  };

  const cards = [
    {
      icon: TrendingDown, color: 'var(--red)', bg: 'var(--red-light)',
      title: 'Top Spending Category',
      value: topCategory ? topCategory[0] : 'N/A',
      sub: topCategory ? `$${topCategory[1].toLocaleString()} total` : '',
    },
    {
      icon: BarChart3, color: 'var(--accent)', bg: 'var(--accent-light)',
      title: 'Avg Transaction',
      value: `$${avgExpense.toLocaleString()}`,
      sub: 'Per expense',
    },
    {
      icon: TrendingUp, color: 'var(--green)', bg: 'var(--green-light)',
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      sub: savingsRate >= 20 ? 'Healthy savings!' : 'Consider saving more',
    },
    {
      icon: expenseChange > 0 ? AlertTriangle : TrendingDown,
      color: expenseChange > 0 ? 'var(--yellow)' : 'var(--green)',
      bg: expenseChange > 0 ? 'var(--yellow-light)' : 'var(--green-light)',
      title: 'Monthly Change',
      value: `${expenseChange > 0 ? '+' : ''}${expenseChange}%`,
      sub: 'Expenses vs last month',
    },
  ];

  return (
    <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c => (
          <div key={c.title} className="card" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ background: c.bg, borderRadius: 10, padding: 10, flexShrink: 0 }}>
              <c.icon size={20} style={{ color: c.color }} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{c.title}</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: 2 }}>{c.value}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 2 }}>{c.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <p style={{ fontWeight: 600, marginBottom: 12 }}>Monthly Income vs Expenses</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={months.map(m => ({
              ...m,
              month: new Date(m.month + '-01').toLocaleDateString('en', { month: 'short', year: '2-digit' }),
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--muted)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--muted)' }} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="income" fill="var(--green)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="var(--red)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <p style={{ fontWeight: 600, marginBottom: 12 }}>Category Breakdown</p>
          {catData.length === 0 ? (
            <p style={{ color: 'var(--muted)', textAlign: 'center', padding: 40 }}>No data</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {catData.map((c, i) => {
                const max = catData[0].value;
                return (
                  <div key={c.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: 4 }}>
                      <span>{c.name}</span>
                      <span style={{ fontWeight: 600 }}>${c.value.toLocaleString()}</span>
                    </div>
                    <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden' }}>
                      <div style={{
                        width: `${(c.value / max) * 100}%`,
                        height: '100%',
                        borderRadius: 4,
                        background: COLORS[i % COLORS.length],
                        transition: 'width 0.5s ease',
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
