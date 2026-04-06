import { AppProvider, useApp } from './store';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import Transactions from './components/Transactions';
import Insights from './components/Insights';

function Dashboard() {
  const { state } = useApp();

  return (
    <div style={{ minHeight: '100vh' }}>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {state.tab === 'dashboard' && (
          <>
            <SummaryCards />
            <Charts />
          </>
        )}
        {state.tab === 'transactions' && <Transactions />}
        {state.tab === 'insights' && <Insights />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}
