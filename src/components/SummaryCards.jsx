import { useApp } from '../store';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function SummaryCards() {
  const { state } = useApp();
  const { transactions } = state;

  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;

  const cards = [
    { label: 'Total Balance', value: balance, icon: Wallet, color: 'var(--accent)', bg: 'var(--accent-light)' },
    { label: 'Income', value: income, icon: TrendingUp, color: 'var(--green)', bg: 'var(--green-light)' },
    { label: 'Expenses', value: expenses, icon: TrendingDown, color: 'var(--red)', bg: 'var(--red-light)' },
  ];

  const fmt = (v) => '$' + Math.abs(v).toLocaleString();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map(c => (
        <div key={c.label} className="card animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 4 }}>{c.label}</p>
            <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{c.value < 0 ? '-' : ''}{fmt(c.value)}</p>
            <p style={{ fontSize: '0.75rem', color: c.color, marginTop: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
              {c.label === 'Expenses' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
              {c.label === 'Expenses' ? 'This period' : 'This period'}
            </p>
          </div>
          <div style={{ background: c.bg, borderRadius: 10, padding: 10 }}>
            <c.icon size={22} style={{ color: c.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}
