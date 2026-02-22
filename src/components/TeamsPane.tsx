import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { translations, Language } from '../translations';
import { Plus, Users, Pencil, Trash2, X, Check } from 'lucide-react';
import { Workspace } from '../types';

interface TeamsPaneProps {
  currentLang: Language;
}

export const TeamsPane: React.FC<TeamsPaneProps> = ({ currentLang }) => {
  const [teams, setTeams] = useState<Workspace[]>([]);
  
  // Create State
  const [showCreate, setShowCreate] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');

  // Edit State
  const [editingTeam, setEditingTeam] = useState<Workspace | null>(null);
  const [editName, setEditName] = useState('');
  
  const t = translations[currentLang];

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    const { data } = await supabase.from('workspaces').select('*').order('created_at', { ascending: false });
    if (data) setTeams(data);
  };

  const handleCreateTeam = async () => {
    if (!newTeamName.trim()) return;
    const slug = newTeamName.toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substr(2, 4);
    const { data } = await supabase.from('workspaces').insert({ name: newTeamName, slug }).select();
    if (data) {
        setTeams([data[0], ...teams]);
        setNewTeamName('');
        setShowCreate(false);
    }
  };

  const handleDeleteTeam = async (id: string) => {
      if(!window.confirm("Are you sure you want to delete this team?")) return;
      await supabase.from('workspaces').delete().eq('id', id);
      setTeams(teams.filter(t => t.id !== id));
  };

  const startEdit = (team: Workspace) => {
      setEditingTeam(team);
      setEditName(team.name);
  };

  const handleUpdateTeam = async () => {
      if(!editingTeam || !editName.trim()) return;
      
      const { error } = await supabase.from('workspaces').update({ name: editName }).eq('id', editingTeam.id);
      
      if (!error) {
          setTeams(teams.map(t => t.id === editingTeam.id ? { ...t, name: editName } : t));
          setEditingTeam(null);
      }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto w-full animate-in fade-in duration-300">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.yourTeams}</h2>
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 bg-[#464775] text-white rounded-lg text-sm font-medium hover:bg-[#3b3c63] transition-colors">
                <Plus size={16} /> {t.createTeam}
            </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team) => (
                <div key={team.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all group relative">
                    
                    {/* Action Buttons (Visible on Hover) */}
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => startEdit(team)} className="p-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md hover:text-indigo-600"><Pencil size={14} /></button>
                        <button onClick={() => handleDeleteTeam(team.id)} className="p-1.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md hover:text-red-600"><Trash2 size={14} /></button>
                    </div>

                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 flex items-center justify-center text-white font-bold text-xl shadow-md">
                        {team.name[0]}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{team.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-2">
                        <Users size={14} /> Public Workspace
                    </p>
                    <div className="h-px bg-gray-100 dark:bg-gray-700 my-4"></div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Created {new Date(team.created_at || '').toLocaleDateString()}</span>
                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-gray-700 dark:text-gray-300 font-mono">#{team.slug.slice(0,8)}</span>
                    </div>
                </div>
            ))}
        </div>

        {/* Create Modal */}
        {showCreate && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-2xl">
                     <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t.createNewTeam}</h3>
                     <input className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg mb-4 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder={t.teamName} value={newTeamName} onChange={(e) => setNewTeamName(e.target.value)} />
                     <div className="flex gap-2">
                         <button onClick={() => setShowCreate(false)} className="flex-1 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition">{t.cancel}</button>
                         <button onClick={handleCreateTeam} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">{t.create}</button>
                     </div>
                </div>
            </div>
        )}

        {/* Edit Modal */}
        {editingTeam && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-2xl">
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Edit Team</h3>
                        <button onClick={() => setEditingTeam(null)}><X size={20} className="text-gray-500"/></button>
                     </div>
                     <input className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg mb-4 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" value={editName} onChange={(e) => setEditName(e.target.value)} />
                     <div className="flex gap-2">
                         <button onClick={() => setEditingTeam(null)} className="flex-1 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition">{t.cancel}</button>
                         <button onClick={handleUpdateTeam} className="flex-1 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2"><Check size={16}/> Save Changes</button>
                     </div>
                </div>
            </div>
        )}
    </div>
  );
};