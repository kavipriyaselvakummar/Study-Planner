"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@/components/ui';
import { Mail, Lock, User, GraduationCap, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/api';

export default function Register() {
    const router = useRouter();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await api.register({
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            setSuccess(true);
            setTimeout(() => router.push('/auth/login'), 2000);
        } catch (err: any) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100/50 dark:bg-indigo-900/10 rounded-full blur-3xl animate-pulse delay-700"></div>
            </div>

            <Card className="w-full max-w-md p-10 relative z-10 shadow-2xl shadow-slate-200 dark:shadow-none bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-0">
                <div className="text-center mb-10">
                    <div className="inline-flex bg-blue-600 p-3 rounded-2xl mb-6 shadow-lg shadow-blue-200">
                        <GraduationCap className="text-white w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-800 dark:text-white">Join SmartStudy</h2>
                    <p className="text-slate-500 mt-2 font-medium">Start your peak productivity journey.</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-100 flex items-center gap-3 text-rose-600 font-bold text-sm">
                        <AlertCircle className="w-5 h-5" />
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center gap-3 text-emerald-600 font-bold text-sm">
                        <CheckCircle2 className="w-5 h-5" />
                        Account created! Redirecting to login...
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-1">
                        <label className="text-xs font-black text-slate-400 uppercase ml-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                            <input
                                type="text"
                                required
                                value={formData.name}
                                placeholder="Student Name"
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-50 dark:bg-slate-800 dark:border-slate-800 focus:border-blue-600 dark:focus:border-blue-500 outline-none transition-all font-bold"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-black text-slate-400 uppercase ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                            <input
                                type="email"
                                required
                                value={formData.email}
                                placeholder="you@university.com"
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-50 dark:bg-slate-800 dark:border-slate-800 focus:border-blue-600 dark:focus:border-blue-500 outline-none transition-all font-bold"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-black text-slate-400 uppercase ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                            <input
                                type="password"
                                required
                                value={formData.password}
                                placeholder="••••••••"
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-50 dark:bg-slate-800 dark:border-slate-800 focus:border-blue-600 dark:focus:border-blue-500 outline-none transition-all font-bold"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={loading || success}
                        className="w-full py-4 bg-blue-600 text-white shadow-xl shadow-blue-200 mt-4 text-lg hover:bg-blue-700 transition-all flex justify-center items-center gap-2 group"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
                        {!loading && !success && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </Button>
                </form>

                <p className="text-center mt-8 text-sm font-bold text-slate-500">
                    Already have an account? {' '}
                    <Link href="/auth/login" className="text-blue-600 hover:underline">Sign In</Link>
                </p>
            </Card>
        </div>
    );
}
