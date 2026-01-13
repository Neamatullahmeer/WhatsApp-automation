import React, { useState } from 'react';
import { Search, Plus, MoreHorizontal, Brain, Check, X, AlertCircle, GitMerge, Cpu, Zap, History, ChevronDown, ArrowRight, Sparkles, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

const INITIAL_INTENTS = [
    { id: 1, name: 'greeting', examples: 45, confidence: '98%', status: 'Active', targetFlow: 'Welcome Flow', model: 'Local (Fast)', cost: 'Free' },
    { id: 2, name: 'check_price', examples: 120, confidence: '95%', status: 'Active', targetFlow: 'Pricing Agent', model: 'Gemini Flash', cost: '$0.0001' },
    { id: 3, name: 'book_appointment', examples: 85, confidence: '92%', status: 'Active', targetFlow: 'Booking System', model: 'GPT-4', cost: '$0.03' },
    { id: 4, name: 'cancel_order', examples: 34, confidence: '88%', status: 'Training', targetFlow: 'Cancellation', model: 'GPT-4', cost: '$0.03' },
    { id: 5, name: 'talk_to_human', examples: 22, confidence: '99%', status: 'Active', targetFlow: 'Support Handoff', model: 'Local (Fast)', cost: 'Free' },
];

const INITIAL_LOGS = [
    {
        id: 1,
        text: "Can I get a refund?",
        predicted: "cancel_order",
        confidence: 0.89,
        status: "needs_review",
        explanation: {
            matchedWords: ["refund", "get"],
            similarExamples: ["I want my money back", "request refund"],
            modelUsed: "GPT-4",
            entities: []
        }
    },
    {
        id: 2,
        text: "Hi there",
        predicted: "greeting",
        confidence: 0.99,
        status: "confirmed",
        explanation: {
            matchedWords: ["Hi", "there"],
            similarExamples: ["Hello", "Hi"],
            modelUsed: "Local",
            entities: []
        }
    },
    {
        id: 3,
        text: "I want to speak to someone",
        predicted: "talk_to_human",
        confidence: 0.95,
        status: "confirmed",
        explanation: {
            matchedWords: ["speak", "someone"],
            similarExamples: ["talk to support", "human please"],
            modelUsed: "Local",
            entities: []
        }
    },
    {
        id: 4,
        text: "Do you have this in red?",
        predicted: "check_stock",
        confidence: 0.45,
        status: "incorrect",
        explanation: {
            matchedWords: ["red", "have"],
            similarExamples: ["is this available in blue"],
            modelUsed: "Gemini Flash",
            entities: [{ name: "color", value: "red" }]
        }
    },
];

export function IntentStudio() {
    const [activeTab, setActiveTab] = useState('intents');
    const [selectedLog, setSelectedLog] = useState<number | null>(null);
    const [intents, setIntents] = useState(INITIAL_INTENTS);
    const [trainingLogs, _setTrainingLogs] = useState(INITIAL_LOGS);

    // UI State
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isRetraining, setIsRetraining] = useState(false);
    const [trainingProgress, setTrainingProgress] = useState(0);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        examples: [''],
        targetFlow: 'Welcome Flow',
        model: 'Local (Fast)',
        threshold: 0.85
    });

    const handleAddExample = () => setFormData(prev => ({ ...prev, examples: [...prev.examples, ''] }));
    const handleExampleChange = (index: number, val: string) => {
        const newEx = [...formData.examples];
        newEx[index] = val;
        setFormData(prev => ({ ...prev, examples: newEx }));
    };

    const handleSaveIntent = () => {
        if (!formData.name) return;

        const slug = formData.name.toLowerCase().replace(/\s+/g, '_');
        if (intents.find(i => i.name === slug)) {
            alert("Intent name already exists!");
            return;
        }

        const newIntent = {
            id: intents.length + 1,
            name: slug,
            examples: formData.examples.filter(e => e.trim()).length,
            confidence: '0%',
            status: 'Training' as const,
            targetFlow: formData.targetFlow,
            model: formData.model,
            cost: formData.model === 'GPT-4' ? '$0.03' : formData.model === 'Gemini Flash' ? '$0.0001' : 'Free'
        };

        setIntents(prev => [...prev, newIntent]);
        setIsDrawerOpen(false);
        setFormData({
            name: '',
            description: '',
            examples: [''],
            targetFlow: 'Welcome Flow',
            model: 'Local (Fast)',
            threshold: 0.85
        });

        // Retraining Simulation
        setIsRetraining(true);
        setTrainingProgress(0);

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                setTrainingProgress(100);
                clearInterval(interval);
                setTimeout(() => {
                    setIsRetraining(false);
                    setIntents(prev => prev.map(i =>
                        i.id === newIntent.id
                            ? { ...i, status: 'Active', confidence: `${Math.floor(85 + Math.random() * 14)}%` }
                            : i
                    ));
                }, 1000);
            } else {
                setTrainingProgress(progress);
            }
        }, 400);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 overflow-y-auto p-8 h-full bg-slate-50/30 dark:bg-slate-950/30">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight flex items-center gap-3 text-slate-900 dark:text-slate-100">
                        <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-premium">
                            <Brain className="h-6 w-6 text-white" />
                        </div>
                        AI Training Center
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Teach your AI agent how to understand and resolve customer requests with precision.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 transition-all active:scale-95">
                        <History className="h-4 w-4" />
                        Version History
                    </button>
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-soft">
                        <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.5)]"></span>
                            Production v3.2
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400 mr-1" />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-8 border-b border-slate-200 dark:border-slate-800">
                {['intents', 'training', 'entities'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                            "pb-4 text-sm font-bold capitalize transition-all relative",
                            activeTab === tab
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        )}
                    >
                        <div className="flex items-center gap-2">
                            {tab === 'intents' && <GitMerge className="h-4 w-4" />}
                            {tab === 'training' && <Sparkles className="h-4 w-4" />}
                            {tab === 'entities' && <MessageSquare className="h-4 w-4" />}
                            {tab}
                        </div>
                        {activeTab === tab && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 dark:bg-blue-400 rounded-t-full shadow-[0_0_12px_rgba(37,99,235,0.4)]" />
                        )}
                    </button>
                ))}
            </div>

            {activeTab === 'intents' && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
                        <div className="relative w-80">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search training data..."
                                className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 pl-10 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-medium"
                            />
                        </div>
                        <button
                            onClick={() => setIsDrawerOpen(true)}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-premium transition-all active:scale-95"
                        >
                            <Plus className="h-4 w-4" />
                            New Intent Skill
                        </button>
                    </div>

                    <div className="relative w-full overflow-auto">
                        {isRetraining && (
                            <div className="absolute inset-0 z-30 bg-white/60 dark:bg-slate-950/60 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-500">
                                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-premium rounded-3xl p-10 w-[400px] text-center space-y-6">
                                    <div className="h-20 w-20 bg-blue-50 dark:bg-blue-900/20 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                                        <Brain className="h-10 w-10 text-blue-600 dark:text-blue-400 animate-pulse" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white">Optimization in Progress</h3>
                                        <p className="text-slate-500 text-sm font-medium">Fine-tuning the neural model for the new intent skills.</p>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-xs font-black text-blue-600 uppercase tracking-widest">
                                            <span>Progress</span>
                                            <span>{Math.round(trainingProgress)}%</span>
                                        </div>
                                        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                                            <div
                                                className="h-full bg-blue-600 rounded-full transition-all duration-300 ease-out shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                                                style={{ width: `${trainingProgress}%` }}
                                            />
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Do not refresh the page during training cycle</p>
                                </div>
                            </div>
                        )}
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50/50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                                <tr>
                                    <th className="h-12 px-6 align-middle font-bold text-slate-400 uppercase tracking-widest text-[10px]">Intent Identifier</th>
                                    <th className="h-12 px-6 align-middle font-bold text-slate-400 uppercase tracking-widest text-[10px]">Samples</th>
                                    <th className="h-12 px-6 align-middle font-bold text-slate-400 uppercase tracking-widest text-[10px]">Logic Flow</th>
                                    <th className="h-12 px-6 align-middle font-bold text-slate-400 uppercase tracking-widest text-[10px]">Processor</th>
                                    <th className="h-12 px-6 align-middle font-bold text-slate-400 uppercase tracking-widest text-[10px]">Confidence</th>
                                    <th className="h-12 px-6 align-middle font-bold text-slate-400 uppercase tracking-widest text-[10px]">Status</th>
                                    <th className="h-12 px-6 align-middle text-right"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {intents.map((intent) => (
                                    <tr key={intent.id} className="group transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                                        <td className="p-6 align-middle">
                                            <div className="flex items-center gap-3">
                                                <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.5)]"></div>
                                                <span className="font-bold text-slate-900 dark:text-slate-100 font-mono text-xs">{intent.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-6 align-middle text-slate-500 font-medium">{intent.examples} phrases</td>
                                        <td className="p-6 align-middle">
                                            <div className="flex items-center gap-2 text-[11px] font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-soft w-fit">
                                                <GitMerge className="h-3.5 w-3.5 text-blue-500" />
                                                {intent.targetFlow}
                                            </div>
                                        </td>
                                        <td className="p-6 align-middle">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-tight">
                                                    <Cpu className="h-3.5 w-3.5 text-blue-600" />
                                                    {intent.model}
                                                </div>
                                                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                                                    <Zap className="h-3 w-3" />
                                                    {intent.cost} / query
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6 align-middle">
                                            <div className="flex items-center gap-3">
                                                <div className="h-1.5 w-20 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]" style={{ width: intent.confidence }}></div>
                                                </div>
                                                <span className="text-xs font-black text-slate-900 dark:text-slate-100">{intent.confidence}</span>
                                            </div>
                                        </td>
                                        <td className="p-6 align-middle">
                                            <span className={cn(
                                                "inline-flex items-center rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-widest border shadow-sm",
                                                intent.status === 'Active'
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-emerald-800'
                                                    : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/10 dark:text-amber-400 dark:border-amber-800'
                                            )}>
                                                {intent.status}
                                            </span>
                                        </td>
                                        <td className="p-6 align-middle text-right">
                                            <button className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-all opacity-0 group-hover:opacity-100">
                                                <MoreHorizontal className="h-5 w-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'training' && (
                <div className="flex items-start gap-8 h-[calc(100vh-16rem)]">
                    <div className="flex-1 h-full flex flex-col gap-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-soft group hover:border-blue-200 transition-all">
                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Diagnostic Accuracy</div>
                                <div className="text-3xl font-black text-slate-900 dark:text-white">94.2%</div>
                                <div className="text-xs text-emerald-600 font-bold flex items-center mt-3">
                                    <div className="h-5 w-5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mr-2">
                                        <Check className="h-3 w-3" />
                                    </div>
                                    Optimized Performance (Last 24h)
                                </div>
                            </div>
                            <button className="rounded-2xl border-2 border-dashed border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-900/10 p-6 shadow-soft hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-left group">
                                <div className="text-xs font-black text-blue-600 flex items-center gap-2 mb-2 uppercase tracking-widest">
                                    <MessageSquare className="h-4 w-4" />
                                    Inbox Diagnostics
                                </div>
                                <div className="text-3xl font-black text-blue-900 dark:text-blue-100">32</div>
                                <div className="text-xs font-bold text-slate-500 mt-3 flex items-center gap-2">
                                    Unclassified customer messages <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                        </div>

                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft flex-1 overflow-hidden flex flex-col">
                            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">Neural Predictions</h3>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">Real-time intent classification logs</p>
                                </div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select row for breakdown</div>
                            </div>
                            <div className="divide-y divide-slate-100 dark:divide-slate-800 overflow-y-auto flex-1 no-scrollbar">
                                {trainingLogs.map((log) => (
                                    <div
                                        key={log.id}
                                        onClick={() => setSelectedLog(log.id)}
                                        className={cn(
                                            "p-6 flex items-center justify-between cursor-pointer transition-all",
                                            selectedLog === log.id
                                                ? "bg-blue-50/50 dark:bg-blue-900/10 border-l-4 border-l-blue-600"
                                                : "hover:bg-slate-50 dark:hover:bg-slate-800/20 border-l-4 border-l-transparent"
                                        )}
                                    >
                                        <div className="space-y-2">
                                            <p className="font-bold text-sm text-slate-900 dark:text-slate-100">"{log.text}"</p>
                                            <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                                                <span className="flex items-center gap-1.5 uppercase tracking-tight">
                                                    Classification:
                                                    <strong className={cn(
                                                        "px-2 py-0.5 rounded-md font-mono text-[10px]",
                                                        log.status === 'incorrect'
                                                            ? 'bg-red-50 text-red-600 line-through dark:bg-red-900/20'
                                                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                                    )}>{log.predicted}</strong>
                                                </span>
                                                <span className="text-slate-200 dark:text-slate-800">•</span>
                                                <span className={cn(
                                                    "flex items-center gap-1",
                                                    log.confidence > 0.9 ? "text-emerald-600" : "text-amber-600"
                                                )}>
                                                    <Zap className="h-3 w-3" />
                                                    {Math.round(log.confidence * 100)}% Confidence Match
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {log.status === 'confirmed' ? (
                                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1.5 rounded-xl border border-emerald-100 dark:border-emerald-800/50 flex items-center shadow-sm">
                                                    <Check className="h-3 w-3 mr-1.5" /> Validated
                                                </span>
                                            ) : log.status === 'incorrect' ? (
                                                <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-xl border border-red-100 dark:border-red-800/50 flex items-center shadow-sm">
                                                    <X className="h-3 w-3 mr-1.5" /> Correction Req.
                                                </span>
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <button className="h-9 w-9 flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-emerald-50 hover:text-emerald-600 text-slate-400 rounded-xl border border-slate-200 dark:border-slate-700 shadow-soft transition-all active:scale-95">
                                                        <Check className="h-4 w-4" />
                                                    </button>
                                                    <button className="h-9 w-9 flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-red-50 hover:text-red-600 text-slate-400 rounded-xl border border-slate-200 dark:border-slate-700 shadow-soft transition-all active:scale-95">
                                                        <X className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {selectedLog && (
                        <div className="w-[350px] h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-premium flex flex-col animate-in slide-in-from-right-10 duration-500 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/30 flex items-center justify-between">
                                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                        <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    Inference Analysis
                                </h3>
                                <button onClick={() => setSelectedLog(null)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="p-8 flex-1 overflow-y-auto space-y-8 no-scrollbar">
                                {(() => {
                                    const log = trainingLogs.find(l => l.id === selectedLog);
                                    if (!log) return null;
                                    return (
                                        <>
                                            <div className="space-y-3">
                                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Neural Token Matches</div>
                                                <div className="flex flex-wrap gap-2">
                                                    {log.explanation.matchedWords.map((word, i) => (
                                                        <span key={i} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg border border-blue-100 dark:border-blue-800/50 shadow-sm">
                                                            {word}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Semantic Proximity</div>
                                                <div className="space-y-2">
                                                    {log.explanation.similarExamples.map((ex, i) => (
                                                        <div key={i} className="text-xs p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 dark:text-slate-400 italic border border-slate-100 dark:border-slate-700 font-medium">
                                                            "{ex}"
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Execution Runtime</div>
                                                <div className="flex items-center gap-3 text-xs font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 p-3 rounded-xl bg-white dark:bg-slate-900 shadow-soft">
                                                    <Cpu className="h-4 w-4 text-blue-600" />
                                                    {log.explanation.modelUsed} Layer
                                                    <span className="ml-auto text-slate-400 text-[10px]">42ms</span>
                                                </div>
                                            </div>

                                            {log.explanation.entities.length > 0 && (
                                                <div className="space-y-3">
                                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Parameter Extraction</div>
                                                    <div className="space-y-2">
                                                        {log.explanation.entities.map((ent: any, i: number) => (
                                                            <div key={i} className="flex items-center justify-between text-xs p-3 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-800 shadow-sm">
                                                                <span className="font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-tighter">@{ent.name}</span>
                                                                <span className="font-bold text-indigo-700 dark:text-indigo-300 font-mono">{ent.value}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                                                <button className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl text-sm font-black shadow-premium transition-all active:scale-95">
                                                    <Brain className="h-5 w-5" />
                                                    Train on Instance
                                                </button>
                                            </div>
                                        </>
                                    );
                                })()}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'entities' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {/* Entity Card */}
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft p-8 space-y-6 group hover:border-blue-200 transition-all">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-110 transition-transform duration-300">
                                        @
                                    </div>
                                    <div>
                                        <h3 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-tighter">appointment_date</h3>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Temporal Extraction</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[9px] font-black bg-amber-50 text-amber-700 px-2 py-1 rounded-md border border-amber-200/50 uppercase tracking-widest shadow-sm">Required</span>
                                    <button className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-300"><MoreHorizontal className="h-4 w-4" /></button>
                                </div>
                            </div>

                            <div className="space-y-4 pt-2">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Neural Validation</label>
                                    <div className="text-xs font-mono font-bold bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 text-blue-600">
                                        (today|tomorrow|\d{2}\/\d{2})
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fallback Query</label>
                                    <div className="text-xs italic font-medium bg-white dark:bg-slate-950 p-3 rounded-xl text-slate-500 border border-slate-100 dark:border-slate-800 shadow-inner">
                                        "When would you like to come in?"
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Entity Card 2 */}
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft p-8 space-y-6 group hover:border-indigo-200 transition-all">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-110 transition-transform duration-300">
                                        #
                                    </div>
                                    <div>
                                        <h3 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-tighter">order_id</h3>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Numerical Identifier</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded-md border border-slate-200/50 uppercase tracking-widest shadow-sm">Optional</span>
                                    <button className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-300"><MoreHorizontal className="h-4 w-4" /></button>
                                </div>
                            </div>

                            <div className="space-y-4 pt-2">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Regex Matcher</label>
                                    <div className="text-xs font-mono font-bold bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 text-indigo-600">
                                        ORDER-\d{5}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fallback Query</label>
                                    <div className="text-xs italic font-bold bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl text-slate-300 border border-dashed border-slate-200 dark:border-slate-700 text-center uppercase tracking-widest">
                                        Direct Extraction
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Add New */}
                        <button className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-col items-center justify-center gap-4 hover:bg-white dark:hover:bg-slate-900 hover:border-blue-200 transition-all min-h-[280px] group shadow-soft">
                            <div className="h-14 w-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-medium group-hover:scale-110 transition-transform">
                                <Plus className="h-6 w-6 text-blue-600" />
                            </div>
                            <div className="text-center">
                                <span className="font-black text-xs text-slate-900 dark:text-white uppercase tracking-widest block">Define New Entity</span>
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-1 block">Expand neural recognition</span>
                            </div>
                        </button>
                    </div>
                </div>
            )}
            {/* NEW INTENT DRAWER */}
            {isDrawerOpen && (
                <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-500">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsDrawerOpen(false)} />
                    <div className="relative w-[500px] bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-premium flex flex-col animate-in slide-in-from-right duration-500 overflow-hidden">
                        <div className="p-8 border-b border-slate-100 dark:border-slate-900 bg-white/50 dark:bg-slate-950/50 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                        <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    Teach New Skill
                                </h3>
                                <p className="text-sm font-medium text-slate-500 mt-2">Configure how the AI agent handles this new intent.</p>
                            </div>
                            <button onClick={() => setIsDrawerOpen(false)} className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl text-slate-400 transition-all">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-10 space-y-10 no-scrollbar">
                            {/* Section: Identity */}
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                        Skill Name/Slug
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            placeholder="e.g. check_order_status"
                                            value={formData.name}
                                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                            className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-bold font-mono focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300"
                                        />
                                        <div className="absolute right-4 top-3 text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md font-bold text-slate-400 opacity-0 group-focus-within:opacity-100 transition-opacity">Auto_Slug</div>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Spaces will be automatically sanitized to underscores.</p>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contextual Description</label>
                                    <textarea
                                        placeholder="Explain the technical context of this skill..."
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                        className="w-full h-24 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium resize-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300"
                                    />
                                </div>
                            </div>

                            {/* Section: Examples */}
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                        Training Phrases
                                        <span className="bg-blue-600 text-white px-2 py-0.5 rounded-md text-[10px] font-black">{formData.examples.filter(e => e.trim()).length}</span>
                                    </label>
                                    <button
                                        onClick={handleAddExample}
                                        className="text-xs font-black text-blue-600 hover:text-blue-700 flex items-center gap-1.5 transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                        Add Phrase
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {formData.examples.map((ex, i) => (
                                        <div key={i} className="group relative">
                                            <input
                                                type="text"
                                                placeholder="Type what a customer might say..."
                                                value={ex}
                                                onChange={(e) => handleExampleChange(i, e.target.value)}
                                                className="w-full h-12 pl-4 pr-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300 shadow-soft"
                                            />
                                            {formData.examples.length > 1 && (
                                                <button
                                                    onClick={() => setFormData(prev => ({ ...prev, examples: prev.examples.filter((_, idx) => idx !== i) }))}
                                                    className="absolute right-4 top-3.5 p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all active:scale-95"
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-2xl border border-blue-100 dark:border-blue-800/50 flex items-start gap-4">
                                    <div className="h-8 w-8 rounded-lg bg-white dark:bg-slate-900 shadow-soft flex items-center justify-center shrink-0">
                                        <AlertCircle className="h-4 w-4 text-blue-600" />
                                    </div>
                                    <p className="text-[11px] text-blue-800 dark:text-blue-300 leading-relaxed font-bold uppercase tracking-tight">
                                        Pro Tip: <span className="text-slate-500 dark:text-slate-400 font-medium normal-case">Highlight words in your phrases to tag them as entities like</span> <code className="bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px]">@date</code> <span className="text-slate-500 dark:text-slate-400 font-medium normal-case">or</span> <code className="bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px]">#id</code>.
                                    </p>
                                </div>
                            </div>

                            {/* Section: Logic */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Trigger Flow</label>
                                    <div className="relative">
                                        <select
                                            value={formData.targetFlow}
                                            onChange={(e) => setFormData(prev => ({ ...prev, targetFlow: e.target.value }))}
                                            className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 appearance-none transition-all"
                                        >
                                            <option>Welcome Flow</option>
                                            <option>Booking System</option>
                                            <option>Cancellation</option>
                                            <option>Support Handoff</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-4 h-4 w-4 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Neural Engine</label>
                                    <div className="relative">
                                        <select
                                            value={formData.model}
                                            onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                                            className="w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 appearance-none transition-all"
                                        >
                                            <option>Local (Fast)</option>
                                            <option>GPT-4</option>
                                            <option>Gemini Flash</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-4 h-4 w-4 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 pt-4">
                                <div className="flex items-center justify-between">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Resolution Threshold</label>
                                    <span className="text-xs font-black text-blue-600 font-mono bg-blue-50 dark:bg-blue-900/40 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800">{Math.round(formData.threshold * 100)}% Match</span>
                                </div>
                                <div className="relative h-6 flex items-center">
                                    <div className="absolute left-0 right-0 h-2 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
                                    <div className="absolute left-0 h-2 bg-blue-600 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.4)]" style={{ width: `${(formData.threshold - 0.5) / 0.49 * 100}%` }}></div>
                                    <input
                                        type="range"
                                        min="0.5"
                                        max="0.99"
                                        step="0.01"
                                        value={formData.threshold}
                                        onChange={(e) => setFormData(prev => ({ ...prev, threshold: parseFloat(e.target.value) }))}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    <div className="absolute h-6 w-6 bg-white border-2 border-blue-600 rounded-full shadow-premium pointer-events-none" style={{ left: `calc(${(formData.threshold - 0.5) / 0.49 * 100}% - 12px)` }}></div>
                                </div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight text-center">Lowering threshold may increase automated responses but impact accuracy.</p>
                            </div>
                        </div>

                        <div className="p-8 border-t border-slate-100 dark:border-slate-900 bg-slate-50/30 dark:bg-slate-950 flex items-center gap-4">
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="flex-1 h-14 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-bold text-sm text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 transition-all active:scale-95"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveIntent}
                                className="flex-[2] h-14 rounded-2xl bg-blue-600 text-white font-black text-sm shadow-premium hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95"
                            >
                                <Brain className="h-5 w-5" />
                                Deploy & Train Skill
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
