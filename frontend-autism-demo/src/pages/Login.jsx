import { useState } from 'react';

export default function Login({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null);

  const handleLogin = () => {
    if (selectedRole) onLogin(selectedRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-cyan-400/5 rounded-full blur-2xl" />
      </div>

      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left - Illustration */}
        <div className="hidden lg:flex flex-col items-center text-center text-white space-y-6">
          <div className="text-8xl mb-4 animate-bounce" style={{ animationDuration: '3s' }}>🧩</div>
          <h1 className="text-4xl font-bold tracking-tight">
            Auti<span className="text-cyan-300">Care</span>
          </h1>
          <p className="text-xl text-blue-200 font-light max-w-md">
            AI-Enabled Early Autism Screening, Diagnosis Support & Post-Diagnosis Care Management
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8 w-full max-w-sm">
            {[
              { icon: '🧠', label: 'AI Screening' },
              { icon: '📊', label: 'Risk Analysis' },
              { icon: '💊', label: 'Therapy Tracking' },
            ].map(item => (
              <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="text-xs text-blue-200">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Login Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 lg:p-10 max-w-md mx-auto w-full">
          <div className="text-center mb-8">
            <div className="lg:hidden text-5xl mb-3">🧩</div>
            <h2 className="text-2xl font-bold text-slate-800">Welcome to AutiCare</h2>
            <p className="text-slate-500 mt-2 text-sm">Select your role to continue</p>
          </div>

          <div className="space-y-4 mb-8">
            {/* Parent Role */}
            <button
              onClick={() => setSelectedRole('parent')}
              className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left flex items-center gap-4 group
                ${selectedRole === 'parent'
                  ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-100'
                  : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50/50'
                }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all
                ${selectedRole === 'parent' ? 'bg-blue-500 shadow-lg' : 'bg-slate-100 group-hover:bg-blue-100'}`}>
                👨‍👩‍👦
              </div>
              <div>
                <p className="font-semibold text-slate-800">Parent</p>
                <p className="text-xs text-slate-500">View screening, therapy & progress</p>
              </div>
              {selectedRole === 'parent' && (
                <div className="ml-auto w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            {/* Doctor Role */}
            <button
              onClick={() => setSelectedRole('doctor')}
              className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left flex items-center gap-4 group
                ${selectedRole === 'doctor'
                  ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-100'
                  : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50/50'
                }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all
                ${selectedRole === 'doctor' ? 'bg-blue-500 shadow-lg' : 'bg-slate-100 group-hover:bg-blue-100'}`}>
                👩‍⚕️
              </div>
              <div>
                <p className="font-semibold text-slate-800">Doctor</p>
                <p className="text-xs text-slate-500">Review AI insights & manage care plans</p>
              </div>
              {selectedRole === 'doctor' && (
                <div className="ml-auto w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          </div>

          <button
            onClick={handleLogin}
            disabled={!selectedRole}
            className={`w-full py-4 rounded-2xl font-semibold text-white text-lg transition-all duration-300
              ${selectedRole
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 active:scale-[0.98]'
                : 'bg-slate-300 cursor-not-allowed'
              }`}
          >
            🚀 Demo Login
          </button>

          <p className="text-center text-xs text-slate-400 mt-6">
            This is a demo application. No real data is collected.
          </p>
        </div>
      </div>
    </div>
  );
}
