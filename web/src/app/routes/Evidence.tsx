import { useState } from "react";
import { documents } from "../../data/documents";
import type { Document, DocumentType } from "../../types/schema";
import { FileText, ArrowRight } from "lucide-react";

export function Evidence() {
    const [filter, setFilter] = useState<DocumentType | "All">("All");

    const filteredDocs = filter === "All"
        ? documents
        : documents.filter(doc => doc.type === filter);

    const categories: (DocumentType | "All")[] = ["All", "Medical", "Motion", "Narrative", "Analysis"];

    return (
        <div className="flex flex-col" style={{ gap: "var(--space-8)" }}>
            <section>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "var(--space-4)" }}>Evidence & Documents</h1>
                <p className="max-w-2xl text-lg" style={{ color: "var(--color-slate-300)" }}>
                    Access the full factual record. Every claim is backed by primary source documents,
                    medical records, and legal filings.
                </p>
            </section>

            {/* Filter Bar */}
            <div className="flex" style={{ gap: "var(--space-2)", flexWrap: "wrap" }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        style={{
                            padding: "var(--space-2) var(--space-4)",
                            borderRadius: "9999px",
                            border: "1px solid",
                            borderColor: filter === cat ? "var(--color-brand-blue)" : "var(--border-subtle)",
                            backgroundColor: filter === cat ? "var(--color-brand-blue)" : "transparent",
                            color: filter === cat ? "white" : "var(--text-secondary)",
                            fontWeight: 500,
                            cursor: "pointer",
                            transition: "all var(--transition-fast)"
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid" style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                gap: "var(--space-6)"
            }}>
                {filteredDocs.map(doc => (
                    <DocumentCard key={doc.id} doc={doc} />
                ))}
            </div>
        </div>
    );
}

function DocumentCard({ doc }: { doc: Document }) {
    return (
        <div style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "8px",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            flexDirection: "column",
            transition: "border-color var(--transition-fast)"
        }} className="hover:border-slate-600">
            <div style={{ padding: "var(--space-6)", flex: 1 }}>
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "var(--space-3)"
                }}>
                    <span style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-brand-blue)"
                    }}>
                        {doc.type}
                    </span>
                    <FileText size={20} style={{ color: "var(--color-slate-500)" }} />
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)", lineHeight: "1.3" }}>
                    {doc.title}
                </h3>
                <p className="text-sm" style={{ marginBottom: "var(--space-4)" }}>
                    {doc.summaryShort}
                </p>
                <div style={{
                    backgroundColor: "rgba(59, 130, 246, 0.1)",
                    padding: "var(--space-3)",
                    borderRadius: "4px",
                    borderLeft: "2px solid var(--color-brand-blue)"
                }}>
                    <p style={{ fontSize: "0.75rem", margin: 0, color: "var(--color-slate-200)" }}>
                        <strong>Why it matters:</strong> {doc.whyItMatters}
                    </p>
                </div>
            </div>

            <div style={{
                borderTop: "1px solid var(--border-subtle)",
                padding: "var(--space-4)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <div className="flex" style={{ gap: "var(--space-2)" }}>
                    {/* Tags could go here */}
                </div>
                <button style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-2)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    background: "none",
                    border: "none",
                    cursor: "pointer"
                }}>
                    View Document <ArrowRight size={16} />
                </button>
            </div>
        </div>
    );
}

