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
            <div className="flex sticky-filter" style={{ gap: "var(--space-2)", flexWrap: "wrap", marginInline: "calc(var(--space-4) * -1)", paddingInline: "var(--space-4)" }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className="btn-glass" // Assuming we might want a class, but keeping inline for now to match strict style
                        style={{
                            padding: "var(--space-2) var(--space-4)",
                            borderRadius: "9999px",
                            border: "1px solid",
                            borderColor: filter === cat ? "var(--color-neon-cyan)" : "var(--glass-border)",
                            backgroundColor: filter === cat ? "rgba(0, 243, 255, 0.1)" : "var(--bg-card)", // Added background for readability when sticky
                            color: filter === cat ? "var(--color-neon-cyan)" : "var(--text-secondary)",
                            fontWeight: 600,
                            fontFamily: "var(--font-mono)",
                            cursor: "pointer",
                            transition: "all var(--transition-fast)",
                            backdropFilter: "blur(12px)", // Strong blur for sticky
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            fontSize: "0.75rem",
                            boxShadow: filter === cat ? "0 0 10px var(--color-neon-cyan-20)" : "0 4px 6px rgba(0,0,0,0.1)"
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Masonry Grid */}
            <div className="masonry-grid">
                {filteredDocs.map(doc => (
                    <div key={doc.id} className="masonry-item">
                        <DocumentCard doc={doc} />
                    </div>
                ))}
            </div>
        </div>
    );
}

function DocumentCard({ doc }: { doc: Document }) {
    return (
        <div style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "12px",
            border: "var(--glass-border)",
            backdropFilter: "var(--glass-blur)",
            display: "flex",
            flexDirection: "column",
            transition: "all var(--transition-fast)"
        }} className="hover:border-neon-cyan group hover:shadow-[0_0_20px_rgba(0,243,255,0.1)]">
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
                        letterSpacing: "0.1em",
                        color: "var(--color-neon-cyan)",
                        fontFamily: "var(--font-mono)"
                    }}>
                        {doc.type}
                    </span>
                    <FileText size={20} style={{ color: "var(--text-secondary)" }} className="zoom-thumb" />
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)", lineHeight: "1.3", fontFamily: "var(--font-sans)", fontWeight: 600 }}>
                    {doc.title}
                </h3>
                <p className="text-sm" style={{ marginBottom: "var(--space-4)", color: "var(--text-secondary)" }}>
                    {doc.summaryShort}
                </p>
                <div style={{
                    backgroundColor: "rgba(0, 243, 255, 0.05)",
                    padding: "var(--space-3)",
                    borderRadius: "4px",
                    borderLeft: "2px solid var(--color-neon-cyan)"
                }}>
                    <p style={{ fontSize: "0.75rem", margin: 0, color: "var(--text-primary)" }}>
                        <strong style={{ color: "var(--color-neon-cyan)" }}>Why it matters:</strong> {doc.whyItMatters}
                    </p>
                </div>
            </div>

            <div style={{
                borderTop: "1px solid var(--glass-border)",
                padding: "var(--space-4)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "rgba(0,0,0,0.2)"
            }}>
                <div className="flex" style={{ gap: "var(--space-2)" }}>
                    {/* Tags could go here */}
                </div>
                <button style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-2)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                }} className="group-hover:text-neon-cyan transition-colors">
                    View Document <ArrowRight size={16} />
                </button>
            </div>
        </div>
    );
}

