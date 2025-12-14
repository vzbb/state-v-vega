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
            borderRadius: "8px",
            border: "1px solid var(--border-subtle)"
        }}>
            <div style={{ marginBottom: "var(--space-4)" }}>{icon}</div>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>{title}</h3>
            <p style={{ marginBottom: "var(--space-4)" }}>{claim}</p>
            <div style={{
                borderTop: "1px solid var(--border-subtle)",
                paddingTop: "var(--space-4)",
                fontSize: "0.875rem",
                color: "var(--text-secondary)"
            }}>
                <strong>Legal Relevance:</strong> {relevance}
            </div>
        </div>
    );
}
