"use client"

import React from 'react';
import { Card, Button } from '@/components/ui';
import {
    User,
    Bell,
    Moon,
    Shield,
    Languages,
    Clock,
    Save,
    Camera
} from 'lucide-react';

export default function Settings() {
    return (
        <div className="space-y-8 pb-12">
            <header>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">Settings</h2>
                <p className="text-slate-500 mt-1">Manage your account and study preferences.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <Card className="p-8 flex flex-col items-center text-center">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-full border-4 border-slate-50 overflow-hidden shadow-xl bg-slate-100 flex items-center justify-center">
                            <User className="w-16 h-16 text-slate-300" />
                        </div>
                        <button aria-label="Upload Profile Picture" className="absolute bottom-1 right-1 bg-blue-600 p-2 rounded-xl text-white shadow-lg hover:bg-blue-700 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <h3 className="text-2xl font-black mt-6">Kavi Priya</h3>
                    <p className="text-slate-500 font-bold">Standard Account</p>

                    <div className="w-full mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 space-y-4">
                        <div className="flex justify-between items-center px-4">
                            <span className="text-sm font-bold text-slate-400">Total Sprints</span>
                            <span className="font-black">124</span>
                        </div>
                        <div className="flex justify-between items-center px-4">
                            <span className="text-sm font-bold text-slate-400">Study Streak</span>
                            <span className="font-black text-emerald-500">12 Days 🔥</span>
                        </div>
                    </div>
                </Card>

                {/* Preferences Grid */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-8">
                        <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-blue-600" />
                            Account Security
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="email-address" className="text-xs font-black text-slate-400 uppercase">Email Address</label>
                                <input id="email-address" disabled type="text" value="kavi@example.com" className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 font-bold border-0" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="password-field" className="text-xs font-black text-slate-400 uppercase">Password</label>
                                <input id="password-field" type="password" value="********" className="w-full p-3 rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 font-bold" />
                            </div>
                        </div>
                    </Card>

                    <Card className="p-8">
                        <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-indigo-600" />
                            Study Rhythms
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="flex items-center gap-3">
                                    <Bell className="w-5 h-5 text-slate-400" />
                                    <span className="font-bold">Study Reminders</span>
                                </div>
                                <div className="w-12 h-6 bg-blue-600 rounded-full flex items-center px-1">
                                    <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="flex items-center gap-3">
                                    <Moon className="w-5 h-5 text-slate-400" />
                                    <span className="font-bold">Focus Mode Music</span>
                                </div>
                                <div className="w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="flex items-center gap-3">
                                    <Languages className="w-5 h-5 text-slate-400" />
                                    <span className="font-bold">AI Language</span>
                                </div>
                                <span className="text-xs font-black bg-blue-50 text-blue-600 px-2 py-1 rounded-lg">English</span>
                            </div>
                        </div>
                    </Card>

                    <div className="flex justify-end pt-4">
                        <Button className="bg-blue-600 text-white px-10 py-4 shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2">
                            <Save className="w-5 h-5" />
                            Save All Changes
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
