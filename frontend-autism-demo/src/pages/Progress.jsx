import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { progressData, sampleChild, therapyPlans } from '../data/mockData';

export default function Progress() {
  return (
    <div className="space-y-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-bold text-slate-800">📈 Progress Dashboard</h1>
          <p className="text-xs text-slate-500">Track therapy progress & risk trends</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-medium shadow-sm active:scale-95 transition-all">
            📄 Export
          </button>
          <button className="px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-xs font-medium shadow-md active:scale-95 transition-all">
            📥 PDF
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Risk Score', value: `${sampleChild.riskScore}%`, change: '-13%', icon: '📊', changeColor: 'text-green-600', bg: 'from-blue-500 to-blue-600' },
          { label: 'Adherence', value: '70%', change: '+40%', icon: '📋', changeColor: 'text-green-600', bg: 'from-emerald-500 to-emerald-600' },
          { label: 'Improvement', value: '45%', change: '+35%', icon: '📈', changeColor: 'text-green-600', bg: 'from-purple-500 to-purple-600' },
          { label: 'Follow-up', value: sampleChild.nextFollowUp, change: '', icon: '📅', changeColor: '', bg: 'from-orange-500 to-orange-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm border border-slate-100 p-3">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${s.bg} flex items-center justify-center text-sm shadow-sm`}>
                {s.icon}
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-medium">{s.label}</p>
                <p className="text-sm font-bold text-slate-800">{s.value}</p>
                {s.change && <p className={`text-[10px] font-medium ${s.changeColor}`}>↗ {s.change}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="space-y-4">
        {/* Risk Trend Line Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h3 className="text-sm font-bold text-slate-800 mb-3">📉 Risk Score Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} width={30} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '10px' }} />
              <Line type="monotone" dataKey="riskScore" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} name="Risk" />
              <Line type="monotone" dataKey="improvement" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} name="Improve" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Therapy Adherence Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h3 className="text-sm font-bold text-slate-800 mb-3">📊 Therapy Adherence</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} width={30} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
              <Bar dataKey="therapyAdherence" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Adherence %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Therapy Progress Cards */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <h3 className="text-sm font-bold text-slate-800 mb-3">💊 Therapy Progress</h3>
        <div className="grid grid-cols-3 gap-2">
          {therapyPlans.map(plan => (
            <div key={plan.id} className="bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-xl p-3 border border-slate-100">
              <div className="flex flex-col items-center text-center gap-1 mb-3">
                <span className="text-2xl">{plan.icon}</span>
                <p className="text-xs font-bold text-slate-800 leading-tight">{plan.name}</p>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] text-slate-500">Prog</span>
                    <span className="text-[10px] font-bold text-blue-600">{plan.progress}%</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                      style={{ width: `${plan.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-500">Done</span>
                  <span className="text-xs font-bold text-slate-700">
                    {plan.sessions.filter(s => s.completed).length}/{plan.sessions.length}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Behavioral Improvement Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <h3 className="text-sm font-bold text-slate-800 mb-3">🧠 Behavioral Improvement</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { marker: 'Eye Contact', baseline: 20, current: 40, icon: '👁️' },
            { marker: 'Speech', baseline: 15, current: 45, icon: '🗣️' },
            { marker: 'Social', baseline: 25, current: 60, icon: '🤝' },
            { marker: 'Sensory', baseline: 30, current: 55, icon: '🎵' },
            { marker: 'Repetitive', baseline: 70, current: 50, icon: '🔄' },
            { marker: 'Communication', baseline: 20, current: 45, icon: '💬' },
          ].map(stat => (
            <div key={stat.marker} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-base">{stat.icon}</span>
                <p className="text-xs font-medium text-slate-700">{stat.marker}</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">{stat.baseline}%</span>
                  <span className="font-bold text-blue-600">{stat.current}%</span>
                </div>
                <div className="w-full bg-white rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
                    style={{ width: `${stat.current}%` }}
                  />
                </div>
                <p className={`text-[10px] font-medium ${stat.current > stat.baseline ? 'text-green-600' : 'text-orange-600'}`}>
                  {stat.current > stat.baseline
                    ? `↗ +${stat.current - stat.baseline}%`
                    : `↘ -${stat.baseline - stat.current}%`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
