// ... imports ...
import { useState } from "react";
import { threads } from "../../data/threads";
import { documents } from "../../data/documents";
import {
    ChevronRight,
    FileText,
    Activity,
    Cpu,
    Zap
} from "lucide-react";

export function Case() {
    const [activeThreadId, setActiveThreadId] = useState<string>(threads[0]?.id || "");
    const activeThread = threads.find(t => t.id === activeThreadId);

    return (
        <div className="min-h-screen bg-black text-slate-200 selection:bg-neon-cyan selection:text-black pb-20 font-sans">
            {/* Ambient Background Grid */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

            {/* Header */}
            <header className="relative pt-24 pb-12 px-6 overflow-hidden mb-8 border-b border-white/5">
                <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-px w-8 bg-neon-cyan"></div>
                            <span className="text-neon-cyan font-mono text-xs tracking-widest uppercase">Case File 77-B</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter uppercase leading-none" style={{ textShadow: "0 0 30px rgba(0,243,255,0.3)" }}>
                            Threads<span className="text-neon-cyan">.</span>
                        </h1>
                    </div>
                    <div className="text-right">
                        <div className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-1">Current Status</div>
                        <div className="text-2xl font-display font-bold text-white flex items-center justify-end gap-3">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-cyan"></span>
                            </span>
                            Active Investigation
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">

                {/* LEFT COLUMN: NAVIGATION */}
                <div className="lg:col-span-4 flex flex-col gap-1" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="flex items-center gap-2 mb-6 text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">
                        <Cpu size={14} />
                        Available Vectors
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest pl-1">
                        <Activity size={14} className="text-neon-cyan animate-pulse" />
                        <span>Status: Critical Analysis</span>
                    </div>
                    {threads.map((thread) => {
                        const isActive = activeThreadId === thread.id;
                        return (
                            <button
                                key={thread.id}
                                onClick={() => setActiveThreadId(thread.id)}
                                className={`
                                    w-full text-left relative group py-4 px-6 mb-4 rounded-lg transition-all duration-300
                                    border-2 flex flex-col justify-center
                                `}
                                style={{
                                    borderColor: thread.color,
                                    background: isActive ? `${thread.color}15` : 'transparent',
                                    boxShadow: isActive ? `0 0 20px ${thread.color}40, inset 0 0 10px ${thread.color}20` : 'none',
                                    height: isActive ? 'auto' : '80px' // Expand if active, or keep distinct height
                                }}
                            >
                                <div className="relative flex items-center justify-between z-10 w-full">
                                    <span
                                        className={`font-display font-bold tracking-wide uppercase transition-all duration-300 ${isActive ? 'text-white text-2xl' : 'text-slate-400 group-hover:text-white'}`}
                                        style={{ textShadow: isActive ? `0 0 10px ${thread.color}` : 'none' }}
                                    >
                                        {thread.title}
                                    </span>
                                    <ChevronRight
                                        size={24}
                                        className={`transition-all duration-300 ${isActive ? 'rotate-90' : 'rotate-0'} text-white`}
                                        style={{ color: thread.color }}
                                    />
                                </div>
                                {/* Subtext / Details only visible when active/expanded if we wanted true accordion, 
                                    but for now keeping it as a highlight selector as per Master-Detail pattern 
                                    but styling it as a "Card Key" */}
                            </button>
                        );
                    })}
                </div>

                {/* RIGHT COLUMN: CONTENT PANEL */}
                <div className="lg:col-span-8">
                    {activeThread ? (
                        <div className="relative bg-black border border-white/10 p-1">
                            {/* "Tech" Corners */}
                            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-neon-cyan"></div>
                            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-neon-cyan"></div>
                            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-neon-cyan"></div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-neon-cyan"></div>

                            <div className="relative bg-[#050505] p-8 md:p-12 min-h-[600px] overflow-hidden">
                                {/* Scanline Effect */}
                                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20"></div>

                                {/* Header */}
                                <div className="relative border-b border-white/10 pb-8 mb-8">
                                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono mb-4 text-neon-cyan tracking-widest uppercase opacity-70">
                                        <span className="border border-neon-cyan/30 px-2 py-1">ID: {activeThread.id}</span>
                                        <span className="border border-neon-cyan/30 px-2 py-1">SEVERITY: CRITICAL</span>
                                        <span className="flex items-center gap-2"><Activity size={12} /> Live Feed</span>
                                    </div>
                                    <h2
                                        className="text-4xl md:text-5xl font-display font-bold text-white uppercase leading-tight"
                                        style={{ textShadow: `0 0 20px ${activeThread.color}40` }}
                                    >
                                        {activeThread.title}
                                    </h2>
                                </div>

                                {/* Body */}
                                <div className="relative font-mono text-slate-300 leading-relaxed text-lg max-w-3xl mb-12 border-l border-white/10 pl-6">
                                    <p>{activeThread.description}</p>
                                </div>

                                {/* Evidence Grid */}
                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Zap size={18} className="text-neon-cyan" />
                                        <h3 className="font-display font-bold text-xl text-white uppercase tracking-wider">Linked Artifacts</h3>
                                        <div className="h-px bg-white/10 flex-1"></div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {documents
                                            .filter(doc => activeThread.relatedDocIds.includes(doc.id))
                                            .map(doc => (
                                                <div
                                                    key={doc.id}
                                                    className="group relative bg-white/5 hover:bg-white/10 border border-white/5 p-4 transition-all duration-300 hover:border-neon-cyan/50"
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <div className="p-2 bg-black border border-white/10 text-neon-cyan group-hover:text-white group-hover:border-neon-cyan transition-colors">
                                                            <FileText size={20} />
                                                        </div>
                                                        <div>
                                                            <div className="font-display font-bold text-slate-200 text-sm mb-1 group-hover:text-neon-cyan transition-colors">{doc.title}</div>
                                                            <div className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">{doc.type} • {doc.date}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}

                                        {documents.filter(doc => activeThread.relatedDocIds.includes(doc.id)).length === 0 && (
                                            <div className="col-span-full border border-dashed border-white/20 p-8 text-center font-mono text-slate-500 text-sm">
                                                [NO DIGITAL ARTIFACTS RECOVERED]
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-600 border border-white/5 p-12 text-center bg-[#050505]">
                            <Activity size={48} className="mb-4 opacity-20" />
                            <div className="font-display text-xl uppercase tracking-widest opacity-50">Select Vector for Analysis</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
