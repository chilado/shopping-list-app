import { useNavigate } from 'react-router-dom';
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
      username: '',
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
