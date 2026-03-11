"use client"

import React, { useState, useEffect } from 'react';
import { Card, Button } from '@/components/ui';
import {
    Play,
    Pause,
    RotateCcw,
    Coffee,
    Zap,
    CheckCircle2
} from 'lucide-react';

export function PomodoroTimer() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // focus or break
    const [sessions, setSessions] = useState(0);

    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (mode === 'focus') {
                setSessions((prev) => prev + 1);
                // Switch to break automatically or notify user
            }
            // Add a simple notification or sound here if possible
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const switchMode = (newMode: string) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const progress = (mode === 'focus' ? (25 * 60 - timeLeft) / (25 * 60) : (5 * 60 - timeLeft) / (5 * 60)) * 100;

    return (
        <div className="flex flex-col items-center space-y-12 w-full max-w-2xl mx-auto">
            {/* Timer Circle */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
                {/* Background Ring */}
                <svg className="absolute w-full h-full transform -rotate-90">
                    <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        className="stroke-slate-100 dark:stroke-slate-800 fill-none"
                        strokeWidth="10"
                    />
                    <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        className={`${mode === 'focus' ? 'stroke-blue-600' : 'stroke-emerald-500'} fill-none transition-all duration-300`}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray="283%" // Approx calculation for circle
                        style={{
                            strokeDasharray: '565', // Using a fixed value for simplicity in visualization
                            strokeDashoffset: 565 - (565 * progress) / 100
                        } as React.CSSProperties}
                    />
                </svg>

                <div className="text-center z-10">
                    <span className="text-6xl font-black tabular-nums tracking-tighter text-slate-800 dark:text-white">
                        {formatTime(timeLeft)}
                    </span>
                    <p className="font-bold text-slate-400 uppercase tracking-widest mt-2">
                        {mode === 'focus' ? 'Focusing' : 'Resting'}
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-8 w-full">
                {/* Mode Switcher */}
                <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl flex gap-1">
                    <button
                        onClick={() => switchMode('focus')}
                        className={`px-8 py-3 rounded-xl text-sm font-black transition-all ${mode === 'focus' ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500'}`}
                    >
                        Focus
                    </button>
                    <button
                        onClick={() => switchMode('break')}
                        className={`px-8 py-3 rounded-xl text-sm font-black transition-all ${mode === 'break' ? 'bg-white text-emerald-600 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500'}`}
                    >
                        Break
                    </button>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-8">
                    <button
                        onClick={resetTimer}
                        className="p-4 rounded-2xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all dark:bg-slate-800 dark:text-slate-400"
                        title="Reset"
                    >
                        <RotateCcw className="w-6 h-6" />
                    </button>

                    <button
                        onClick={toggleTimer}
                        className={`p-10 rounded-full shadow-2xl transition-all transform hover:scale-105 active:scale-95 ${mode === 'focus'
                            ? 'bg-blue-600 shadow-blue-200'
                            : 'bg-emerald-600 shadow-emerald-200'
                            }`}
                    >
                        {isActive ? <Pause className="w-10 h-10 text-white fill-current" /> : <Play className="w-10 h-10 text-white fill-current translate-x-1" />}
                    </button>

                    <button
                        onClick={() => {
                            if (mode === 'focus') {
                                setSessions((prev) => prev + 1);
                                setTimeLeft(25 * 60);
                                setIsActive(false);
                            }
                        }}
                        className="p-4 rounded-2xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all dark:bg-slate-800 dark:text-slate-400"
                        title="Complete Session"
                    >
                        <CheckCircle2 className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full px-4">
                <Card className="p-6 flex items-center gap-4 border-slate-100 dark:border-slate-800">
                    <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600">
                        <Zap className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Today's Focus</p>
                        <h4 className="font-black text-xl tabular-nums">
                            {Math.floor((sessions * 25) / 60)}h {(sessions * 25) % 60}m
                        </h4>
                    </div>
                </Card>
                <Card className="p-6 flex items-center gap-4 border-slate-100 dark:border-slate-800">
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600">
                        <Coffee className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Sessions Done</p>
                        <h4 className="font-black text-xl tabular-nums">{sessions} sessions</h4>
                    </div>
                </Card>
            </div>
        </div>
    );
}
