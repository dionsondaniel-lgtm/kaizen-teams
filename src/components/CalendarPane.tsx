import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { translations, Language } from '../translations';
import { Plus, Clock, Briefcase, CalendarDays, Video, Pencil, Trash2, X } from 'lucide-react';
import { Meeting } from '../types';

interface CalendarPaneProps {
  currentLang: Language;
  onJoinMeeting: (id: string, title: string) => void;
}

export const CalendarPane: React.FC<CalendarPaneProps> = ({ currentLang, onJoinMeeting }) => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  
  // Create State
  const [showSchedule, setShowSchedule] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  // Edit State
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');

  const t = translations[currentLang];

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    const { data } = await supabase.from('meetings').select('*').not('scheduled_for', 'is', null).order('scheduled_for', { ascending: true });
    if(data) setMeetings(data);
  }

  const handleSchedule = async () => {
    if (!newTitle || !newDate || !newTime) return;
    const dateTime = new Date(`${newDate}T${newTime}`).toISOString();
    
    const { data } = await supabase.from('meetings').insert({
        title: newTitle,
        scheduled_for: dateTime,
        active_participants: []
    }).select();

    if (data) {
        setMeetings([...meetings, data[0]].sort((a,b) => new Date(a.scheduled_for!).getTime() - new Date(b.scheduled_for!).getTime()));
        setShowSchedule(false);
        resetForm();
    }
  };

  const handleDelete = async (id: string) => {
      if(!window.confirm("Delete this meeting?")) return;
      await supabase.from('meetings').delete().eq('id', id);
      setMeetings(meetings.filter(m => m.id !== id));
  };

  const startEdit = (m: Meeting) => {
      setEditingMeeting(m);
      setEditTitle(m.title);
      const dt = new Date(m.scheduled_for!);
      setEditDate(dt.toISOString().split('T')[0]);
      setEditTime(dt.toTimeString().slice(0,5));
  };

  const handleUpdate = async () => {
      if(!editingMeeting || !editTitle || !editDate || !editTime) return;
      const dateTime = new Date(`${editDate}T${editTime}`).toISOString();

      const { error } = await supabase.from('meetings').update({
          title: editTitle,
          scheduled_for: dateTime
      }).eq('id', editingMeeting.id);

      if(!error) {
          fetchMeetings(); // Refresh list to resort
          setEditingMeeting(null);
      }
  };

  const resetForm = () => { setNewTitle(''); setNewDate(''); setNewTime(''); };

  return (
    <div className="p-8 max-w-5xl mx-auto w-full animate-in fade-in duration-300">
         <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.calendarSchedule}</h2>
            <button 
                onClick={() => setShowSchedule(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#464775] text-white rounded-lg text-sm font-medium hover:bg-[#3b3c63] transition-colors"
            >
                <Plus size={16} /> {t.scheduleMeeting}
            </button>
        </div>

        <div className="grid gap-4">
            {meetings.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                    <CalendarDays size={48} className="mb-4 opacity-50"/>
                    <p>{t.noMeetings}</p>
                </div>
            ) : (
                meetings.map((m) => (
                    <div key={m.id} className="flex flex-col sm:flex-row sm:items-center p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-all gap-4">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="w-16 h-16 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex flex-col items-center justify-center font-bold border border-indigo-100 dark:border-indigo-800 shrink-0">
                                <span className="text-xs uppercase tracking-wider">{new Date(m.scheduled_for!).toLocaleString('default', { month: 'short' })}</span>
                                <span className="text-2xl">{new Date(m.scheduled_for!).getDate()}</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg">{m.title}</h3>
                                <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    <span className="flex items-center gap-1.5"><Clock size={14}/> {new Date(m.scheduled_for!).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                    <span className="flex items-center gap-1.5"><Briefcase size={14}/> General Team</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-2 self-end sm:self-center">
                            <button onClick={() => onJoinMeeting(m.id, m.title)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
                                <Video size={14} /> Join
                            </button>
                            <button onClick={() => startEdit(m)} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"><Pencil size={16}/></button>
                            <button onClick={() => handleDelete(m.id)} className="p-2 text-gray-500 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"><Trash2 size={16}/></button>
                        </div>
                    </div>
                ))
            )}
        </div>

        {/* Schedule Modal */}
        {showSchedule && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-2xl">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t.scheduleNewMeeting}</h3>
                    <div className="space-y-4">
                        <input className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Title" />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="date" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white" value={newDate} onChange={e => setNewDate(e.target.value)} />
                            <input type="time" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white" value={newTime} onChange={e => setNewTime(e.target.value)} />
                        </div>
                        <div className="flex gap-2 pt-2">
                            <button onClick={() => setShowSchedule(false)} className="flex-1 py-2 text-gray-600 dark:text-gray-400">{t.cancel}</button>
                            <button onClick={handleSchedule} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">{t.schedule}</button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Edit Modal */}
        {editingMeeting && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Reschedule Meeting</h3>
                        <button onClick={() => setEditingMeeting(null)}><X size={20} className="text-gray-500"/></button>
                    </div>
                    <div className="space-y-4">
                        <input className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white" value={editTitle} onChange={e => setEditTitle(e.target.value)} placeholder="Title" />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="date" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white" value={editDate} onChange={e => setEditDate(e.target.value)} />
                            <input type="time" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white" value={editTime} onChange={e => setEditTime(e.target.value)} />
                        </div>
                        <div className="flex gap-2 pt-2">
                            <button onClick={() => setEditingMeeting(null)} className="flex-1 py-2 text-gray-600 dark:text-gray-400">{t.cancel}</button>
                            <button onClick={handleUpdate} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  )
};