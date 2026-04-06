import { useApp } from '../store';
import { Sun, Moon, LayoutDashboard, Receipt, Lightbulb } from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Receipt },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Header() {
  const { state, dispatch } = useApp();

  return (
    <header style={{ background: 'var(--card)', borderBottom: '1px solid var(--border)' }}
      className="sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <div style={{ background: 'var(--accent)', width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>F</span>
          </div>
          <span className="text-lg font-semibold">FinTrack</span>
        </div>

        <nav className="flex gap-1">
          {tabs.map(t => (
            <button key={t.id}
              onClick={() => dispatch({ type: 'SET_TAB', payload: t.id })}
              className={state.tab === t.id ? 'btn-primary' : 'btn-ghost'}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <t.icon size={16} />
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <select value={state.role}
            onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
            style={{ textTransform: 'capitalize' }}>
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>

          <button className="btn-ghost" style={{ padding: '0.5rem' }}
            onClick={() => dispatch({ type: 'SET_DARK', payload: !state.dark })}>
            {state.dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
