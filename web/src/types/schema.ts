export type TimelineCategory =
    | "Medical"
    | "Incident"
    | "Police"
    | "Prosecution"
    | "Defense"
    | "Probation"
    | "ExternalHarm";

export type TimelineEvent = {
    id: string;
    date: string;          // ISO 8601 date
    title: string;
    category: TimelineCategory;
    summary: string;
    tags: string[];        // e.g. ["Duress", "MedicalRisk"]
    relatedDocumentIds: string[];
};

export type DocumentType =
    | "Medical"
    | "Motion"
    | "Transcript"
    | "Narrative"
    | "Report"
    | "Analysis"
    | "Other";

export type Document = {
    id: string;
    title: string;
    type: DocumentType;
    summaryShort: string;         // 1–2 sentences
    summaryLong?: string;         // optional extended summary
    whyItMatters: string;         // 1 sentence
    url: string;                  // view/download link
    mediaPreviewUrl?: string;     // thumbnail or preview asset
    tags: string[];               // e.g. ["Medical", "HighPriority"]
    date?: string;                // e.g. "2024-10-15"
    relatedTimelineEventIds: string[];
};

export type InjusticeIssue = {
    id: string;
    title: string;
    claim: string;
    legalRelevance: string;
    impactSummary: string;
    relatedDocumentIds?: string[];
    relatedTimelineEventIds: string[];
    confidenceLevel?: 'Proven' | 'High' | 'Medium' | 'Speculative';
    isSystemicFailure?: boolean;
};

export type MedicalData = {
    currentConditions: string[]; // Confirmed diagnoses
    potentialRisks: string[];   // Risks aggravated by incarceration
    events: { date?: string; description: string }[];
    neglect: string[];
};
