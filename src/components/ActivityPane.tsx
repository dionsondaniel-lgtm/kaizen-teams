import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { translations, Language } from '../translations';
import { BellRing } from 'lucide-react';

interface ActivityPaneProps {
  currentLang: Language;
}

export const ActivityPane: React.FC<ActivityPaneProps> = ({ currentLang }) => {
  const [activities, setActivities] = useState<any[]>([]);
  const t = translations[currentLang];

  useEffect(() => {
    supabase
      .from('messages')
      .select(`
        id, content, created_at,
        channels ( name ),
        kaizenprofiles ( username )
      `)
      .order('created_at', { ascending: false })
      .limit(10)
      .then(({ data }) => {
        if (data) setActivities(data);
      });
  }, []);

  return (
    <div className="p-8 max-w-3xl mx-auto w-full animate-in fade-in duration-300">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">{t.activityFeed}</h2>
        <div className="space-y-4">
            {activities.length === 0 ? (
                <div className="text-center text-gray-400 py-10">No recent activity.</div>
            ) : (
                activities.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                            <BellRing size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-800 dark:text-gray-200">
                                <span className="font-bold">{item.kaizenprofiles?.username || 'User'}</span> sent a message in <span className="text-indigo-600 dark:text-indigo-400 font-medium">#{item.channels?.name}</span>
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">"{item.content}"</p>
                            <p className="text-[10px] text-gray-400 mt-2">{new Date(item.created_at).toLocaleString()}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
    </div>
  );
};