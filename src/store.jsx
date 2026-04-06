import { createContext, useContext, useReducer, useEffect } from 'react';
import { generateTransactions } from './data';

const AppContext = createContext();

const saved = localStorage.getItem('finance-dashboard');
const persisted = saved ? JSON.parse(saved) : null;

const initialState = {
  transactions: persisted?.transactions || generateTransactions(50),
  role: persisted?.role || 'admin',
  dark: persisted?.dark ?? window.matchMedia('(prefers-color-scheme: dark)').matches,
  filter: { search: '', category: '', type: '' },
  tab: 'dashboard',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE': return { ...state, role: action.payload };
    case 'SET_DARK': return { ...state, dark: action.payload };
    case 'SET_FILTER': return { ...state, filter: { ...state.filter, ...action.payload } };
    case 'SET_TAB': return { ...state, tab: action.payload };
    case 'ADD_TXN': return { ...state, transactions: [{ ...action.payload, id: Date.now() }, ...state.transactions] };
    case 'DELETE_TXN': return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'EDIT_TXN': return {
      ...state,
      transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t),
    };
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('finance-dashboard', JSON.stringify({
      transactions: state.transactions,
      role: state.role,
      dark: state.dark,
    }));
  }, [state.transactions, state.role, state.dark]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.dark);
  }, [state.dark]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
