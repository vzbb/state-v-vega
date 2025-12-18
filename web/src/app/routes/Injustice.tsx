import { AlertTriangle, UserX, ShieldAlert, HeartPulse, Gavel } from "lucide-react";
import { injusticeData } from "../../data/injustice"; // Import generated data

function getIconForRelevance(relevance: string) {
    const lower = relevance.toLowerCase();
    if (lower.includes("medical") || lower.includes("health")) return <HeartPulse size={32} style={{ color: "var(--color-accent-red)" }} />;
    if (lower.includes("police") || lower.includes("officer")) return <ShieldAlert size={32} style={{ color: "var(--color-slate-400)" }} />;
    if (lower.includes("defense") || lower.includes("counsel")) return <UserX size={32} style={{ color: "var(--color-accent-red)" }} />;
    if (lower.includes("prosecutor") || lower.includes("plea")) return <Gavel size={32} style={{ color: "var(--color-slate-400)" }} />;
    return <AlertTriangle size={32} style={{ color: "var(--color-slate-400)" }} />;
}

export function Injustice() {
    return (
        <div className="flex flex-col" style={{ gap: "var(--space-8)" }}>
            <section>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "var(--space-4)" }}>Systemic Injustice</h1>
                <p className="max-w-2xl text-lg" style={{ color: "var(--color-slate-300)" }}>
                    This is not just a tragedy; it is a failure of the system at every level—police, prosecution, and defense.
                </p>
            </section>

            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-6)" }}>
                {injusticeData.map((issue) => (
                    <InjusticeCard
                        key={issue.id}
                        icon={getIconForRelevance(issue.legalRelevance + issue.title)}
                        title={issue.title}
                        claim={issue.claim}
                        relevance={issue.legalRelevance} // Display type as relevance for now
                    />
                ))}
            </div>
        </div>
    );
}

function InjusticeCard({ icon, title, claim, relevance }: { icon: React.ReactNode, title: string, claim: string, relevance: string }) {
    return (
        <div style={{
            backgroundColor: "var(--bg-card)",
            padding: "var(--space-6)",
            borderRadius: "12px",
            border: "var(--glass-border)",
            backdropFilter: "var(--glass-blur)",
            transition: "all var(--transition-fast)"
        }} className="hover:border-neon-magenta group hover:shadow-[0_0_15px_rgba(255,0,255,0.15)] expand-card">
            <div style={{ marginBottom: "var(--space-4)", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                <div style={{ padding: "8px", background: "rgba(255,255,255,0.05)", borderRadius: "8px" }}>
                    {icon}
                </div>
                <h3 style={{ fontSize: "1.25rem", fontFamily: "var(--font-mono)", fontWeight: 600 }}>{title}</h3>
            </div>
            <p style={{ marginBottom: "var(--space-4)", color: "var(--text-secondary)", lineHeight: "1.6" }}>{claim}</p>

            <div style={{
                borderTop: "1px solid var(--glass-border)",
                paddingTop: "var(--space-4)",
                fontSize: "0.75rem",
                color: "var(--text-tertiary)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <span style={{ textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700, color: "var(--text-secondary)" }}>
                    Legal Fault
                </span>
                <span style={{ color: "var(--color-neon-magenta)" }}>{relevance}</span>
            </div>
            {/* Confidence / Systemic Indicator */}
            {
                title.includes("Systemic Cover-Up") && (
                    <div style={{
                        marginTop: "var(--space-3)",
                        padding: "4px 8px",
                        background: "rgba(255, 0, 0, 0.2)",
                        border: "1px solid red",
                        color: "#fecaca",
                        fontSize: "0.7rem",
                        borderRadius: "4px",
                        textAlign: "center",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em"
                    }}>
                        High Confidence: Systemic Root Cause
                    </div>
                )
            }
        </div >
    );
}
