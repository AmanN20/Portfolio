import { Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const FloatingNav = () => {
  const { currentUser } = useAuth();

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 px-8 py-4 rounded-full shadow-xl flex gap-8 items-center z-50 will-change-transform"
      style={{ background: '#d0c4a8', color: '#3b3a34', border: '1px solid rgba(0,0,0,0.1)' }}>

      <NavLink to="/"
        className={({ isActive }) => `font-medium tracking-wide transition-colors text-sm uppercase ${isActive ? 'text-accent' : 'hover:text-accent'}`}>
        Home
      </NavLink>
      <NavLink to="/journey"
        className={({ isActive }) => `font-medium tracking-wide transition-colors text-sm uppercase ${isActive ? 'text-accent' : 'hover:text-accent'}`}>
        Journey
      </NavLink>
      <NavLink to="/work"
        className={({ isActive }) => `font-medium tracking-wide transition-colors text-sm uppercase ${isActive ? 'text-accent' : 'hover:text-accent'}`}>
        Work
      </NavLink>

      {/* Settings icon — only visible when the admin is logged in */}
      {currentUser && (
        <>
          <div className="w-px h-5 bg-border/50" />
          <NavLink
            to="/settings"
            className={({ isActive }) => `transition-colors ${isActive ? 'text-accent' : 'hover:text-accent'}`}
            aria-label="Admin Settings"
            title="Admin Dashboard"
          >
            <Settings size={18} strokeWidth={1.5} />
          </NavLink>
        </>
      )}
    </nav>
  );
};

export default FloatingNav;
