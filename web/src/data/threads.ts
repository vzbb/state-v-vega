
export interface LegalThread {
    id: string;
    title: string;
    description: string;
    legalGrounds: string; // e.g., "8th Amendment Violation"
    relatedDocIds: string[];
    color: string;
}

export const threads: LegalThread[] = [
    {
        id: "thread-becker",
        title: "The Becker Contagion",
        description: "Systemic misidentification of Fugitive #1 (Foster) as 'Ed Becker' corrupted the entire evidentiary record, leading to a fraudulent prosecutorial theory.",
        legalGrounds: "Due Process Violation / Constructive Fraud",
        relatedDocIds: ["doc-1", "doc-2"],
        color: "#FF00FF"
    },
    {
        id: "thread-choice",
        title: "The Illusion of Choice",
        description: "Deconstructing the false narrative of 'opportunity to escape' by highlighting the escalating terror and physical overpowering Vega faced.",
        legalGrounds: "Duress / Coercion",
        relatedDocIds: ["doc-4"],
        color: "#00FFFF"
    },
    {
        id: "thread-disablement",
        title: "The Calculated Disablement",
        description: "Foster's violent ejection of Vega's walker was a surgical strike against his core vulnerability, psychologically cementing his helplessness.",
        legalGrounds: "Aggravated Coercion / ADA Violation",
        relatedDocIds: ["doc-6"],
        color: "#FF4400"
    },
    {
        id: "thread-price",
        title: "The Unconscionable Price",
        description: "Incarceration equates to a death sentence due to the 'silent' failure modes of the Repiphysis implant and lack of specialized monitoring.",
        legalGrounds: "8th Amendment (Cruel & Unusual Punishment)",
        relatedDocIds: ["doc-6"],
        color: "#FF0000"
    },
    {
        id: "thread-scapegoat",
        title: "The Scapegoat Gambit",
        description: "Foster and Allen calculatedly framed and sacrificed Vega to facilitate their own escape, exploiting his disability as a diversion.",
        legalGrounds: "Mitigating Factors / Third-Party Guilt",
        relatedDocIds: ["doc-1"],
        color: "#FFFF00"
    },
    {
        id: "thread-extraction",
        title: "The Coordinated Extraction?",
        description: "Investigating the statistical impossibility of the off-duty officer's presence and the 'catch and release' of multiple suspects (Allen/Foster).",
        legalGrounds: "Police Misconduct / Entrapment",
        relatedDocIds: ["doc-8"],
        color: "#00FF00"
    },
    {
        id: "thread-echo",
        title: "The Percival Echo",
        description: "Vega's vigorous prosecution serves as a deflection from the catastrophic LE failure that allowed Foster to kill Stacy Percival weeks later.",
        legalGrounds: "Selective Prosecution / Interest of Justice",
        relatedDocIds: ["doc-5"],
        color: "#9D00FF"
    }
];
