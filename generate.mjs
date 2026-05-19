import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const files = {
  'src/index.css': `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

:root {
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --bg-color: #f8fafc;
  --surface: #ffffff;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border: #e2e8f0;
  --danger: #ef4444;
  --success: #22c55e;
  --warning: #f59e0b;
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-full: 9999px;
  
  --list-color-1: #ef4444; /* red */
  --list-color-2: #f97316; /* orange */
  --list-color-3: #10b981; /* green */
  --list-color-4: #3b82f6; /* blue */
  --list-color-5: #8b5cf6; /* purple */
  --list-color-6: #ec4899; /* pink */
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Outfit', sans-serif;
  background-color: var(--bg-color);
  color: var(--text-main);
  -webkit-font-smoothing: antialiased;
}

#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Glassmorphism utilities */
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

/* Animations */
@keyframes slideIn {
  from { transform: translateY(10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.animate-slide-in {
  animation: slideIn 0.3s ease-out forwards;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  outline: none;
}
.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  color: white;
  box-shadow: var(--shadow-md);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
.btn-ghost {
  background: transparent;
  color: var(--text-main);
}
.btn-ghost:hover {
  background: var(--border);
}

/* Inputs */
.input {
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
  outline: none;
}

/* Cards */
.card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

/* Layout */
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 1.5rem;
  width: 100%;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: var(--surface);
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: var(--shadow-sm);
}

.fab {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background: var(--primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  transition: transform 0.2s;
  z-index: 100;
}
.fab:hover {
  transform: scale(1.05);
}
`,

  'src/main.tsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`,

  'src/App.tsx': `import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ListDetail } from './pages/ListDetail';
import { useAuthStore } from './store/useAuthStore';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" />;
  if (!user.username) return <Navigate to="/setup-username" />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/list/:id" element={<PrivateRoute><ListDetail /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
`,

  'src/pages/Login.tsx': `import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { v4 as uuidv4 } from 'uuid';

export function Login() {
  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleLogin = () => {
    // Mock login
    login({
      id: uuidv4(),
      name: 'João Silva',
      email: 'joao@example.com',
      username: 'joaosilva',
      avatarUrl: 'https://ui-avatars.com/api/?name=João+Silva&background=6366f1&color=fff'
    });
    navigate('/');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-color)', padding: '1rem' }}>
      <div className="card glass animate-slide-in" style={{ padding: '3rem 2rem', maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'white' }}>
          <ShoppingCart size={40} />
        </div>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 700 }}>CollabList</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Suas compras organizadas, colaborativas e em tempo real.</p>
        
        <button onClick={handleLogin} className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
          <svg style={{ width: '20px', height: '20px', marginRight: '0.5rem' }} viewBox="0 0 24 24">
            <path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
          </svg>
          Entrar com Google
        </button>
      </div>
    </div>
  );
}
`,

  'src/pages/Home.tsx': `import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useListStore } from '../store/useListStore';
import { Plus, Search, Bell, LogOut, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Home() {
  const { user, logout } = useAuthStore();
  const { lists } = useListStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'all' | 'archived'>('all');
  const [search, setSearch] = useState('');

  const filteredLists = lists.filter(l => {
    const matchesTab = tab === 'all' ? !l.archived : l.archived;
    const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="container" style={{ paddingBottom: '6rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Olá, {user?.name.split(' ')[0]} 👋</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => alert('Editar username')}>@{user?.username}</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-ghost" style={{ padding: '0.5rem', borderRadius: '50%' }}>
            <Bell size={24} />
          </button>
          <button className="btn btn-ghost" style={{ padding: '0.5rem', borderRadius: '50%' }} onClick={logout}>
            <LogOut size={24} />
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button className="btn btn-ghost" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)' }}>📊 Relatórios</button>
        <button className="btn btn-ghost" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)' }}>🎯 Metas</button>
      </div>

      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder="Buscar listas..." 
          className="input" 
          style={{ paddingLeft: '3rem' }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
        <button 
          onClick={() => setTab('all')}
          style={{ padding: '0.5rem 1rem', borderBottom: tab === 'all' ? '2px solid var(--primary)' : '2px solid transparent', color: tab === 'all' ? 'var(--primary)' : 'var(--text-muted)', background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer', fontWeight: 600 }}
        >Todas</button>
        <button 
          onClick={() => setTab('archived')}
          style={{ padding: '0.5rem 1rem', borderBottom: tab === 'archived' ? '2px solid var(--primary)' : '2px solid transparent', color: tab === 'archived' ? 'var(--primary)' : 'var(--text-muted)', background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer', fontWeight: 600 }}
        >Arquivadas</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {filteredLists.map(list => {
          const completedCount = list.items?.filter(i => i.completed)?.length || 0;
          const totalCount = list.items?.length || 0;
          const progress = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;
          
          return (
            <div key={list.id} className="card animate-slide-in" style={{ cursor: 'pointer' }} onClick={() => navigate(\`/list/\${list.id}\`)}>
              <div style={{ height: '8px', background: \`var(--list-color-\${list.color || 1})\` }}></div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{list.name}</h3>
                  <button className="btn btn-ghost" style={{ padding: '0.25rem', marginTop: '-0.25rem' }} onClick={(e) => { e.stopPropagation(); alert('Opções'); }}>
                    <MoreVertical size={20} />
                  </button>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', minHeight: '1.5rem' }}>{list.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  <span>{completedCount}/{totalCount} itens</span>
                  {progress === 100 && totalCount > 0 && <span style={{ color: 'var(--success)', fontWeight: 600 }}>Completa!</span>}
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: \`\${progress}%\`, height: '100%', background: \`var(--list-color-\${list.color || 1})\`, transition: 'width 0.3s ease' }}></div>
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  {list.ownerId !== user?.id && <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'var(--border)', borderRadius: '4px', fontWeight: 600 }}>Compartilhada</span>}
                  <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: '4px', fontWeight: 600 }}>👥 {list.collaborators?.length || 0}</span>
                </div>
              </div>
            </div>
          )
        })}
        {filteredLists.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Nenhuma lista encontrada.
          </div>
        )}
      </div>

      <button className="fab" onClick={() => alert('Nova Lista')}>
        <Plus size={28} />
      </button>
    </div>
  );
}
`,

  'src/pages/ListDetail.tsx': `import { useParams, useNavigate } from 'react-router-dom';
import { useListStore } from '../store/useListStore';
import { useAuthStore } from '../store/useAuthStore';
import { ArrowLeft, Share2, Plus, CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';

export function ListDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lists, toggleItem } = useListStore();
  const { user } = useAuthStore();
  const [newItemName, setNewItemName] = useState('');

  const list = lists.find(l => l.id === id);

  if (!list) return <div className="container">Lista não encontrada</div>;

  const completedCount = list.items?.filter(i => i.completed)?.length || 0;
  const totalCount = list.items?.length || 0;
  const progress = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  const pendingItems = list.items?.filter(i => !i.completed) || [];
  const completedItems = list.items?.filter(i => i.completed) || [];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
      <div style={{ background: \`var(--list-color-\${list.color || 1})\`, color: 'white', padding: '1.5rem 1.5rem 3rem', borderRadius: '0 0 24px 24px' }}>
        <div className="container" style={{ padding: 0 }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <button className="btn btn-ghost" style={{ color: 'white', padding: '0.5rem', margin: '-0.5rem' }} onClick={() => navigate('/')}>
              <ArrowLeft size={24} />
            </button>
            <button className="btn btn-ghost" style={{ color: 'white', padding: '0.5rem', margin: '-0.5rem' }}>
              <Share2 size={24} />
            </button>
          </header>

          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{list.name}</h1>
          {list.description && <p style={{ opacity: 0.9, marginBottom: '1.5rem' }}>{list.description}</p>}

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>
            <span>{completedCount} de {totalCount} itens</span>
            {progress === 100 && totalCount > 0 && <span>Completa! 🎉</span>}
          </div>
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.3)', borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ width: \`\${progress}%\`, height: '100%', background: 'white', transition: 'width 0.5s ease' }}></div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '-2rem' }}>
        <div className="card" style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          <input 
            type="text" 
            placeholder="Adicionar item..." 
            className="input" 
            style={{ border: 'none', boxShadow: 'none', flex: 1 }}
            value={newItemName}
            onChange={e => setNewItemName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && newItemName.trim()) {
                useListStore.getState().addItem(list.id, {
                  name: newItemName.trim(),
                  quantity: 1,
                  unit: 'Unidade',
                  category: 'Outros'
                });
                setNewItemName('');
              }
            }}
          />
          <button 
            className="btn btn-primary" 
            style={{ width: '2.5rem', height: '2.5rem', padding: 0 }}
            onClick={() => {
              if (newItemName.trim()) {
                useListStore.getState().addItem(list.id, {
                  name: newItemName.trim(),
                  quantity: 1,
                  unit: 'Unidade',
                  category: 'Outros'
                });
                setNewItemName('');
              }
            }}
          >
            <Plus size={20} />
          </button>
        </div>

        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>A comprar ({pendingItems.length})</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
          {pendingItems.map(item => (
            <div key={item.id} className="card animate-slide-in" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div onClick={() => toggleItem(list.id, item.id)} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>
                <Circle size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500 }}>{item.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.quantity} {item.unit} • {item.category}</div>
              </div>
            </div>
          ))}
        </div>

        {completedItems.length > 0 && (
          <>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>Comprados ({completedItems.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', opacity: 0.7 }}>
              {completedItems.map(item => (
                <div key={item.id} className="card animate-slide-in" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-color)' }}>
                  <div onClick={() => toggleItem(list.id, item.id)} style={{ cursor: 'pointer', color: 'var(--success)' }}>
                    <CheckCircle2 size={24} />
                  </div>
                  <div style={{ flex: 1, textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                    <div style={{ fontWeight: 500 }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem' }}>{item.quantity} {item.unit}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
`,

  'src/store/useAuthStore.ts': `import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  avatarUrl?: string;
}

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  setUsername: (username: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      setUsername: (username) => set((state) => ({ user: state.user ? { ...state.user, username } : null })),
    }),
    { name: 'auth-storage' }
  )
);
`,

  'src/store/useListStore.ts': `import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export interface ListItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  price?: number;
  notes?: string;
  completed: boolean;
  completedBy?: string;
  completedAt?: string;
}

export interface List {
  id: string;
  name: string;
  description?: string;
  color: number;
  ownerId: string;
  archived: boolean;
  collaborators: string[];
  items: ListItem[];
  createdAt: string;
}

interface ListState {
  lists: List[];
  addList: (list: Omit<List, 'id' | 'items' | 'archived' | 'createdAt'>) => void;
  addItem: (listId: string, item: Omit<ListItem, 'id' | 'completed'>) => void;
  toggleItem: (listId: string, itemId: string) => void;
  archiveList: (listId: string) => void;
}

export const useListStore = create<ListState>()(
  persist(
    (set) => ({
      lists: [
        {
          id: '1',
          name: 'Churrasco de Domingo',
          description: 'Comida para 10 pessoas',
          color: 1,
          ownerId: '1',
          archived: false,
          collaborators: [],
          createdAt: new Date().toISOString(),
          items: [
            { id: '101', name: 'Picanha', quantity: 2, unit: 'Quilograma', category: 'Carnes', completed: false },
            { id: '102', name: 'Cerveja', quantity: 30, unit: 'Unidade', category: 'Bebidas', completed: true, completedAt: new Date().toISOString() },
          ]
        },
        {
          id: '2',
          name: 'Compras do Mês',
          description: 'Supermercado',
          color: 4,
          ownerId: '1',
          archived: false,
          collaborators: ['maria'],
          createdAt: new Date().toISOString(),
          items: []
        }
      ],
      addList: (list) => set((state) => ({
        lists: [...state.lists, { ...list, id: uuidv4(), items: [], archived: false, createdAt: new Date().toISOString() }]
      })),
      addItem: (listId, item) => set((state) => ({
        lists: state.lists.map(l => l.id === listId ? {
          ...l,
          items: [...l.items, { ...item, id: uuidv4(), completed: false }]
        } : l)
      })),
      toggleItem: (listId, itemId) => set((state) => ({
        lists: state.lists.map(l => l.id === listId ? {
          ...l,
          items: l.items.map(i => i.id === itemId ? { ...i, completed: !i.completed, completedAt: !i.completed ? new Date().toISOString() : undefined } : i)
        } : l)
      })),
      archiveList: (listId) => set((state) => ({
        lists: state.lists.map(l => l.id === listId ? { ...l, archived: !l.archived } : l)
      }))
    }),
    { name: 'list-storage' }
  )
);
`
};

for (const [filepath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filepath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log('Files generated successfully.');
