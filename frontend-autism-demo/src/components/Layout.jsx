import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav';
import AIAssistant from './AIAssistant';

const pageTitles = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview & monitoring' },
  '/screening': { title: 'AI Screening', subtitle: 'Behavioral assessment' },
  '/risk-report': { title: 'Risk Report', subtitle: 'AI analysis results' },
  '/interaction': { title: 'Interaction', subtitle: 'Doctor-Parent chat' },
  '/therapy': { title: 'Therapy', subtitle: 'Treatment tracking' },
  '/progress': { title: 'Progress', subtitle: 'Shared dashboard' },
};

export default function Layout({ role, onLogout }) {
  const location = useLocation();
  const currentPage = pageTitles[location.pathname] || pageTitles['/dashboard'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
      {/* Top Header - compact mobile header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-slate-200/60 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-base shadow-md">
              🧩
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-800 leading-tight">{currentPage.title}</h1>
              <p className="text-[10px] text-slate-400 leading-tight">{currentPage.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-blue-50 rounded-lg px-2.5 py-1">
              <span className="text-[10px] font-semibold text-blue-600 capitalize">
                {role === 'parent' ? '👨‍👩‍👦 Parent' : '👩‍⚕️ Doctor'}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-sm active:bg-red-100 transition-colors"
              title="Logout"
            >
              🚪
            </button>
          </div>
        </div>
      </header>

      {/* Page Content - padding bottom for bottom nav */}
      <main className="px-4 py-4 pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* AI Assistant */}
      <AIAssistant role={role} />
    </div>
  );
}
