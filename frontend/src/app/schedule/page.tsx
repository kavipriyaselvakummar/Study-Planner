"use client"

import React, { useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function ScheduleGenerator() {
    const [loading, setLoading] = useState(false);
    const [schedule, setSchedule] = useState<any[]>([]);

    const generate = async () => {
        setLoading(true);
        try {
            const data = await apiFetch('/study/schedule/generate', { method: 'POST' });
            setSchedule(data.schedule);
        } catch (err) {
            alert('Add some subjects first!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-12 rounded-[3rem] text-white shadow-2xl overflow-hidden relative">
                <div className="relative z-10">
                    <h2 className="text-4xl font-black mb-4">AI Schedule Generator</h2>
                    <p className="text-indigo-100 max-w-xl text-lg mb-8">
                        Let our AI analyze your subjects, difficulty levels, and deadlines to create the perfect personalized study plan for you.
                    </p>
                    <button
                        onClick={generate}
                        disabled={loading}
                        className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all shadow-xl disabled:opacity-50"
                    >
                        {loading ? 'Analyzing...' : '✨ Generate My Plan'}
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            </div>

            {schedule.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {schedule.map((item, i) => (
                        <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all border-l-4 border-l-blue-600">
                            <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">{item.date}</span>
                            <h3 className="text-2xl font-bold mt-4 mb-2">{item.subject}</h3>
                            <div className="flex items-center gap-2 text-slate-500 font-medium mb-4">
                                <span>⏱️ {item.duration}</span>
                                <span>•</span>
                                <span>🎯 {item.focus}</span>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                AI Recommendation: Focus on core concepts and solve at least 5 practice problems.
                            </p>
                        </div>
                    ))}
                </div>
            )}

            {schedule.length === 0 && !loading && (
                <div className="text-center py-24 bg-slate-50 dark:bg-slate-950 rounded-[3rem] border border-dashed border-slate-200">
                    <p className="text-slate-400 font-medium">No active schedule. Click generate to start.</p>
                </div>
            )}
        </div>
    );
}
