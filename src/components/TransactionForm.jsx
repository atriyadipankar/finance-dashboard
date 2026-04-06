import { useState } from 'react';
import { X } from 'lucide-react';

const categories = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Bills', 'Health', 'Salary', 'Freelance', 'Investment'];

export default function TransactionForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || {
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: 'Food',
    type: 'expense',
    amount: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount) return;
    onSave({ ...form, amount: Number(form.amount) });
  };

  return (
    <form onSubmit={submit} className="card animate-in" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}>
      <div style={{ flex: '1 1 120px' }}>
        <label style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Date</label>
        <input type="date" value={form.date} onChange={e => set('date', e.target.value)} style={{ width: '100%' }} />
      </div>
      <div style={{ flex: '2 1 200px' }}>
        <label style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Description</label>
        <input value={form.description} onChange={e => set('description', e.target.value)} placeholder="Description" style={{ width: '100%' }} required />
      </div>
      <div style={{ flex: '1 1 120px' }}>
        <label style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Category</label>
        <select value={form.category} onChange={e => set('category', e.target.value)} style={{ width: '100%' }}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={{ flex: '1 1 100px' }}>
        <label style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Type</label>
        <select value={form.type} onChange={e => set('type', e.target.value)} style={{ width: '100%' }}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <div style={{ flex: '1 1 100px' }}>
        <label style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Amount</label>
        <input type="number" min="0" value={form.amount} onChange={e => set('amount', e.target.value)} placeholder="0" style={{ width: '100%' }} required />
      </div>
      <button type="submit" className="btn-primary">{initial ? 'Update' : 'Add'}</button>
      <button type="button" className="btn-ghost" onClick={onCancel}><X size={16} /></button>
    </form>
  );
}
