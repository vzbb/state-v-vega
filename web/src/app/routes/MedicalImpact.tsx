
import { Activity, AlertOctagon } from "lucide-react";
import { medicalData } from "../../data/medical";

export function MedicalImpact() {
    return (
        <div className="flex flex-col" style={{ gap: "var(--space-8)" }}>
            <section>
                <div style={{
                    display: "inline-block",
                    padding: "var(--space-1) var(--space-3)",
                    backgroundColor: "#b91c1c",
                    color: "#fecaca",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    borderRadius: "9999px",
                    marginBottom: "var(--space-4)",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase"
                }}>
                    Critical Vulnerability
                </div>
                <h1 style={{ fontSize: "3rem", marginBottom: "var(--space-4)", lineHeight: 1.1 }}>
                    Medical Impact Analysis
                </h1>
                <p className="max-w-2xl text-lg" style={{ color: "var(--color-slate-300)" }}>
                    Michael Vega is a triple amputee dependent on specialized medical care. His incarceration has led to catastrophic health failures, documented neglect, and life-threatening complications.
                </p>
            </section>

            <section>
                <h2 style={{ fontSize: "1.75rem", marginBottom: "var(--space-6)" }}>Documented Conditions</h2>
                <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "var(--space-4)" }}>
                    {medicalData.conditions.map((condition, idx) => (
                        <div key={idx} style={{
                            backgroundColor: "var(--bg-card)",
                            padding: "var(--space-4)",
                            borderRadius: "8px",
                            border: "var(--glass-border)",
                            backdropFilter: "var(--glass-blur)",
                            display: "flex",
                            alignItems: "center",
                            gap: "var(--space-3)"
                        }}>
                            <Activity size={20} style={{ color: "var(--color-neon-magenta)" }} className="animate-heartbeat" />
                            <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>{condition}</span>
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)" }}>
                <section>
                    <h2 style={{ fontSize: "1.75rem", marginBottom: "var(--space-6)" }}>Timeline of Medical Decline</h2>
                    <div className="flex flex-col" style={{ gap: "var(--space-4)" }}>
                        {medicalData.events.map((event, idx) => (
                            <div key={idx} style={{
                                paddingLeft: "var(--space-4)",
                                borderLeft: "2px solid var(--color-neon-magenta-50)",
                                position: "relative"
                            }}>
                                <div style={{
                                    position: "absolute", left: "-5px", top: "0",
                                    width: "8px", height: "8px",
                                    borderRadius: "50%", background: "var(--color-neon-magenta)"
                                }} />
                                {event.date && (
                                    <div style={{
                                        fontSize: "0.875rem",
                                        color: "var(--color-neon-magenta)",
                                        marginBottom: "var(--space-1)",
                                        fontFamily: "var(--font-mono)"
                                    }}>
                                        {event.date}
                                    </div>
                                )}
                                <p style={{ color: "var(--text-secondary)" }}>{event.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 style={{ fontSize: "1.75rem", marginBottom: "var(--space-6)", color: "var(--color-accent-red)" }}>Systemic Neglect</h2>
                    <div className="flex flex-col" style={{ gap: "var(--space-4)" }}>
                        {medicalData.neglect.map((item, idx) => (
                            <div key={idx} style={{
                                backgroundColor: "rgba(220, 38, 38, 0.05)",
                                padding: "var(--space-4)",
                                borderRadius: "8px",
                                border: "1px solid rgba(220, 38, 38, 0.2)",
                                display: "flex",
                                gap: "var(--space-3)"
                            }}>
                                <AlertOctagon size={24} style={{ color: "#ef4444", flexShrink: 0 }} />
                                <p style={{ color: "#fca5a5" }}>{item}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
