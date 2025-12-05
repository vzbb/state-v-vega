### `SPEC.md`

````markdown
# State v. Vega – Case Explorer  
**Product Specification (SPECS.md)**

## 1. Overview

The State v. Vega Case Explorer is a single-page web application designed to present the full nuance, factual record, and systemic injustices in the criminal prosecution of Michael Vega, a medically fragile, triple-amputee defendant.  

The site must make it immediately obvious that:

- Vega was effectively a hostage under duress during the incident.
- The primary aggressor (a known trafficker) walked free.
- Incarceration poses extreme medical risk.
- There are serious issues in police conduct, prosecution choices, and defense counsel behavior.

The app is:

- **Static-hosted** (Firebase Hosting).
- **Backend-agnostic**, using HTTP calls to webhooks/APIs (primarily n8n/NAN webhooks) for data and RAG.
- **Agent-friendly**: designed to be maintainable and extensible by multiple automated coding/content agents.

---

## 2. Target Users & Primary Goals

### 2.1 User Types

1. **Civil Rights / Impact Litigation Attorneys**
   - Needs: fast understanding of stakes, injustices, and legal theories; quick access to motion bank and evidence.
2. **Journalists / Media**
   - Needs: clear storyline, visualizations, verifiable documents, quotable facts.
3. **Civil Rights Organizations / Advocacy Groups**
   - Needs: concise narrative, injustice summary, tools for campaign/pressure, contact pathways.
4. **Interested Public / Supporters**
   - Needs: accessible explanation, emotional clarity, simple calls-to-action.
5. **Legal Professionals Involved in the Case (PDs, private counsel, court staff)**
   - Needs: structured evidence overview, timelines, legal argument maps, downloadable packet.

### 2.2 Core Goals

- Convey the core injustice within 60–90 seconds of landing.
- Allow a motivated reader to understand the full factual and legal picture in 10–15 minutes.
- Provide structured access to the actual documents and transcripts.
- Present a defensible, non-hyperbolic narrative grounded in evidence.
- Enable a RAG-based chatbot to answer precise questions using the curated case corpus.

---

## 3. Core UX Surfaces

The SPA provides the following main surfaces:

1. **Case at a Glance (Landing)**
2. **Story Mode (Scrollytelling Narrative)**
3. **Interactive Timeline**
4. **Evidence & Documents Explorer**
5. **Injustice Dashboard**
6. **Deep Dive / Professional View**
7. **Case Chatbot (RAG)**

Each surface is accessible via global navigation and deep-linkable via URL fragment/hash or query parameter.

---

## 4. Detailed Feature Requirements

### 4.1 Case at a Glance

**Purpose:** Convey the essence of the injustice in under 90 seconds.

**Content:**
- Headline and subheadline summarizing:
  - Vega’s disability and medical fragility.
  - Hostage/duress nature of the incident.
  - Prosecutorial asymmetry (hostage prosecuted, aggressor free).
- 3–5 “Key Facts” tiles, e.g.:
  - Medical condition (triple amputee, failed hip hardware).
  - Duress context (armed trafficker, credible threats).
  - Selective prosecution (Foster vs Vega).
  - Stacy Percival’s death (laced heroin, post-incident).
- Short explainer video (60–120 seconds) with captions.
- Buttons:
  - “View the Full Story”
  - “Review the Evidence”

### 4.2 Story Mode (Scrollytelling)

**Purpose:** Guided, narrative walkthrough of the case.

**Structure:**
- Sequential chapters:
  1. Before the Night (medical history & baseline)
  2. The Night of the Incident (duress, occupants, pursuit)
  3. Aftermath (charges vs non-charges)
  4. Discovery & Contradictions (misidentifications, inconsistent reports)
  5. Medical Reality vs Jail (risk breakdown)
  6. System Behavior (PD conduct, probation pressure)
  7. Stacy Percival’s Death (context & consequences)
  8. Current Status & Needed Relief

**Behavior:**
- Scroll-driven transitions; each chapter in its own section.
- Text overlay plus simple visual aids (maps, diagrams, infographics).
- Each key claim must be backed by at least one linked evidence item (document, transcript, report).

### 4.3 Interactive Timeline

**Purpose:** Chronological clarity across medical, legal, and incident-related events.

**Features:**
- Timeline events with:
  - `date`
  - `title`
  - `category` (Medical / Incident / Police / Prosecution / Defense / Probation / External Harm)
  - `summary`
  - `tags` (Duress, Medical Risk, Selective Prosecution, etc.)
- Filters by category and theme.
- Clicking an event:
  - Expands to show more detail.
  - Lists linked documents/snippets (with link-outs to Evidence & Documents view).

### 4.4 Evidence & Documents Explorer

**Purpose:** Structured access to the actual case materials.

**Features:**
- Document cards with:
  - Title
  - Type (Medical, Motion, Transcript, Narrative, Report, etc.)
  - Short summary (2–3 sentences, layperson friendly)
  - “Why this matters” (1 sentence)
  - Links:
    - “1-minute overview” (text or audio)
    - “5-minute summary”
    - “View/download full document”
- For major documents, provide specialized views:
  - **Medical Hardship doc:** body diagram + medical timeline.
  - **Imprisonment Risks memo:** risk dashboard.
  - **Integrated Legal Analysis:** argument map visualization.
  - **Comprehensive Defense Motions:** motion gallery with lawyer vs layperson toggles.
  - **Interviews / Transcripts:** transcript viewer with key quotes and tags.

### 4.5 Injustice Dashboard

**Purpose:** Concentrated view of the major systemic failures.

**Features:**
- “Issue cards” for each core injustice:
  - Misidentification of Foster (“Ed Becker”).
  - Trafficker walking free vs disabled hostage prosecuted.
  - Death of Stacy Percival.
  - Public defender misconduct / coercive behavior.
  - Medical risk being ignored.
- Each card shows:
  - Claim (plain language).
  - Supporting evidence references (timeline events + documents).
  - Legal relevance (brief explanation).

### 4.6 Deep Dive / Professional View

**Purpose:** One-stop shop for professionals (lawyers, orgs, journalists).

**Features:**
- Downloadable packet:
  - Case brief (2–3 pages).
  - Full motion bank.
  - Key PDFs.
  - Timeline export (JSON).
- Short sections tailored by persona:
  - “I am a civil rights org”
  - “I am a journalist”
  - “I am a lawyer”
- Clear call-to-action and contact / follow-up options.

### 4.7 Case Chatbot (RAG)

**Purpose:** Answer detailed questions using only the case corpus.

**Features:**
- File upload area (PDF, TXT, DOCX; multiple files).
- Text input for questions.
- Chat history view.
- Response display with:
  - Answer text.
  - Optionally, short list of cited document chunks (titles + snippet references).

**Constraints:**
- Chatbot must be RAG-based:
  - Uses vector search over curated case documents.
  - Must not hallucinate facts beyond the supplied corpus.
- If information is not present:
  - Chatbot must say so explicitly and (optionally) suggest which documents to review.

---

## 5. Data Model Specifications

All data models are designed to be JSON-serializable and served over HTTP.

### 5.1 TimelineEvent

```ts
type TimelineCategory =
  | "Medical"
  | "Incident"
  | "Police"
  | "Prosecution"
  | "Defense"
  | "Probation"
  | "ExternalHarm";

type TimelineEvent = {
  id: string;
  date: string;          // ISO 8601 date
  title: string;
  category: TimelineCategory;
  summary: string;
  tags: string[];        // e.g. ["Duress", "MedicalRisk"]
  relatedDocumentIds: string[];
};
````

### 5.2 Document

```ts
type DocumentType =
  | "Medical"
  | "Motion"
  | "Transcript"
  | "Narrative"
  | "Report"
  | "Analysis"
  | "Other";

type Document = {
  id: string;
  title: string;
  type: DocumentType;
  summaryShort: string;         // 1–2 sentences
  summaryLong?: string;         // optional extended summary
  whyItMatters: string;         // 1 sentence
  url: string;                  // view/download link
  mediaPreviewUrl?: string;     // thumbnail or preview asset
  tags: string[];               // e.g. ["Medical", "HighPriority"]
  relatedTimelineEventIds: string[];
};
```

### 5.3 NarrativeThread

```ts
type NarrativeThread = {
  id: string;
  title: string;         // e.g. "The Unconscionable Choice"
  legalFraming: string;  // legal-technical explanation
  plainLanguage: string; // layperson explanation
  relatedDocumentIds: string[];
  relatedTimelineEventIds: string[];
};
```

### 5.4 InjusticeIssue

```ts
type InjusticeIssue = {
  id: string;
  title: string;              // e.g. "Trafficker Walks, Hostage Prosecuted"
  claim: string;              // plain-language description
  legalRelevance: string;     // due process / equal protection / etc.
  impactSummary: string;      // why this matters in this case
  relatedDocumentIds: string[];
  relatedTimelineEventIds: string[];
};
```

### 5.5 MediaAsset

```ts
type MediaType = "Audio" | "Video" | "Image";

type MediaAsset = {
  id: string;
  type: MediaType;
  title: string;
  description: string;
  url: string;
  transcriptUrl?: string;     // for audio/video
  relatedDocumentIds: string[];
  relatedNarrativeIds: string[];
};
```

### 5.6 Chat Request/Response

```ts
type ChatQuestion = {
  question: string;
  // frontend will send files via multipart/form-data, not here
};

type ChatAnswer = {
  answer: string;
  citations?: Array<{
    documentId: string;
    snippet: string;
  }>;
};
```

---

## 6. API Contracts (Frontend Expectations)

All endpoints are HTTP-based and may be implemented via n8n webhooks or any HTTP-compatible backend. Base URL is configurable via environment variable.

### 6.1 GET /case-timeline

* **Method:** GET
* **Response:** `TimelineEvent[]`

### 6.2 GET /case-docs

* **Method:** GET
* **Response:** `Document[]`

### 6.3 GET /case-threads

* **Method:** GET
* **Response:** `NarrativeThread[]`

### 6.4 GET /case-injustices

* **Method:** GET
* **Response:** `InjusticeIssue[]`

### 6.5 GET /case-media

* **Method:** GET
* **Response:** `MediaAsset[]`

### 6.6 POST /case-chat

* **Method:** POST
* **Content-Type:** `multipart/form-data`
* **Fields:**

  * `question`: string (required)
  * `files`: file[] (optional)
* **Response:** `ChatAnswer`

---

## 7. Non-Functional Requirements

### 7.1 Accessibility

* WCAG-informed design:

  * Keyboard navigation for all interactive elements.
  * Sufficient color contrast.
  * Alt text for all informative images.
  * Captions and/or transcripts for all audio and video.
* Avoid excessive animation; allow reduced-motion preference.

### 7.2 Performance

* SPA served via Firebase Hosting.
* Reasonable load times on mid-range mobile devices:

  * Initial bundle kept as lean as feasible.
  * Lazy-load heavy visualizations and media.

### 7.3 Reliability & Resilience

* Frontend should degrade gracefully when backend endpoints fail:

  * Show clear error messages.
  * Allow partial functionality (e.g. static Story Mode still works without chat).

### 7.4 Legal & Ethical Constraints

* All presented facts must be grounded in actual documents/transcripts.
* Where uncertainty exists, it must be clearly indicated.
* Chatbot must not speculate beyond corpus; should clearly separate:

  * Document-extracted statements.
  * Inferences/hypotheses (if any are allowed at all).

---

## 8. Content & Tone Guidelines

* Third-person narration when describing events (no first-person).
* Neutral, precise wording; avoid inflammatory or hyperbolic language.
* When describing harm and risk, be concrete and clinically accurate.
* Provide both:

  * Legal framing (for professionals).
  * Plain-language explanation (for lay readers).

---

## 9. Internationalization & Future Extensions (Nice-to-Have)

* Initial version: English-only.
* Structure content so that translation/localization can be added later if needed.
* Design data models to support additional cases in the future (multi-case capability) without breaking the Vega instance.
