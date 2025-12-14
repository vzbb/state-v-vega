
import { Activity, AlertOctagon, Ambulance, ClipboardList } from "lucide-react";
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
                            border: "1px solid var(--border-subtle)",
                            display: "flex",
                            alignItems: "center",
                            gap: "var(--space-3)"
                        }}>
                            <Activity size={20} style={{ color: "var(--color-brand-blue)" }} />
                            <span style={{ fontWeight: 500 }}>{condition}</span>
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
                                borderLeft: "2px solid var(--border-subtle)",
                                position: "relative"
                            }}>
                                {event.date && (
                                    <div style={{
                                        fontSize: "0.875rem",
                                        color: "var(--color-slate-400)",
                                        marginBottom: "var(--space-1)",
                                        fontFamily: "var(--font-mono)"
                                    }}>
                                        {event.date}
                                    </div>
                                )}
                                <p>{event.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 style={{ fontSize: "1.75rem", marginBottom: "var(--space-6)", color: "var(--color-accent-red)" }}>Systemic Neglect</h2>
                    <div className="flex flex-col" style={{ gap: "var(--space-4)" }}>
                        {medicalData.neglect.map((item, idx) => (
                            <div key={idx} style={{
                                backgroundColor: "rgba(185, 28, 28, 0.1)",
                                padding: "var(--space-4)",
                                borderRadius: "8px",
                                border: "1px solid rgba(185, 28, 28, 0.2)",
                                display: "flex",
                                gap: "var(--space-3)"
                            }}>
                                <AlertOctagon size={24} style={{ color: "var(--color-accent-red)", flexShrink: 0 }} />
                                <p style={{ color: "#fecaca" }}>{item}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
