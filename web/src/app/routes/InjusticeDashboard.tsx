
import { AlertTriangle, ShieldAlert, Scale } from "lucide-react";
import { injusticeData } from "../../data/injustice";
import type { InjusticeIssue } from "../../types/schema";

export function InjusticeDashboard() {
    return (
        <div className="flex flex-col min-h-screen" style={{ gap: "var(--space-8)", paddingBottom: "var(--space-16)" }}>
            <section className="relative">
                {/* Background decorative element */}
                <div style={{
                    position: "absolute",
                    top: "-10%",
                    right: "-5%",
                    width: "600px",
                    height: "600px",
                    background: "radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 70%)",
                    filter: "blur(80px)",
                    zIndex: -1
                }} />

                <div className="animate-enter-3d" style={{ animationDelay: "100ms" }}>
                    <div style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        padding: "var(--space-2) var(--space-4)",
                        backgroundColor: "rgba(220, 38, 38, 0.2)",
                        border: "1px solid rgba(220, 38, 38, 0.3)",
                        color: "#fecaca",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        borderRadius: "9999px",
                        marginBottom: "var(--space-6)",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        backdropFilter: "var(--glass-blur)"
                    }}>
                        <ShieldAlert size={16} />
                        Systemic Failures
                    </div>
                </div>

                <h1 className="animate-enter-3d" style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    marginBottom: "var(--space-6)",
                    lineHeight: 1.1,
                    animationDelay: "200ms",
                    textShadow: "0 0 40px rgba(220, 38, 38, 0.3)"
                }}>
                    Injustice Dashboard
                </h1>

                <p className="max-w-3xl text-lg animate-enter-3d" style={{
                    color: "var(--text-secondary)",
                    fontSize: "1.25rem",
                    lineHeight: "1.7",
                    animationDelay: "300ms",
                    borderLeft: "4px solid var(--color-accent-red, #ef4444)",
                    paddingLeft: "var(--space-6)"
                }}>
                    A comprehensive breakdown of the structural failures, legal omissions, and procedural violations that characterize
                    <strong style={{ color: "var(--text-primary)" }}> State v. Vega</strong>.
                </p>
            </section>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-enter-3d" style={{ animationDelay: "500ms" }}>
                {injusticeData.map((issue, idx) => (
                    <IssueCard key={issue.id} issue={issue} index={idx} />
                ))}
            </div>
        </div>
    );
}

function IssueCard({ issue, index }: { issue: InjusticeIssue; index: number }) {
    const isSystemic = issue.isSystemicFailure;

    return (
        <div className="group expand-card" style={{
            backgroundColor: isSystemic ? "rgba(40, 0, 0, 0.4)" : "var(--bg-card)",
            padding: "var(--space-6)",
            borderRadius: "var(--radius-lg)",
            border: isSystemic ? "1px solid rgba(220, 38, 38, 0.4)" : "var(--glass-border)",
            backdropFilter: "var(--glass-blur)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-4)",
            position: "relative",
            animationDelay: `${600 + (index * 100)}ms`,
            opacity: 0,
            animation: "fadeIn3D 0.6s ease-out forwards"
        }}>
            {isSystemic && (
                <div style={{
                    position: "absolute",
                    top: "var(--space-4)",
                    right: "var(--space-4)",
                    color: "#ef4444",
                    opacity: 0.8
                }}>
                    <AlertTriangle size={20} />
                </div>
            )}

            <div>
                <span style={{
                    fontSize: "0.75rem",
                    color: isSystemic ? "#fca5a5" : "var(--color-neon-cyan)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    fontWeight: 700,
                    marginBottom: "var(--space-2)",
                    display: "block"
                }}>
                    {issue.legalRelevance}
                </span>
                <h3 style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: "var(--text-primary)"
                }}>
                    {issue.title}
                </h3>
            </div>

            <p style={{
                color: "var(--text-secondary)",
                fontSize: "0.95rem",
                lineHeight: 1.6,
                flex: 1
            }}>
                {issue.claim}
            </p>

            <div style={{
                paddingTop: "var(--space-4)",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                marginTop: "auto",
                fontSize: "0.85rem",
                color: "var(--text-tertiary)",
                display: "flex",
                alignItems: "center",
                gap: "var(--space-2)"
            }}>
                <Scale size={14} />
                <span>{issue.impactSummary}</span>
            </div>

            {/* Hover glow effect */}
            <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: "var(--radius-lg)",
                boxShadow: isSystemic ? "0 0 20px rgba(220, 38, 38, 0.1)" : "0 0 20px rgba(0, 243, 255, 0.05)",
                opacity: 0,
                transition: "opacity 0.3s ease",
                pointerEvents: "none"
            }} className="group-hover:opacity-100" />
        </div>
    );
}
