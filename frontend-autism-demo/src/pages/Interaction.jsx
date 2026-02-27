import { useState } from 'react';
import { chatHistory as initialChat, sampleChild, behavioralMarkers, doctorProfile } from '../data/mockData';

export default function Interaction({ role }) {
  const [messages, setMessages] = useState(initialChat);
  const [newMessage, setNewMessage] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [modifiedRisk, setModifiedRisk] = useState(null);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    const msg = {
      id: messages.length + 1,
      sender: role,
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, msg]);
    setNewMessage('');

    // Auto-reply
    setTimeout(() => {
      const reply = {
        id: messages.length + 2,
        sender: role === 'parent' ? 'doctor' : 'parent',
        message: role === 'parent'
          ? 'Thank you for your message. I\'ll review this and get back to you shortly with my recommendations.'
          : 'Thank you doctor. We\'ll follow your advice and keep you updated on the progress.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, reply]);
    }, 1500);
  };

  return (
    <div className="space-y-3 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-800">
          💬 {role === 'parent' ? 'Doctor Chat' : 'Patient Chat'}
        </h1>
        <p className="text-xs text-slate-500">
          {role === 'parent' ? 'Connect with healthcare provider' : 'AI insights & parent communication'}
        </p>
      </div>

      <div className="space-y-3">
        {/* Left Panel - Doctor controls or AI Summary */}
        <div className="space-y-3">
          {role === 'doctor' ? (
            <>
              {/* AI Insights Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-3">
                <h3 className="text-sm font-bold text-slate-800 mb-2">🧠 AI Insights</h3>
                <div className="space-y-2">
                  {Object.entries(behavioralMarkers).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-100 rounded-full h-1.5">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${val}%`,
                              backgroundColor: val >= 70 ? '#ef4444' : val >= 50 ? '#f97316' : '#22c55e',
                            }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-600 w-8">{val}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modify Risk Level */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-3">
                <h3 className="text-sm font-bold text-slate-800 mb-2">⚙️ Modify Risk Level</h3>
                <div className="flex gap-2">
                  {['Low', 'Medium', 'High'].map(level => (
                    <button
                      key={level}
                      onClick={() => setModifiedRisk(level)}
                      className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                        (modifiedRisk || sampleChild.riskLevel) === level
                          ? level === 'Low' ? 'bg-green-500 text-white shadow-md' :
                            level === 'Medium' ? 'bg-orange-500 text-white shadow-md' :
                            'bg-red-500 text-white shadow-md'
                          : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {level} Risk
                    </button>
                  ))}
                  {modifiedRisk && modifiedRisk !== sampleChild.riskLevel && (
                    <p className="text-xs text-green-600 text-center mt-2">✅ Risk level updated to {modifiedRisk}</p>
                  )}
                </div>
              </div>

              {/* Doctor Comments */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-3">
                <h3 className="text-sm font-bold text-slate-800 mb-2">📝 Notes</h3>
                <textarea
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  rows={2}
                  placeholder="Add clinical notes..."
                />
                <button className="mt-2 w-full py-2 bg-blue-600 text-white rounded-xl text-sm font-medium active:scale-95 transition-all">
                  Save
                </button>
              </div>

              {/* Schedule */}
              <button
                onClick={() => setShowCalendar(true)}
                className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl text-sm font-medium shadow-md active:scale-95 transition-all"
              >
                📅 Schedule Appointment
              </button>
            </>
          ) : (
            <>
              {/* Doctor Profile */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-3 flex items-center gap-3">
                <div className="text-3xl">{doctorProfile.avatar}</div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">{doctorProfile.name}</h3>
                  <p className="text-xs text-slate-500">{doctorProfile.specialization}</p>
                  <p className="text-[10px] text-slate-400">{doctorProfile.hospital} · {doctorProfile.experience}</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCalendar(true)}
                  className="flex-1 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-medium active:scale-95 transition-all"
                >
                  📅 Appointment
                </button>
                <button className="flex-1 py-2.5 bg-purple-50 text-purple-600 rounded-xl text-xs font-medium active:scale-95 transition-all">
                  📋 Feedback
                </button>
                <button className="flex-1 py-2.5 bg-green-50 text-green-600 rounded-xl text-xs font-medium active:scale-95 transition-all">
                  📊 Report
                </button>
              </div>
            </>
          )}
        </div>

        {/* Chat Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col" style={{ height: '55vh', minHeight: '350px' }}>
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-lg">
                {role === 'parent' ? '👩‍⚕️' : '👨'}
              </div>
              <div>
                <p className="font-semibold text-slate-800">
                  {role === 'parent' ? doctorProfile.name : 'Parent of ' + sampleChild.name}
                </p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  <span className="text-xs text-green-600">Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === role ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  msg.sender === role
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-md'
                    : 'bg-white text-slate-700 border border-slate-100 shadow-sm rounded-bl-md'
                }`}>
                  <p className="text-sm">{msg.message}</p>
                  <p className={`text-xs mt-1 ${msg.sender === role ? 'text-blue-200' : 'text-slate-400'}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-100 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-medium shadow-md active:scale-95 transition-all"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50" onClick={() => setShowCalendar(false)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-5 w-full sm:max-w-md max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-slate-800 mb-4">📅 Schedule Appointment</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Select Date</label>
                <input type="date" className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Select Time</label>
                <input type="time" className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Appointment Type</label>
                <select className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option>Follow-up Consultation</option>
                  <option>Screening Review</option>
                  <option>Therapy Assessment</option>
                  <option>Progress Review</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Notes (Optional)</label>
                <textarea className="w-full mt-1.5 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" rows={2} placeholder="Any additional notes..." />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowCalendar(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium shadow-md"
                >
                  ✅ Confirm Appointment
                </button>
                <button onClick={() => setShowCalendar(false)} className="flex-1 py-3 border border-slate-200 rounded-xl font-medium text-slate-600">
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
