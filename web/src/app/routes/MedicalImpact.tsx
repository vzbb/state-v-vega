
import { AlertOctagon } from "lucide-react";
import { medicalData } from "../../data/medical";

export function MedicalImpact() {
    return (
        <div className="flex flex-col min-h-screen" style={{ gap: "var(--space-8)", paddingBottom: "var(--space-16)" }}>
            <section className="relative">
                {/* Background decorative elements */}
                <div style={{
                    position: "absolute",
                    top: "-20%",
                    left: "-10%",
                    width: "500px",
                    height: "500px",
                    background: "radial-gradient(circle, var(--color-neon-magenta-20) 0%, transparent 70%)",
                    filter: "blur(60px)",
                    zIndex: -1
                }} />

                <div className="animate-enter-3d" style={{ animationDelay: "100ms" }}>
                    <div className="animate-pulse-magenta" style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        padding: "var(--space-2) var(--space-4)",
                        backgroundColor: "rgba(185, 28, 28, 0.2)",
                        border: "var(--glass-border)",
                        color: "#fecaca",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        borderRadius: "9999px",
                        marginBottom: "var(--space-6)",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        backdropFilter: "var(--glass-blur)"
                    }}>
                        <AlertOctagon size={16} />
                        Critical Vulnerability
                    </div>
                </div>

                <h1 className="animate-enter-3d" style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    marginBottom: "var(--space-6)",
                    lineHeight: 1.1,
                    animationDelay: "200ms",
                    textShadow: "0 0 40px rgba(255, 0, 255, 0.3)"
                }}>
                    Medical Impact Analysis
                </h1>

                <p className="max-w-3xl text-lg animate-enter-3d" style={{
                    color: "var(--text-secondary)",
                    fontSize: "1.25rem",
                    lineHeight: "1.7",
                    animationDelay: "300ms",
                    borderLeft: "4px solid var(--color-neon-magenta)",
                    paddingLeft: "var(--space-6)"
                }}>
                    Michael Vega is a <strong style={{ color: "var(--text-primary)" }}>triple amputee</strong> dependent on specialized medical care.
                    His incarceration has led to <strong style={{ color: "var(--color-neon-magenta)" }}>catastrophic health failures</strong>,
                    documented neglect, and life-threatening complications.
                </p>
            </section>

            <div className="grid md:grid-cols-2 gap-8 animate-enter-3d" style={{ animationDelay: "500ms" }}>
                <section>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "var(--space-6)", color: "var(--color-neon-cyan)", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                        <span style={{ width: "24px", height: "2px", background: "currentColor" }}></span>
                        Confirmed Diagnoses
                    </h2>
                    <div className="flex flex-col gap-4">
                        {medicalData.currentConditions.map((condition, idx) => (
                            <div key={idx} className="expand-card group" style={{
                                backgroundColor: "var(--bg-card)",
                                padding: "var(--space-5)",
                                borderRadius: "var(--radius-lg)",
                                border: "var(--glass-border)",
                                boxShadow: "var(--shadow-glass-depth)",
                                backdropFilter: "var(--glass-blur)",
                                display: "flex",
                                alignItems: "center",
                                gap: "var(--space-4)",
                                cursor: "default"
                            }}>
                                <div style={{
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "50%",
                                    background: "var(--color-neon-cyan)",
                                    boxShadow: "0 0 10px var(--color-neon-cyan)"
                                }} />
                                <span style={{ fontWeight: 500, color: "var(--text-primary)", fontSize: "1.1rem" }}>{condition}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "var(--space-6)", color: "var(--color-neon-magenta)", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                        <span style={{ width: "24px", height: "2px", background: "currentColor" }}></span>
                        Incarceration Risks
                    </h2>
                    <div className="flex flex-col gap-4">
                        {medicalData.potentialRisks.map((risk, idx) => (
                            <div key={idx} className="expand-card group" style={{
                                backgroundColor: "rgba(50, 10, 50, 0.3)",
                                padding: "var(--space-5)",
                                borderRadius: "var(--radius-lg)",
                                border: "1px dashed rgba(255, 0, 255, 0.3)",
                                backdropFilter: "var(--glass-blur)",
                                display: "flex",
                                alignItems: "center",
                                gap: "var(--space-4)",
                                cursor: "default"
                            }}>
                                <div className="group-hover:text-neon-magenta transition-colors duration-300">
                                    <AlertOctagon size={20} style={{ color: "var(--color-neon-magenta)" }} />
                                </div>
                                <span style={{ fontWeight: 500, color: "var(--text-secondary)", fontSize: "1.1rem" }}>{risk}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="grid md:grid-cols-2 gap-12 pt-12">
                <section className="relative">
                    <h2 className="animate-enter-3d" style={{
                        fontSize: "1.75rem",
                        marginBottom: "var(--space-8)",
                        animationDelay: "600ms"
                    }}>Timeline of Medical Decline</h2>

                    <div className="flex flex-col animate-draw-line" style={{
                        gap: "var(--space-8)",
                        paddingLeft: "2px",
                        position: "relative"
                    }}>
                        {/* Vertical Line track */}
                        <div style={{
                            position: "absolute",
                            left: "0",
                            top: "0",
                            bottom: "0",
                            width: "2px",
                            background: "linear-gradient(to bottom, var(--color-neon-magenta) 0%, transparent 100%)",
                            opacity: 0.3
                        }} />

                        {medicalData.events.map((event, idx) => (
                            <div key={idx} className="animate-enter-3d" style={{
                                paddingLeft: "var(--space-6)",
                                position: "relative",
                                animationDelay: `${700 + (idx * 100)}ms`
                            }}>
                                {/* Timeline Dot */}
                                <div className="animate-float-slow" style={{
                                    position: "absolute",
                                    left: "-4px",
                                    top: "6px",
                                    width: "10px",
                                    height: "10px",
                                    borderRadius: "50%",
                                    background: "var(--color-neon-magenta)",
                                    boxShadow: "0 0 15px var(--color-neon-magenta)"
                                }} />

                                {event.date && (
                                    <div style={{
                                        fontSize: "0.875rem",
                                        color: "var(--color-neon-magenta)",
                                        marginBottom: "var(--space-2)",
                                        fontFamily: "var(--font-mono)",
                                        fontWeight: 700,
                                        letterSpacing: "0.05em"
                                    }}>
                                        {event.date}
                                    </div>
                                )}
                                <p style={{
                                    color: "var(--text-secondary)",
                                    lineHeight: 1.6,
                                    fontSize: "1.05rem"
                                }}>{event.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="animate-enter-3d" style={{
                        fontSize: "1.75rem",
                        marginBottom: "var(--space-8)",
                        color: "var(--color-accent-red)",
                        animationDelay: "800ms",
                        textShadow: "0 0 20px rgba(220, 38, 38, 0.4)"
                    }}>Systemic Neglect</h2>
                    <div className="flex flex-col" style={{ gap: "var(--space-4)" }}>
                        {medicalData.neglect.map((item, idx) => (
                            <div key={idx} className="group animate-enter-3d" style={{
                                backgroundColor: "rgba(100, 20, 20, 0.2)",
                                padding: "var(--space-5)",
                                borderRadius: "var(--radius-lg)",
                                border: "1px solid rgba(220, 38, 38, 0.3)",
                                backdropFilter: "var(--glass-blur)",
                                display: "flex",
                                gap: "var(--space-4)",
                                animationDelay: `${900 + (idx * 100)}ms`,
                                transition: "all 0.3s ease"
                            }}>
                                <div style={{
                                    paddingTop: "2px",
                                    color: "#ef4444",
                                    filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.4))"
                                }}>
                                    <AlertOctagon size={24} style={{ flexShrink: 0 }} />
                                </div>
                                <p style={{
                                    color: "var(--text-secondary)",
                                    fontSize: "1.1rem",
                                    lineHeight: 1.6
                                }}>{item}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
