import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { sampleChild, behavioralMarkers } from '../data/mockData';

export default function RiskReport() {
  const navigate = useNavigate();
  const score = sampleChild.riskScore;

  const getRiskLevel = (s) => s >= 70 ? 'High' : s >= 40 ? 'Medium' : 'Low';
  const getRiskColor = (s) => s >= 70 ? '#ef4444' : s >= 40 ? '#f97316' : '#22c55e';
  const riskLevel = getRiskLevel(score);
  const riskColor = getRiskColor(score);

  const donutData = [
    { name: 'Risk', value: score },
    { name: 'Safe', value: 100 - score },
  ];

  const barData = Object.entries(behavioralMarkers).map(([key, val]) => ({
    name: key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()),
    value: val,
    fill: val >= 70 ? '#ef4444' : val >= 50 ? '#f97316' : '#22c55e',
  }));

  return (
    <div className="space-y-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-800">📋 AI Risk Score</h1>
          <p className="text-xs text-slate-500">Analysis for {sampleChild.name}</p>
        </div>
        <button
          onClick={() => navigate('/interaction')}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-medium shadow-md active:scale-95 transition-all"
        >
          💬 Consult
        </button>
      </div>

      {/* Risk Score Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <div className="space-y-4">
          {/* Donut Chart */}
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill={riskColor} />
                    <Cell fill="#e2e8f0" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold" style={{ color: riskColor }}>{score}%</span>
                <span className="text-[10px] text-slate-500">Risk Score</span>
              </div>
            </div>

            {/* Risk Level Info - inline */}
            <div className="flex-1 space-y-2">
              <span
                className="text-lg font-bold px-4 py-1.5 rounded-xl inline-block"
                style={{ backgroundColor: riskColor + '15', color: riskColor }}
              >
                {riskLevel} Risk
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Based on screening results, the child shows moderate indicators. Early intervention is recommended.
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Screening Date', value: sampleChild.lastScreening, icon: '📅' },
              { label: 'Next Follow-up', value: sampleChild.nextFollowUp, icon: '🔄' },
              { label: 'Therapy Status', value: 'Active', icon: '💊' },
              { label: 'Child', value: `${sampleChild.name}, Age ${sampleChild.age}`, icon: '👦' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2 bg-slate-50 rounded-xl p-2.5">
                <span className="text-base">{item.icon}</span>
                <div>
                  <p className="text-[10px] text-slate-400">{item.label}</p>
                  <p className="text-xs font-semibold text-slate-700">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Behavioral Breakdown */}
      <div className="space-y-4">
        {/* Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h3 className="text-base font-bold text-slate-800 mb-3">📊 Behavioral Markers</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData} layout="vertical" margin={{ left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
              <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 9 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Explanation Cards */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h3 className="text-base font-bold text-slate-800 mb-3">🔍 Detailed Breakdown</h3>
          <div className="space-y-2.5">
            {barData.map((marker, i) => (
              <div key={i} className="p-3 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-slate-700">{marker.name}</span>
                  <span
                    className="text-sm font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: marker.fill + '15', color: marker.fill }}
                  >
                    {marker.value}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${marker.value}%`, backgroundColor: marker.fill }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  {marker.value >= 70 ? '🔴 Significant concern — immediate attention recommended' :
                   marker.value >= 50 ? '🟠 Moderate concern — monitoring and therapy advised' :
                   '🟢 Within normal range — continue monitoring'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
