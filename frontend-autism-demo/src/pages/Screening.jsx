import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { screeningQuestions } from '../data/mockData';

export default function Screening() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('video');
  const [analyzing, setAnalyzing] = useState(false);
  const [videoAnalyzed, setVideoAnalyzed] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const detectedMarkers = [
    { marker: 'Limited Eye Contact', confidence: '85%', severity: 'High' },
    { marker: 'Delayed Response to Name', confidence: '72%', severity: 'Medium' },
    { marker: 'Repetitive Hand Movements', confidence: '68%', severity: 'Medium' },
    { marker: 'Limited Social Smile', confidence: '60%', severity: 'Medium' },
    { marker: 'Unusual Object Inspection', confidence: '55%', severity: 'Low' },
  ];

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setVideoAnalyzed(true);
    }, 3000);
  };

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => navigate('/risk-report'), 2000);
  };

  const allAnswered = Object.keys(answers).length === screeningQuestions.length;

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-800">🧠 AI-Based Screening</h1>
        <p className="text-xs text-slate-500 mt-0.5">Complete both sections for assessment</p>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-1.5 bg-white rounded-xl p-1 shadow-sm border border-slate-100 w-full">
        <button
          onClick={() => setActiveSection('video')}
          className={`flex-1 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
            activeSection === 'video'
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
              : 'text-slate-600 active:bg-slate-50'
          }`}
        >
          🎥 Video Test
        </button>
        <button
          onClick={() => setActiveSection('questions')}
          className={`flex-1 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
            activeSection === 'questions'
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
              : 'text-slate-600 active:bg-slate-50'
          }`}
        >
          📝 Q&A Screening
        </button>
      </div>

      {/* Section 1: Video Interaction */}
      {activeSection === 'video' && (
        <div className="space-y-4">
          <div className="space-y-4">
            {/* Upload */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
              <h3 className="text-base font-bold text-slate-800 mb-3">📤 Upload Video</h3>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center active:border-blue-400 active:bg-blue-50/30 transition-all cursor-pointer">
                <div className="text-4xl mb-2 opacity-50">🎬</div>
                <p className="text-sm font-medium text-slate-600">Tap to upload video</p>
                <p className="text-[10px] text-slate-400 mt-1">MP4, AVI, MOV (Max 50MB)</p>
                <button className="mt-4 px-6 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                  Choose File
                </button>
              </div>
            </div>

            {/* Sample Video */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
              <h3 className="text-base font-bold text-slate-800 mb-3">▶️ Sample Video</h3>
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl aspect-video flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="relative text-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3 hover:bg-white/30 transition-all cursor-pointer">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white/80 text-sm">Sample Behavioral Interaction Video</p>
                  <p className="text-white/50 text-xs mt-1">Duration: 2:30</p>
                </div>
              </div>
            </div>
          </div>

          {/* Analyze Button */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 text-center">
            {!videoAnalyzed ? (
              <>
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className={`px-8 py-3.5 rounded-xl font-medium text-white transition-all ${
                    analyzing
                      ? 'bg-slate-400 cursor-wait'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200 active:scale-95'
                  }`}
                >
                  {analyzing ? (
                    <span className="flex items-center gap-3">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      AI Analyzing Video...
                    </span>
                  ) : (
                    '🔬 Analyze with AI'
                  )}
                </button>
                {analyzing && (
                  <div className="mt-4 space-y-2">
                    <div className="w-64 mx-auto bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-pulse" style={{ width: '70%' }} />
                    </div>
                    <p className="text-xs text-slate-400">Processing behavioral patterns...</p>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold">Analysis Complete</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {detectedMarkers.map((m, i) => (
                    <div key={i} className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          m.severity === 'High' ? 'bg-red-100 text-red-600' :
                          m.severity === 'Medium' ? 'bg-orange-100 text-orange-600' :
                          'bg-green-100 text-green-600'
                        }`}>{m.severity}</span>
                        <span className="text-xs font-bold text-blue-600">{m.confidence}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-700">{m.marker}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Section 2: Q&A Screening */}
      {activeSection === 'questions' && (
        <div className="space-y-4">
          {submitted ? (
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 text-center">
              <div className="text-5xl mb-3">✅</div>
              <h3 className="text-xl font-bold text-slate-800">Screening Complete!</h3>
              <p className="text-sm text-slate-500 mt-1">Redirecting to Risk Score...</p>
              <div className="mt-6">
                <svg className="animate-spin w-8 h-8 text-blue-500 mx-auto" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </div>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 sticky top-14 z-10">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-medium text-slate-600">Progress</span>
                  <span className="text-xs font-bold text-blue-600">{Object.keys(answers).length}/{screeningQuestions.length}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${(Object.keys(answers).length / screeningQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Questions */}
              {screeningQuestions.map((q, i) => (
                <div key={q.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800 mb-1 leading-snug">{q.question}</p>
                      <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">{q.category}</span>
                      <div className="flex gap-2 mt-3">
                        {['Yes', 'No', 'Sometimes'].map(option => (
                          <button
                            key={option}
                            onClick={() => handleAnswer(q.id, option)}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                              answers[q.id] === option
                                ? option === 'Yes' ? 'bg-green-500 text-white shadow-md' :
                                  option === 'No' ? 'bg-red-500 text-white shadow-md' :
                                  'bg-orange-500 text-white shadow-md'
                                : 'bg-slate-50 text-slate-600 border border-slate-200'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Submit */}
              <div className="text-center py-3">
                <button
                  onClick={handleSubmit}
                  disabled={!allAnswered}
                  className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all text-sm ${
                    allAnswered
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg shadow-blue-200 active:scale-[0.98]'
                      : 'bg-slate-300 cursor-not-allowed'
                  }`}
                >
                  Submit Assessment
                </button>
                {!allAnswered && (
                  <p className="text-[10px] text-slate-400 mt-1.5">Answer all {screeningQuestions.length} questions to proceed</p>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
