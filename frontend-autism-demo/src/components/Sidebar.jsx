import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/screening', label: 'Screening', icon: '🧠' },
  { path: '/risk-report', label: 'Risk Report', icon: '📋' },
  { path: '/interaction', label: 'Interaction', icon: '💬' },
  { path: '/therapy', label: 'Therapy', icon: '💊' },
  { path: '/progress', label: 'Progress', icon: '📈' },
];

export default function Sidebar({ role, onLogout, isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900
        text-white flex flex-col shadow-2xl transition-transform duration-300
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-blue-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl backdrop-blur-sm">
              🧩
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">AutiCare</h1>
              <p className="text-xs text-blue-300">AI Screening Platform</p>
            </div>
          </div>
        </div>

        {/* Role Badge */}
        <div className="px-6 py-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 text-center">
            <span className="text-xs text-blue-200">Logged in as</span>
            <p className="text-sm font-semibold capitalize">{role === 'parent' ? '👨‍👩‍👦 Parent' : '👩‍⚕️ Doctor'}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                  : 'text-blue-200 hover:bg-white/10 hover:text-white'
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-blue-700/50">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-200 hover:text-white rounded-xl transition-all duration-200 text-sm font-medium"
          >
            🚪 Logout
          </button>
        </div>
      </aside>
    </>
  );
}
