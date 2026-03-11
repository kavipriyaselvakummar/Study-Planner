"use client"

import React from 'react';
import { PomodoroTimer } from '@/components/PomodoroTimer';

export default function FocusTimerPage() {
    return (
        <div className="py-8">
            <header className="text-center mb-12">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">Focus Timer</h2>
                <p className="text-slate-500 mt-1">Single-tasking is your superpower.</p>
            </header>

            <PomodoroTimer />
        </div>
    );
}
