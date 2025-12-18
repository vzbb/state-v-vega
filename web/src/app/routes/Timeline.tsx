import { timelineEvents } from "../../data/timeline";
import type { TimelineEvent } from "../../types/schema";
import { Calendar } from "lucide-react";

export function Timeline() {
    return (
        <div className="flex flex-col" style={{ gap: "var(--space-8)" }}>
            <section>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "var(--space-4)" }}>Case Timeline</h1>
                <p className="max-w-2xl text-lg" style={{ color: "var(--color-slate-300)" }}>
                    A chronological record of events, highlighting the intersection of medical vulnerability and legal injustice.
                </p>
            </section>

            <div className="flex flex-col" style={{ gap: "var(--space-6)", position: "relative", paddingLeft: "var(--space-8)" }}>
                {/* Vertical Line */}
                <div style={{ position: "absolute", left: "11px", top: "10px", bottom: "10px", width: "2px", backgroundColor: "var(--border-subtle)" }} className="animate-draw-line" />

                {timelineEvents.map(event => (
                    <TimelineItem key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
}

function TimelineItem({ event }: { event: TimelineEvent }) {
    return (
        <div style={{ position: "relative" }} className="group">
            {/* Dot */}
            <div style={{
                position: "absolute",
                left: "-40px",
                top: "6px",
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                backgroundColor: "var(--bg-app)",
                border: "2px solid var(--color-neon-cyan)",
                boxShadow: "0 0 10px var(--color-neon-cyan-50)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1
            }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "var(--color-neon-cyan)" }} />
            </div>

            <div style={{
                backgroundColor: "var(--bg-card)",
                border: "var(--glass-border)",
                borderRadius: "12px",
                padding: "var(--space-6)",
                backdropFilter: "var(--glass-blur)",
                transition: "all var(--transition-fast)"
            }} className="hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,243,255,0.1)]">
                <div className="flex items-center justify-between" style={{ marginBottom: "var(--space-2)" }}>
                    <span style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        color: "var(--color-neon-cyan)",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        fontFamily: "var(--font-mono)"
                    }}>
                        <Calendar size={16} /> {event.date}
                    </span>
                    <span style={{
                        fontSize: "0.75rem",
                        padding: "2px 8px",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        borderRadius: "4px",
                        color: "var(--text-secondary)",
                        border: "1px solid rgba(255,255,255,0.1)"
                    }}>
                        {event.category}
                    </span>
                </div>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "var(--space-2)", fontFamily: "var(--font-sans)", fontWeight: 600 }}>{event.title}</h3>
                <p className="text-sm" style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>{event.summary}</p>
                {event.tags.length > 0 && (
                    <div className="flex" style={{ gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
                        {event.tags.map(tag => (
                            <span key={tag} style={{
                                fontSize: "0.75rem",
                                color: "var(--text-tertiary)",
                                border: "1px solid var(--glass-highlight)",
                                padding: "2px 8px",
                                borderRadius: "4px"
                            }}>
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
