

import { Link } from "react-router-dom";
import { ArrowRight, AlertTriangle, FileText, Gavel } from "lucide-react";

export function CaseGlance() {
    return (
        <div className="flex flex-col" style={{ gap: "var(--space-12)" }}>
            {/* Hero Section */}
            <section style={{ maxWidth: "var(--max-width-text)" }}>
                <div style={{
                    display: "inline-block",
                    padding: "var(--space-1) var(--space-3)",
                    backgroundColor: "#7f1d1d",
                    color: "#fecaca",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    borderRadius: "9999px",
                    marginBottom: "var(--space-4)",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase"
                }}>
                    Injustice in Progress
                </div>
                <h1 style={{ fontSize: "3.5rem", lineHeight: "1.1", marginBottom: "var(--space-6)" }}>
                    Justice Denied: <br />
                    <span style={{ color: "var(--color-slate-400)" }}>The State v. Michael Vega</span>
                </h1>
                <p className="text-lg" style={{ color: "var(--color-slate-300)", marginBottom: "var(--space-8)" }}>
                    A triple-amputee hostage prosecuted while his trafficker walked free.
                    The system ignored duress, medical reality, and basic fairness.
                    Michael Vega now faces prison—a likely death sentence.
                </p>
                <div className="flex" style={{ gap: "var(--space-4)" }}>
                    <Link to="/story" className="button-primary" style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        backgroundColor: "var(--color-brand-blue)",
                        color: "white",
                        padding: "var(--space-3) var(--space-6)",
                        borderRadius: "4px",
                        fontWeight: 600
                    }}>
                        Read the Full Story <ArrowRight size={18} />
                    </Link>
                    <Link to="/evidence" style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-2)",
                        padding: "var(--space-3) var(--space-6)",
                        fontWeight: 600,
                        border: "1px solid var(--border-prominent)",
                        borderRadius: "4px",
                        color: "var(--text-primary)"
                    }}>
                        <FileText size={18} /> Review Evidence
                    </Link>
                </div>
            </section>

            {/* Key Facts Grid */}
            <section>
                <h2 style={{ fontSize: "1.5rem", marginBottom: "var(--space-6)" }}>Key Facts</h2>
                <div className="grid" style={{
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "var(--space-6)"
                }}>
                    {/* Fact 1 */}
                    <div style={{
                        backgroundColor: "var(--bg-card)",
                        padding: "var(--space-6)",
                        borderRadius: "8px",
                        border: "1px solid var(--border-subtle)"
                    }}>
                        <AlertTriangle size={24} style={{ color: "var(--color-accent-red)", marginBottom: "var(--space-3)" }} />
                        <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>Hostage under Duress</h3>
                        <p className="text-sm">
                            Vega was held at gunpoint by a known trafficker. Police reports confirm he was threatened with death if he didn't comply, yet prosecutors treated him as a willing accomplice.
                        </p>
                    </div>

                    {/* Fact 2 */}
                    <div style={{
                        backgroundColor: "var(--bg-card)",
                        padding: "var(--space-6)",
                        borderRadius: "8px",
                        border: "1px solid var(--border-subtle)"
                    }}>
                        <Gavel size={24} style={{ color: "var(--color-slate-400)", marginBottom: "var(--space-3)" }} />
                        <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>Selective Prosecution</h3>
                        <p className="text-sm">
                            The primary aggressor, "Ed Becker" (Foster), was released immediately and never charged, despite being the armed ringleader. Vega, the disabled driver, was charged with everything.
                        </p>
                    </div>

                    {/* Fact 3 */}
                    <div style={{
                        backgroundColor: "var(--bg-card)",
                        padding: "var(--space-6)",
                        borderRadius: "8px",
                        border: "1px solid var(--border-subtle)"
                    }}>
                        <div style={{ fontWeight: 700, fontSize: "1.5rem", color: "var(--color-slate-200)", marginBottom: "var(--space-3)" }}>
                            Health
                        </div>
                        <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>Catastrophic Risk</h3>
                        <p className="text-sm">
                            As a triple amputee with failing hardware, prison conditions would likely be fatal. The system has repeatedly ignored documented medical evidence of his fragility.
                        </p>
                    </div>
                </div>
            </section>

            {/* Video Section Placeholder */}
            <section style={{
                backgroundColor: "var(--bg-card)",
                padding: "var(--space-8)",
                borderRadius: "8px",
                textAlign: "center"
            }}>
                <h2 style={{ fontSize: "2rem", marginBottom: "var(--space-4)" }}>The Full Picture</h2>
                <div style={{
                    maxWidth: "800px",
                    marginInline: "auto",
                    aspectRatio: "16/9",
                    backgroundColor: "var(--color-slate-800)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "8px",
                    border: "1px solid var(--border-subtle)"
                }}>
                    <span style={{ color: "var(--color-slate-500)" }}>Video Placeholder (60-120s Explainer)</span>
                </div>
            </section>
        </div>
    );
}
