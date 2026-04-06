import { useMemo, useState } from 'react';
import { useApp } from '../store';
import { Search, Plus, Trash2, Edit3, X, Download } from 'lucide-react';
import TransactionForm from './TransactionForm';

export default function Transactions() {
  const { state, dispatch } = useApp();
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const isAdmin = state.role === 'admin';

  const categories = [...new Set(state.transactions.map(t => t.category))].sort();

  const filtered = useMemo(() => {
    let txns = [...state.transactions];
    const { search, category, type } = state.filter;
    if (search) txns = txns.filter(t => t.description.toLowerCase().includes(search.toLowerCase()));
    if (category) txns = txns.filter(t => t.category === category);
    if (type) txns = txns.filter(t => t.type === type);
    txns.sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'amount') return (a.amount - b.amount) * mul;
      return a[sortKey].localeCompare(b[sortKey]) * mul;
    });
    return txns;
  }, [state.transactions, state.filter, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const exportCSV = () => {
    const header = 'Date,Description,Category,Type,Amount\n';
    const rows = filtered.map(t => `${t.date},${t.description},${t.category},${t.type},${t.amount}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'transactions.csv';
    a.click();
  };

  return (
    <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Filters */}
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 200px' }}>
          <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input placeholder="Search transactions..."
            value={state.filter.search}
            onChange={e => dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })}
            style={{ width: '100%', paddingLeft: 32 }} />
        </div>
        <select value={state.filter.category} onChange={e => dispatch({ type: 'SET_FILTER', payload: { category: e.target.value } })}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={state.filter.type} onChange={e => dispatch({ type: 'SET_FILTER', payload: { type: e.target.value } })}>
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button className="btn-ghost" onClick={exportCSV} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Download size={14} /> Export
        </button>
        {isAdmin && (
          <button className="btn-primary" onClick={() => { setAdding(true); setEditing(null); }}
            style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Plus size={14} /> Add
          </button>
        )}
      </div>

      {/* Form */}
      {(adding || editing) && isAdmin && (
        <TransactionForm
          initial={editing}
          onSave={(txn) => {
            dispatch({ type: editing ? 'EDIT_TXN' : 'ADD_TXN', payload: txn });
            setAdding(false); setEditing(null);
          }}
          onCancel={() => { setAdding(false); setEditing(null); }}
        />
      )}

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'auto' }}>
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--muted)', textAlign: 'center', padding: 40 }}>No transactions found</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['date', 'description', 'category', 'type', 'amount'].map(col => (
                  <th key={col} onClick={() => toggleSort(col)}
                    style={{ padding: '12px 16px', textAlign: 'left', cursor: 'pointer', color: 'var(--muted)', fontWeight: 500, textTransform: 'capitalize', userSelect: 'none', whiteSpace: 'nowrap' }}>
                    {col} {sortKey === col ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                  </th>
                ))}
                {isAdmin && <th style={{ padding: '12px 16px', width: 80 }}></th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px 16px', whiteSpace: 'nowrap' }}>{t.date}</td>
                  <td style={{ padding: '10px 16px' }}>{t.description}</td>
                  <td style={{ padding: '10px 16px' }}>
                    <span className="badge" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>{t.category}</span>
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    <span className="badge" style={{
                      background: t.type === 'income' ? 'var(--green-light)' : 'var(--red-light)',
                      color: t.type === 'income' ? 'var(--green)' : 'var(--red)',
                    }}>{t.type}</span>
                  </td>
                  <td style={{ padding: '10px 16px', fontWeight: 600, color: t.type === 'income' ? 'var(--green)' : 'var(--red)' }}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </td>
                  {isAdmin && (
                    <td style={{ padding: '10px 16px', display: 'flex', gap: 4 }}>
                      <button className="btn-ghost" style={{ padding: 6 }} onClick={() => { setEditing(t); setAdding(false); }}>
                        <Edit3 size={14} />
                      </button>
                      <button className="btn-ghost" style={{ padding: 6, color: 'var(--red)' }}
                        onClick={() => dispatch({ type: 'DELETE_TXN', payload: t.id })}>
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '0.75rem', textAlign: 'right' }}>
        Showing {filtered.length} of {state.transactions.length} transactions
      </p>
    </div>
  );
}
