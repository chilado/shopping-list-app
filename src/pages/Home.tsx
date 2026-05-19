import { useState } from 'react';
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
            <div key={list.id} className="card animate-slide-in" style={{ cursor: 'pointer' }} onClick={() => navigate(`/list/${list.id}`)}>
              <div style={{ height: '8px', background: `var(--list-color-${list.color || 1})` }}></div>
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
                  <div style={{ width: `${progress}%`, height: '100%', background: `var(--list-color-${list.color || 1})`, transition: 'width 0.3s ease' }}></div>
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
