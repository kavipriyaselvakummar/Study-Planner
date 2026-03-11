"use client"

import React, { useState, useEffect } from 'react';
import { Card, Button } from '@/components/ui';
import {
    Send,
    Bot,
    User,
    Sparkles,
    History,
    Trash2,
    Paperclip,
    Loader2
} from 'lucide-react';
import { api } from '@/lib/api';

export default function AIChatAssistant() {
    const [messages, setMessages] = useState<any[]>([
        { id: 1, role: 'assistant', text: 'Hello! I am your AI Study Assistant. How can I help you understand your complex topics today?', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState<any[]>([]);
    const [loadingHistory, setLoadingHistory] = useState(true);

    const fetchHistory = async () => {
        try {
            setLoadingHistory(true);
            const data = await api.getDoubtHistory();
            setHistory(data);
        } catch (err) {
            console.error('Failed to fetch history', err);
        } finally {
            setLoadingHistory(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userText = input;
        const userMsg = {
            id: Date.now(),
            role: 'user',
            text: userText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const response = await api.askDoubt({ question: userText });
            const aiMsg = {
                id: Date.now() + 1,
                role: 'assistant',
                text: response.answer,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages((prev) => [...prev, aiMsg]);
            fetchHistory(); // Refresh sidebar history
        } catch (err: any) {
            const errorMsg = {
                id: Date.now() + 1,
                role: 'assistant',
                text: `Sorry, I encountered an error: ${err.message}`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-[85vh] gap-8">
            {/* Sidebar history */}
            <div className="hidden lg:flex w-72 flex-col gap-6">
                <Button
                    onClick={() => setMessages([{ id: 1, role: 'assistant', text: 'Hello! I am your AI Study Assistant. How can I help you understand your complex topics today?', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])}
                    className="w-full py-4 bg-blue-600 text-white shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                >
                    <Sparkles className="w-4 h-4 fill-current" />
                    New Chat
                </Button>

                <Card className="flex-1 p-6 overflow-y-auto space-y-4">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Recent Doubts
                    </h3>
                    <div className="space-y-1">
                        {loadingHistory ? (
                            <div className="flex justify-center py-8">
                                <Loader2 className="w-6 h-6 text-slate-300 animate-spin" />
                            </div>
                        ) : history.length > 0 ? (
                            history.slice(0, 5).map((item, i) => (
                                <button key={item.id} className="w-full text-left p-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex justify-between group">
                                    <span className="truncate">{item.question}</span>
                                </button>
                            ))
                        ) : (
                            <p className="text-xs text-slate-400 font-bold text-center py-4">No history yet.</p>
                        )}
                    </div>
                </Card>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col gap-6">
                <Card className="flex-1 p-4 md:p-8 overflow-y-auto space-y-8 bg-slate-50/50 dark:bg-slate-900/50">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${msg.role === 'assistant' ? 'bg-blue-600 shadow-lg shadow-blue-100' : 'bg-slate-200 dark:bg-slate-700'
                                }`}>
                                {msg.role === 'assistant' ? <Bot className="w-6 h-6 text-white" /> : <User className="w-6 h-6 text-slate-600 dark:text-slate-300" />}
                            </div>

                            <div className={`max-w-[80%] space-y-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                                <div className={`p-4 rounded-2xl text-[15px] font-medium leading-relaxed shadow-sm ${msg.role === 'assistant'
                                    ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800'
                                    : 'bg-blue-600 text-white'
                                    }`}>
                                    {msg.text}
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mx-2">
                                    {msg.timestamp}
                                </span>
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-2xl bg-blue-600 shadow-lg shadow-blue-100 flex items-center justify-center">
                                <Bot className="w-6 h-6 text-white" />
                            </div>
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
                                <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                                <span className="text-sm font-bold text-slate-400">Assistant is thinking...</span>
                            </div>
                        </div>
                    )}
                </Card>

                {/* Input Bar */}
                <div className="relative group">
                    <textarea
                        rows={1}
                        value={input}
                        disabled={loading}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                        placeholder="Ask me anything about your study topics..."
                        className="w-full p-6 pr-32 rounded-3xl border-2 border-slate-100 dark:border-slate-800 focus:border-blue-600 dark:focus:border-blue-500 bg-white dark:bg-slate-900 shadow-2xl shadow-slate-200 dark:shadow-none outline-none transition-all resize-none text-[15px] font-medium"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <button aria-label="Attach File" className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                            <Paperclip className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || loading}
                            aria-label="Send Message"
                            className="bg-blue-600 p-4 rounded-2xl text-white shadow-xl shadow-blue-200 hover:bg-blue-700 active:scale-95 disabled:opacity-50 disabled:shadow-none transition-all"
                        >
                            <Send className="w-5 h-5 fill-current" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
