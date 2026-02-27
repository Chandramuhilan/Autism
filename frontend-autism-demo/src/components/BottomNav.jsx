import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', label: 'Home', icon: '📊' },
  { path: '/screening', label: 'Screen', icon: '🧠' },
  { path: '/risk-report', label: 'Risk', icon: '📋' },
  { path: '/interaction', label: 'Chat', icon: '💬' },
  { path: '/therapy', label: 'Therapy', icon: '💊' },
  { path: '/progress', label: 'Progress', icon: '📈' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] safe-bottom">
      <div className="flex items-center justify-around px-1 py-1">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex flex-col items-center justify-center py-2 px-2 rounded-xl min-w-[52px] transition-all duration-200
              ${isActive
                ? 'text-blue-600 bg-blue-50'
                : 'text-slate-400 active:bg-slate-50'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <span className={`text-xl leading-none mb-0.5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] font-semibold leading-tight ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="w-4 h-0.5 bg-blue-500 rounded-full mt-0.5" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
