'use client';

import { useState } from 'react';

const TYPES = ['team-standup','1-on-1','brainstorm','project-review','all-hands','board','client'];
const DURATIONS = ['15','30','45','60','90','120'];

export default function MeetingAgendaPage() {
  const [form, setForm] = useState({
    meetingTitle: '', meetingType: 'team-standup', attendees: '',
    duration: '30', goal: '', topics: '', decisions: '', followUps: '',
  });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true); setError(''); setOutput('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-blue-400 mb-2">📋 AI Meeting Agenda Generator</h1>
          <p className="text-gray-400">Build structured agendas with time-allocated discussion points.</p>
        </header>
        <div className="space-y-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-blue-400">Meeting Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Meeting title</label>
                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Q2 Planning Session" value={form.meetingTitle} onChange={e => setForm({...form, meetingTitle: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Meeting type</label>
                <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" value={form.meetingType} onChange={e => setForm({...form, meetingType: e.target.value})}>
                  {TYPES.map(t => <option key={t} value={t}>{t.replace('-',' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Attendees</label>
                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="Sarah (PM), Mike (Dev), Jane (Design)" value={form.attendees} onChange={e => setForm({...form, attendees: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Duration</label>
                <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})}>
                  {DURATIONS.map(d => <option key={d} value={d}>{d} min</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Meeting goal / objective</label>
              <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="What should be achieved?" value={form.goal} onChange={e => setForm({...form, goal: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Topics to cover</label>
              <textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" rows={3} placeholder="List topics you'd like covered..." value={form.topics} onChange={e => setForm({...form, topics: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Decisions needed</label>
              <textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" rows={2} placeholder="Any decisions to be made?" value={form.decisions} onChange={e => setForm({...form, decisions: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Previous follow-ups</label>
              <textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" rows={2} placeholder="Pending items from last meeting..." value={form.followUps} onChange={e => setForm({...form, followUps: e.target.value})} />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold bg-blue-600 hover:bg-blue-500 transition-all disabled:opacity-50">
              {loading ? 'Generating...' : '✨ Generate Agenda'}
            </button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          {output && (
            <div className="bg-gray-800/50 border border-blue-500/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-blue-400 mb-4">Your Meeting Agenda</h3>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}