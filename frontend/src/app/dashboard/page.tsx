"use client"

import React, { useEffect, useState } from 'react';
import { Card, StatCard } from '@/components/ui';
import {
    Trophy,
    Clock,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    PlusCircle,
    Loader2
} from 'lucide-react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function Dashboard() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [stats, setStats] = useState({
        total_hours: 0,
        topics_completed: 0,
        weekly_productivity: 0,
        weak_topics_count: 0
    });
    const [schedules, setSchedules] = useState<any[]>([]);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                const [progressData, scheduleData] = await Promise.all([
                    api.getProgress(),
                    api.getSchedule()
                ]);

                // Aggregate stats from progress records
                const totalHours = progressData.reduce((acc: number, curr: any) => acc + curr.study_hours, 0);
                const topicsDone = progressData.reduce((acc: number, curr: any) => acc + curr.topics_completed, 0);
                const avgProductivity = progressData.length > 0
                    ? progressData.reduce((acc: number, curr: any) => acc + (curr.weekly_productivity || 0), 0) / progressData.length
                    : 0;

                setStats({
                    total_hours: totalHours,
                    topics_completed: topicsDone,
                    weekly_productivity: Math.round(avgProductivity),
                    weak_topics_count: 5 // Placeholder until logic implemented
                });
                setSchedules(scheduleData);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                <p className="text-slate-500 font-bold animate-pulse">Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">Productivity Dashboard</h2>
                    <p className="text-slate-500 mt-1">Consistency is key. Here's your study overview.</p>
                </div>
                <Link href="/planner">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2">
                        <PlusCircle className="w-5 h-5" />
                        Add Subject
                    </button>
                </Link>
            </header>

            {error && (
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-center gap-3 text-rose-600 font-bold">
                    <AlertCircle className="w-5 h-5" />
                    {error}
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    label="Total Hours"
                    value={`${stats.total_hours}h`}
                    icon={Clock}
                    colorClass="bg-blue-600"
                />
                <StatCard
                    label="Topics Completed"
                    value={stats.topics_completed}
                    icon={CheckCircle2}
                    colorClass="bg-emerald-600"
                />
                <StatCard
                    label="Productivity"
                    value={`${stats.weekly_productivity}%`}
                    icon={Trophy}
                    colorClass="bg-amber-500"
                />
                <StatCard
                    label="Weak Topics"
                    value={stats.weak_topics_count}
                    icon={AlertCircle}
                    colorClass="bg-rose-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upcoming Schedule */}
                <Card className="lg:col-span-2 p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black">Upcoming Study Schedule</h3>
                        <Link href="/planner" className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline">
                            View Full Planner <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="space-y-4">
                        {schedules.length > 0 ? (
                            schedules.map((item, i) => (
                                <div key={i} className={`flex items-center gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-blue-500`}>
                                    <span className="font-bold text-slate-400 w-24">
                                        {new Date(item.scheduled_date).toLocaleDateString()}
                                    </span>
                                    <div className="flex-1">
                                        <h4 className="font-black text-slate-800 dark:text-white">Session {i + 1}</h4>
                                        <p className="text-sm text-slate-500 font-medium tracking-tight">Focusing on study goals.</p>
                                    </div>
                                    <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${item.completion_status ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                        {item.completion_status ? 'Done' : 'Pending'}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border-2 border-dashed border-slate-100 dark:border-slate-800">
                                <p className="text-slate-400 font-bold">No upcoming sessions. Generate a schedule in the Planner!</p>
                            </div>
                        )}
                    </div>
                </Card>

                {/* Weak Topic Summary */}
                <Card className="p-8">
                    <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-rose-500" />
                        Weak Topics
                    </h3>
                    <div className="space-y-6">
                        {[
                            { subject: 'Math', topic: 'Trigonometry', progress: 35 },
                            { subject: 'Physics', topic: 'Electrodynamics', progress: 45 },
                            { subject: 'Chemistry', topic: 'Thermodynamics', progress: 28 },
                        ].map((item, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold">{item.subject}: {item.topic}</span>
                                    <span className="text-rose-500 font-black">{item.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-rose-500 h-full rounded-full transition-all duration-1000"
                                        style={{ width: `${item.progress}%` } as React.CSSProperties}
                                    ></div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full mt-4 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold hover:opacity-90 transition-all">
                            Start Review Session
                        </button>
                    </div>
                </Card>
            </div>
        </div>
    );
}
