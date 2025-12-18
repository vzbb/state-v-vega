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
        relatedTimelineEventIds: [],
        date: "2024-11-15"
    },
    {
        id: "doc-2",
        title: "Vega - Medical Hardship, Trauma, and Resilience",
        type: "Medical",
        summaryShort: "Detailed account of Michael Vega's medical history and the extreme hardships he faces.",
        whyItMatters: "Establishes the catastrophic risk of incarceration.",
        url: "/knowledge/Vega - Medical Hardship, Trauma, and Resilience.pdf",
        tags: ["Medical", "HighPriority"],
        relatedTimelineEventIds: [],
        date: "2024-10-01"
    },
    {
        id: "doc-3",
        title: "Vega Defense - Imprisonment Risks",
        type: "Analysis",
        summaryShort: "Expert analysis on the specific dangers imprisonment poses to a triple amputee.",
        whyItMatters: "Argues that prison is effectively a death sentence.",
        url: "/knowledge/Vega Defense - Imprisonment Risks.pdf",
        tags: ["Medical", "Legal"],
        relatedTimelineEventIds: [],
        date: "2024-10-10"
    },
    {
        id: "doc-4",
        title: "Motion to Emergency Stay",
        type: "Motion",
        summaryShort: "Legal motion requesting an immediate halt to proceedings or incarceration.",
        whyItMatters: "Critical for preventing immediate harm.",
        url: "/knowledge/motions/Motion_to_EmergencyStay.pdf",
        tags: ["Legal", "Urgent"],
        relatedTimelineEventIds: [],
        date: "2024-12-05"
    },
    {
        id: "doc-5",
        title: "Integrated Legal Analysis",
        type: "Analysis",
        summaryShort: "Comprehensive legal strategy integrating medical vulnerability with systemic injustice arguments (The Percival Echo).",
        whyItMatters: "Unifies the defense theory connecting Foster's release to Vega's prosecution.",
        url: "/knowledge/Vega Defense - Integrated Legal Analysis.pdf",
        tags: ["Legal", "Strategy", "Systemic"],
        relatedTimelineEventIds: [],
        date: "2024-11-20"
    },
    {
        id: "doc-6",
        title: "Vega - Medical Vulnerability Amplified",
        type: "Analysis",
        summaryShort: "Detailed institutional risk assessment highlighting the incompatibility of the Repiphysis implant with correctional facilities.",
        whyItMatters: "demonstrates that incarceration equates to a death sentence due to 'silent' failure modes and lack of specialized monitoring.",
        url: "/knowledge/Vega - Medical Vulnerability Amplified.pdf",
        tags: ["Medical", "Risk", "Implant", "Critical"],
        relatedTimelineEventIds: [],
        date: "2024-11-25"
    },
    {
        id: "doc-7",
        title: "Motion to Withdraw Plea",
        type: "Motion",
        summaryShort: "Pro Se motion to withdraw guilty plea citing coercion, 'hallway ultimatum', and ineffective assistance of counsel.",
        whyItMatters: "Critical attempt to reverse the conviction based on procedural and constitutional violations.",
        url: "/knowledge/motions/Motion_to_Withdraw_Plea (2).pdf",
        tags: ["Legal", "Motion", "Coercion", "Defense Failure"],
        relatedTimelineEventIds: ["legal-1", "legal-2"],
        date: "2025-01-15"
    },
    {
        id: "doc-8",
        title: "Exhibit A - Rejected Motions",
        type: "Motion",
        summaryShort: "Collection of critical motions (Dismissal, Compel, Duress) personally drafted by Vega but rejected by counsel as 'garbage' and never filed.",
        whyItMatters: "Evidence of the substantive defense strategy that was suppressed/abandoned, leading to the coerced plea.",
        url: "/knowledge/motions/EXHIBIT-A - RejectedMotions_Combined_09012025.pdf",
        tags: ["Legal", "Motion", "Rejected", "Defense Strategy", "Pro Se Draft"],
        relatedTimelineEventIds: ["legal-1"],
        date: "2025-09-01"
    }
];
