import type { Document } from "../types/schema";

export const documents: Document[] = [
    {
        id: "doc-1",
        title: "Threads - A Tapestry of Tragedy",
        type: "Narrative",
        summaryShort: "A comprehensive narrative overview of the tragic events leading to the current situation.",
        whyItMatters: "Provides the emotional and factual backbone of the defense's narrative.",
        url: "/knowledge/Threads - A Tapestry of Tragedy.pdf",
        tags: ["Narrative", "Core"],
        relatedTimelineEventIds: []
    },
    {
        id: "doc-2",
        title: "Vega - Medical Hardship, Trauma, and Resilience",
        type: "Medical",
        summaryShort: "Detailed account of Michael Vega's medical history and the extreme hardships he faces.",
        whyItMatters: "Establishes the catastrophic risk of incarceration.",
        url: "/knowledge/Vega - Medical Hardship, Trauma, and Resilience.pdf",
        tags: ["Medical", "HighPriority"],
        relatedTimelineEventIds: []
    },
    {
        id: "doc-3",
        title: "Vega Defense - Imprisonment Risks",
        type: "Analysis",
        summaryShort: "Expert analysis on the specific dangers imprisonment poses to a triple amputee.",
        whyItMatters: "Argues that prison is effectively a death sentence.",
        url: "/knowledge/Vega Defense - Imprisonment Risks.pdf",
        tags: ["Medical", "Legal"],
        relatedTimelineEventIds: []
    },
    {
        id: "doc-4",
        title: "Motion to Emergency Stay",
        type: "Motion",
        summaryShort: "Legal motion requesting an immediate halt to proceedings or incarceration.",
        whyItMatters: "Critical for preventing immediate harm.",
        url: "/knowledge/motions/Motion_to_EmergencyStay.pdf",
        tags: ["Legal", "Urgent"],
        relatedTimelineEventIds: []
    }
];
