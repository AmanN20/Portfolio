import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { useAuth } from '../context/AuthContext';
import { Lock } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { setCurrentUser } = useAuth(); // for mock fallback

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    if (email === 'admin@admin.com' && password === 'admin') {
      setCurrentUser({ email });
      navigate('/settings');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/settings');
    } catch (err) {
      setError('Failed to log in. Check credentials or try admin@admin.com / admin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-sage">
      <div className="w-full max-w-md border border-border p-10 bg-sage-dark rounded-2xl shadow-2xl">
        <div className="flex flex-col items-center mb-10 text-offwhite">
          <div className="bg-sage p-4 rounded-full mb-6 shadow-inner">
            <Lock size={32} className="text-accent" />
          </div>
          <h2 className="text-3xl font-serif text-center tracking-wide">Admin Portal</h2>
        </div>

        {error && <div className="mb-6 p-4 bg-red-900/40 border border-red-500/50 text-red-200 text-sm text-center rounded-lg">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-offwhite mb-2 text-sm font-medium">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-sage-darker border border-border/50 text-offwhite p-4 rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="admin@admin.com"
              required
            />
          </div>
          <div>
            <label className="block text-offwhite mb-2 text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-sage-darker border border-border/50 text-offwhite p-4 rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="admin"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent text-offwhite py-4 rounded-lg mt-8 font-medium transition-all focus:outline-none hover:bg-[#b06746] hover:-translate-y-1 disabled:opacity-50 shadow-lg shadow-accent/20"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
        
        <div className="mt-8 text-center text-muted text-sm border-t border-border/30 pt-6">
          <p>Demo Area: admin@admin.com / admin</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
