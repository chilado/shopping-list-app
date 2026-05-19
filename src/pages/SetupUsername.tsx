import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export function SetupUsername() {
  const [username, setUsernameInput] = useState('');
  const [error, setError] = useState('');
  const setUsername = useAuthStore(state => state.setUsername);
  const user = useAuthStore(state => state.user);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.length < 3) {
      setError('O username deve ter pelo menos 3 caracteres.');
      return;
    }
    if (!/^[a-z0-9_]+$/.test(username)) {
      setError('Apenas letras minúsculas, números e _ são permitidos.');
      return;
    }
    setUsername(username);
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-color)', padding: '1rem' }}>
      <div className="card glass animate-slide-in" style={{ padding: '3rem 2rem', maxWidth: '400px', width: '100%' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 700, textAlign: 'center' }}>Crie seu Username</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>Como outras pessoas vão te encontrar</p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>@username</label>
            <input 
              type="text" 
              className="input" 
              placeholder="ex: joao_silva99"
              value={username}
              onChange={e => { setUsernameInput(e.target.value.toLowerCase()); setError(''); }}
            />
            {error && <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.5rem' }}>{error}</p>}
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Continuar</button>
        </form>
      </div>
    </div>
  );
}
