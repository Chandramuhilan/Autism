import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sampleChild, therapyReminders, upcomingAppointments } from '../data/mockData';

export default function Dashboard({ role }) {
  const navigate = useNavigate();
  const [showAddChild, setShowAddChild] = useState(false);
  const [children, setChildren] = useState([sampleChild]);

  const riskColor = {
    Low: 'bg-green-100 text-green-700 border-green-200',
    Medium: 'bg-orange-100 text-orange-700 border-orange-200',
    High: 'bg-red-100 text-red-700 border-red-200',
  };

  const statusColor = {
    Completed: 'bg-blue-100 text-blue-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    'Not Started': 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-800">
            {role === 'parent' ? '👨‍👩‍👦 Child Dashboard' : '👩‍⚕️ Patient Overview'}
          </h1>
          <p className="text-xs text-slate-500">
            {role === 'parent' ? 'Monitor screening & therapy' : 'Review profiles & AI insights'}
          </p>
        </div>
        {role === 'parent' && (
          <button
            onClick={() => setShowAddChild(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-medium shadow-md active:scale-95 transition-all whitespace-nowrap"
          >
            + Add Child
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Screenings', value: '3', icon: '🧠', color: 'from-blue-500 to-blue-600' },
          { label: 'Therapies', value: '3', icon: '💊', color: 'from-emerald-500 to-emerald-600' },
          { label: 'Sessions', value: '4', icon: '📅', color: 'from-purple-500 to-purple-600' },
          { label: 'Improved', value: '45%', icon: '📈', color: 'from-orange-500 to-orange-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-3.5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-lg shadow-sm flex-shrink-0`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-medium uppercase">{stat.label}</p>
                <p className="text-xl font-bold text-slate-800">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Children Cards */}
      <div className="space-y-4">
        {children.map(child => (
          <div key={child.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center text-2xl shadow-md">
                  {child.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-800">{child.name}</h3>
                  <p className="text-xs text-slate-500">Age: {child.age} yrs • {child.gender}</p>
                  <div className="flex gap-1.5 mt-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColor[child.screeningStatus]}`}>
                      {child.screeningStatus}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${riskColor[child.riskLevel]}`}>
                      {child.riskLevel} Risk
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-3">
              {/* Therapy Progress */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-600">Therapy Completion</span>
                  <span className="text-sm font-bold text-blue-600">{child.therapyCompletion}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000"
                    style={{ width: `${child.therapyCompletion}%` }}
                  />
                </div>
              </div>

              {/* Risk Score */}
              <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-lg">📊</div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">Risk Score: {child.riskScore}%</p>
                  <p className="text-xs text-slate-400">Last screening: {child.lastScreening}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => navigate('/screening')}
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-medium shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  🧠 Start AI Screening
                </button>
                <button
                  onClick={() => navigate('/risk-report')}
                  className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-all active:scale-95"
                >
                  📋 View Report
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section: Reminders + Appointments */}
      <div className="space-y-4">
        {/* Therapy Reminders */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h3 className="text-base font-bold text-slate-800 mb-3">📅 Upcoming Sessions</h3>
          <div className="space-y-3">
            {therapyReminders.map(r => (
              <div key={r.id} className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-lg">💊</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-700">{r.therapy}</p>
                  <p className="text-xs text-slate-400">{r.date} at {r.time}</p>
                </div>
                <span className="px-2.5 py-1 bg-blue-100 text-blue-600 rounded-lg text-xs font-medium capitalize">{r.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Appointments */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h3 className="text-base font-bold text-slate-800 mb-3">🩺 Appointments</h3>
          <div className="space-y-3">
            {upcomingAppointments.map(a => (
              <div key={a.id} className="flex items-center gap-3 p-3 bg-purple-50/50 rounded-xl border border-purple-100/50">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-lg">👩‍⚕️</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-700">{a.doctor}</p>
                  <p className="text-xs text-slate-400">{a.date} at {a.time} • {a.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Child Modal */}
      {showAddChild && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddChild(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-slate-800 mb-6">👶 Add New Child</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Child's Name</label>
                <input type="text" placeholder="Enter name" className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600">Age</label>
                  <input type="number" placeholder="Age" className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600">Gender</label>
                  <select className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Date of Birth</label>
                <input type="date" className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setChildren([...children, { ...sampleChild, id: children.length + 1, name: 'New Child', screeningStatus: 'Not Started', riskLevel: 'Low', therapyCompletion: 0 }]);
                    setShowAddChild(false);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium shadow-md"
                >
                  Add Child
                </button>
                <button onClick={() => setShowAddChild(false)} className="flex-1 py-3 border border-slate-200 rounded-xl font-medium text-slate-600">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
