import { useParams, useNavigate } from 'react-router-dom';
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
      <div style={{ background: `var(--list-color-${list.color || 1})`, color: 'white', padding: '1.5rem 1.5rem 3rem', borderRadius: '0 0 24px 24px' }}>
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
            <div style={{ width: `${progress}%`, height: '100%', background: 'white', transition: 'width 0.5s ease' }}></div>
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
