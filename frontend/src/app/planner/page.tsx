"use client"

import React, { useState, useEffect } from 'react';
import { Card, Button } from '@/components/ui';
import {
    Plus,
    Trash2,
    Sparkles,
    Calendar,
    BookOpen,
    Loader2,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import { api } from '@/lib/api';

export default function StudyPlanner() {
    const [subjects, setSubjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [newSubject, setNewSubject] = useState({ name: '', examDate: '', difficulty: 3 });
    const [addingSubject, setAddingSubject] = useState(false);
    const [generating, setGenerating] = useState(false);

    const fetchSubjects = async () => {
        try {
            setLoading(true);
            const data = await api.getSubjects();
            setSubjects(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    const addSubject = async () => {
        if (!newSubject.name) return;
        try {
            setAddingSubject(true);
            setError(null);
            await api.createSubject({
                subject_name: newSubject.name,
                exam_date: newSubject.examDate || new Date().toISOString().split('T')[0],
                difficulty_level: newSubject.difficulty
            });
            setNewSubject({ name: '', examDate: '', difficulty: 3 });
            fetchSubjects();
            setSuccess('Subject added successfully!');
            setTimeout(() => setSuccess(null), 3000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setAddingSubject(false);
        }
    };

    const deleteSubject = async (id: number) => {
        try {
            await api.deleteSubject(id);
            fetchSubjects();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const generateSchedule = async () => {
        try {
            setGenerating(true);
            setError(null);
            await api.generateSchedule();
            setSuccess('Schedule generated successfully!');
            setTimeout(() => setSuccess(null), 3000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setGenerating(false);
        }
    };

    if (loading && subjects.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                <p className="text-slate-500 font-bold">Loading your planner...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            <header>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">Study Planner</h2>
                <p className="text-slate-500 mt-1">Organize your syllabus and let AI optimize your schedule.</p>
            </header>

            {(error || success) && (
                <div className={`p-4 rounded-2xl flex items-center gap-3 font-bold ${error ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                    {error ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                    {error || success}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Subject Management */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-8">
                        <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            Your Subjects
                        </h3>
                        <div className="space-y-4">
                            {subjects.length > 0 ? subjects.map((sub) => (
                                <div key={sub.id} className="group p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-blue-200 transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h4 className="text-lg font-black">{sub.subject_name}</h4>
                                            <p className="text-sm text-slate-400 font-bold">Exam on {sub.exam_date || 'TBD'}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-black ${sub.difficulty_level > 3 ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600'
                                                }`}>
                                                Level {sub.difficulty_level}
                                            </span>
                                            <button
                                                onClick={() => deleteSubject(sub.id)}
                                                aria-label={`Delete ${sub.subject_name}`}
                                                className="text-slate-300 hover:text-rose-500 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <button className="text-blue-600 text-xs font-bold flex items-center gap-1 hover:underline">
                                            <Plus className="w-3 h-3" /> Add Topic
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-3xl">
                                    <p className="text-slate-400 font-bold">No subjects yet. Add one to get started!</p>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Right Column: Actions */}
                <div className="space-y-6">
                    <Card className="p-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-0 shadow-blue-200">
                        <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                            <Sparkles className="w-5 h-5" />
                            AI Magic
                        </h3>
                        <p className="text-blue-100 text-sm mb-8 leading-relaxed">
                            Based on your exam dates and topic difficulty, we can generate an optimized daily rhythm.
                        </p>
                        <Button
                            disabled={generating || subjects.length === 0}
                            onClick={generateSchedule}
                            className="w-full py-4 bg-white text-blue-600 shadow-xl hover:bg-slate-50 flex justify-center items-center gap-2"
                        >
                            {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                            Generate AI Schedule
                        </Button>
                    </Card>

                    <Card className="p-8">
                        <h3 className="text-xl font-black mb-6">Quick Add</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-bold text-slate-400">Subject Name</label>
                                <input
                                    type="text"
                                    value={newSubject.name}
                                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                    className="w-full mt-2 p-3 rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="e.g. Biology"
                                />
                            </div>
                            <div>
                                <label htmlFor="exam-date" className="text-sm font-bold text-slate-400">Exam Date</label>
                                <input
                                    id="exam-date"
                                    type="date"
                                    value={newSubject.examDate}
                                    onChange={(e) => setNewSubject({ ...newSubject, examDate: e.target.value })}
                                    className="w-full mt-2 p-3 rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="difficulty-level" className="text-sm font-bold text-slate-400">Difficulty (1-5)</label>
                                <select
                                    id="difficulty-level"
                                    value={newSubject.difficulty}
                                    onChange={(e) => setNewSubject({ ...newSubject, difficulty: parseInt(e.target.value) })}
                                    className="w-full mt-2 p-3 rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 outline-none transition-all"
                                >
                                    <option value="1">1 - Very Easy</option>
                                    <option value="2">2 - Easy</option>
                                    <option value="3">3 - Moderate</option>
                                    <option value="4">4 - Hard</option>
                                    <option value="5">5 - Extreme</option>
                                </select>
                            </div>
                            <Button
                                disabled={addingSubject}
                                onClick={addSubject}
                                className="w-full mt-2 py-4 bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white hover:bg-blue-600 hover:text-white flex justify-center items-center gap-2"
                            >
                                {addingSubject ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                                Create Subject
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
