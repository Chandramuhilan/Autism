import { useState } from 'react';
import { therapyPlans } from '../data/mockData';

export default function Therapy() {
  const [plans, setPlans] = useState(therapyPlans);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedTherapy, setSelectedTherapy] = useState(null);

  const toggleSession = (planId, weekIdx) => {
    setPlans(prev => prev.map(p => {
      if (p.id !== planId) return p;
      const sessions = p.sessions.map((s, i) => i === weekIdx ? { ...s, completed: !s.completed } : s);
      const completed = sessions.filter(s => s.completed).length;
      return { ...p, sessions, progress: Math.round((completed / sessions.length) * 100) };
    }));
  };

  return (
    <div className="space-y-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-800">💊 Therapy Plans</h1>
          <p className="text-xs text-slate-500">Personalized plans from AI assessment</p>
        </div>
        <button
          onClick={() => { setSelectedTherapy(null); setShowFeedback(true); }}
          className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl text-sm font-medium shadow-md active:scale-95 transition-all"
        >
          📝 Feedback
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-2">
        {plans.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-3">
            <div className="flex flex-col items-center text-center gap-1 mb-2">
              <span className="text-2xl">{p.icon}</span>
              <p className="text-xs font-bold text-slate-800 leading-tight">{p.name}</p>
            </div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-slate-500">Progress</span>
              <span className="text-xs font-bold text-blue-600">{p.progress}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${p.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-[10px] text-slate-400">Improve</span>
              <span className="text-xs font-bold text-green-600">+{p.improvement}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Therapy Plans */}
      {plans.map(plan => (
        <div key={plan.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{plan.icon}</span>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">{plan.name}</h3>
                  <p className="text-[10px] text-slate-500">{plan.frequency} • +{plan.improvement}% improvement</p>
                </div>
              </div>
              <button
                onClick={() => { setSelectedTherapy(plan); setShowFeedback(true); }}
                className="px-3 py-1.5 bg-white text-blue-600 rounded-lg text-xs font-medium border border-blue-200 active:scale-95 transition-all"
              >
                Update
              </button>
            </div>
          </div>

          <div className="p-3">
            {/* Overall progress bar */}
            <div className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-xs font-medium text-slate-600">Overall</span>
                <span className="text-xs font-bold text-blue-600">{plan.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-700"
                  style={{ width: `${plan.progress}%` }}
                />
              </div>
            </div>

            {/* Weekly Sessions */}
            <div className="grid grid-cols-2 gap-2">
              {plan.sessions.map((session, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all cursor-pointer active:scale-95 ${
                    session.completed
                      ? 'bg-green-50 border-green-200'
                      : 'bg-slate-50 border-slate-100'
                  }`}
                  onClick={() => toggleSession(plan.id, idx)}
                >
                  <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border-2 transition-all ${
                    session.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-slate-300 bg-white'
                  }`}>
                    {session.completed && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-medium ${session.completed ? 'text-green-700' : 'text-slate-700'}`}>
                      {session.week}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{session.notes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50" onClick={() => setShowFeedback(false)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-5 w-full sm:max-w-md max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-slate-800 mb-1">
              📝 {selectedTherapy ? `${selectedTherapy.name} Feedback` : 'General Feedback'}
            </h3>
            <p className="text-xs text-slate-500 mb-4">Share your observations</p>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">How is the child responding?</label>
                <select className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option>Showing Improvement</option>
                  <option>Stable - No Change</option>
                  <option>Needs Adjustment</option>
                  <option>Significant Improvement</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Detailed Feedback</label>
                <textarea
                  className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                  rows={4}
                  placeholder="Describe the child's progress, challenges, or any observations..."
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Rate Progress (1-10)</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  defaultValue="6"
                  className="w-full mt-1.5"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Needs Work</span>
                  <span>Excellent</span>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowFeedback(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium shadow-md"
                >
                  ✅ Submit Feedback
                </button>
                <button onClick={() => setShowFeedback(false)} className="flex-1 py-3 border border-slate-200 rounded-xl font-medium text-slate-600">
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
