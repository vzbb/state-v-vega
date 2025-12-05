### `ARCHITECTURE.md`

```markdown
# State v. Vega – Case Explorer  
**System Architecture (ARCHITECTURE.md)**

## 1. High-Level Architecture

The system is composed of:

1. **Frontend (Case Explorer SPA)**
   - React-based single-page application.
   - Deployed as static assets on Firebase Hosting.
   - Communicates with backend exclusively via HTTP(S) endpoints.

2. **Backend (External Services & Workflows)**
   - n8n/NAN workflows providing REST-like webhooks.
   - RAG pipeline using Gemini (and optionally other LLMs) for the Case Chatbot.
   - Integration with storage and vector databases.

3. **Data & Storage Layer**
   - Google Drive for source documents and derived artifacts.
   - Vector database (e.g., Qdrant) for embeddings and retrieval.
   - Optional relational or document database for structured case data (timeline, docs, etc.).

4. **Agentic Development & Maintenance**
   - Multiple instances of Gemini CLI and Codex CLI used as coding/content agents.
   - Agents operate on defined subtrees of the repo with narrow, role-specific prompts.

---

## 2. Frontend Architecture

### 2.1 Technology

- **Framework:** React (with Vite or similar bundler).
- **Language:** TypeScript preferred.
- **Styling:** Tailwind CSS or equivalent utility-first framework.
- **Build Target:** Static bundle deployed to Firebase Hosting.

### 2.2 Application Structure

```text
web/
  src/
    app/
      App.tsx           # root SPA component
      routes/           # top-level view components
        CaseGlance.tsx
        StoryMode.tsx
        TimelineView.tsx
        EvidenceView.tsx
        InjusticeDashboard.tsx
        ProView.tsx
        ChatView.tsx
    components/
      layout/
        Sidebar.tsx
        TopNav.tsx
        PageContainer.tsx
      common/
        Card.tsx
        Button.tsx
        ErrorState.tsx
        LoadingState.tsx
      widgets/
        TimelineWidget.tsx
        ArgumentMap.tsx
        RiskDashboard.tsx
        DocumentGallery.tsx
        IssueGrid.tsx
    data/
      api.ts            # HTTP wrappers for backend endpoints
      types.ts          # TypeScript types matching SPECS.md
    content/
      copy.ts           # static copy, labels, messages, tooltips
````

* Routing can be client-side only (e.g., React Router) since this is a static SPA.

### 2.3 Data Flow

* `data/api.ts` defines functions:

  * `getTimeline()`
  * `getDocuments()`
  * `getThreads()`
  * `getInjustices()`
  * `getMediaAssets()`
  * `postCaseChat(question, files)`
* Components call these data functions; responses are stored in local component or global state (lightweight state management; Redux or Zustand optional but not required initially).

---

## 3. Backend Architecture

### 3.1 Overview

Backend concerns are externalized to self-hosted or third-party services and are not implemented inside Firebase. The primary backend is a set of HTTP endpoints (e.g., n8n webhooks) that fulfill the contracts laid out in `SPECS.md`.

### 3.2 Logical Components

1. **Case Data Service**

   * Exposes read-only JSON for:

     * Timeline events.
     * Documents metadata.
     * Narrative threads.
     * Injustice issues.
     * Media assets.
   * Can be implemented as:

     * n8n workflows returning static or DB-backed JSON.
     * A small Node/Express microservice (optional).

2. **RAG Service (Case Chatbot)**

   * Ingests documents (from Google Drive or uploads).
   * Stores embeddings in a vector database.
   * On query:

     * Retrieves relevant chunks.
     * Calls Gemini (or other LLM) with strict system prompt.
     * Returns answer text plus optional citations.

3. **Document Ingestion & Derivation**

   * Watches Google Drive for new or updated documents.
   * Extracts text, segments it, and updates:

     * Document metadata (summaries, tags).
     * Vector database entries.
     * Any derived JSON structures (timeline events, narratives, injustices) where applicable.

### 3.3 n8n / Webhook Design

Example endpoints and responsibilities:

* `GET /webhook/case-timeline`

  * Returns `TimelineEvent[]`.
* `GET /webhook/case-docs`

  * Returns `Document[]`.
* `GET /webhook/case-threads`

  * Returns `NarrativeThread[]`.
* `GET /webhook/case-injustices`

  * Returns `InjusticeIssue[]`.
* `GET /webhook/case-media`

  * Returns `MediaAsset[]`.
* `POST /webhook/case-chat`

  * Accepts `question` + optional files.
  * Returns `ChatAnswer`.

These endpoints are fronted by a public base URL (e.g., via reverse proxy or Cloudflare tunnel). The frontend’s `API_BASE_URL` points to that base.

---

## 4. Data & Storage

### 4.1 Google Drive

**Usage:**

* Source of truth for:

  * Original PDFs (discovery, motions, transcripts, medical reports).
  * Derived artifacts:

    * Summaries.
    * Audio scripts.
    * Exported JSONs (if not stored elsewhere).

**Organization (example):**

```text
/state-v-vega/
  source_docs/
  derived/
    summaries/
    audio/
    video_scripts/
    json/
```

### 4.2 Vector Database

**Purpose:**

* Store chunked document embeddings for RAG.

**Requirements:**

* Efficient KNN search over text chunks.
* Metadata support for:

  * documentId
  * type
  * timestamp
  * themes/tags

**Example document schema:**

```json
{
  "id": "chunk-123",
  "documentId": "med-hardship",
  "text": "…",
  "embedding": [/* vector */],
  "metadata": {
    "sourceType": "Medical",
    "tags": ["MedicalRisk", "Amputation"],
    "page": 12,
    "offset": 345
  }
}
```

### 4.3 Optional Structured Database

If required, a small relational or document database can back:

* Timeline events.
* Document metadata.
* Narrative threads.
* Injustice issues.

n8n workflows can read from this DB and serve JSON through webhooks.

---

## 5. RAG Pipeline Architecture

### 5.1 Ingestion

1. Monitor Drive or receive uploads from frontend.
2. For each file:

   * Extract text (PDF parser / OCR if needed).
   * Split into chunks (by paragraph, section, or token length).
   * Generate embeddings using a chosen embedding model.
   * Upsert into vector DB.

### 5.2 Query Flow (Case Chatbot)

1. Frontend sends `question` (and optionally file uploads) to `/case-chat`.
2. Backend workflow:

   * If files present:

     * Ingest as described above.
   * Use vector DB:

     * Search for top-k relevant chunks by question embedding.
   * Construct LLM prompt:

     * System prompt: “You are a defense-focused assistant for State v. Vega…”
     * Context: selected chunks.
     * User question: raw question from frontend.
   * Call Gemini (or other LLM).
   * Parse response and map to `ChatAnswer`.
3. Return answer to frontend.

### 5.3 Safety & Grounding

* System prompt must instruct LLM:

  * Do not invent documents or events.
  * If context is insufficient, explicitly say the answer is unknown.
  * Provide references to the documents/snippets used.

---

## 6. Security & Privacy

* All backend endpoints should be HTTPS-only.
* For public endpoints:

  * Read-only case data is acceptable.
* For management / ingestion endpoints:

  * Restrict access (IP allowlist, API keys, or auth tokens).
* Ensure that no private/non-public PII beyond what is already part of public filings or explicitly authorized disclosures is exposed inadvertently.

No secrets (API keys, etc.) should be committed to the repo; use environment variables and secure secret managers.

---

## 7. Deployment & Environments

### 7.1 Frontend

* **Environment:** Firebase Hosting.

* **Build pipeline:**

  * `npm run build` → outputs to `web/dist` (or configured directory).
  * `firebase deploy --only hosting`.

* **Runtime config:**

  * API base URL set via environment-specific config (e.g., `.env.production` compiled into bundle).

### 7.2 Backend

* **n8n/NAN Instance:**

  * Hosted on existing server (e.g., x86 machine with Docker).
  * Exposed to internet via reverse proxy / Cloudflare tunnel.
  * Workflows version-controlled (export JSON into `n8n-workflows/` in repo).

* **Vector DB and other services:**

  * Hosted alongside n8n or on dedicated nodes.
  * Accessible only from backend components; not directly from frontend.

### 7.3 Environments

* **Development:**

  * Local React dev server.
  * n8n accessible via local or staging URL.
* **Staging (optional):**

  * Staging Firebase project.
  * Staging backend endpoints.
* **Production:**

  * Production Firebase project.
  * Hardened backend endpoints.

---

## 8. Agentic Development & Maintenance

### 8.1 Goals

* Use multiple LLM-based coding agents to:

  * Accelerate initial implementation.
  * Maintain and extend the codebase.
* Minimize context window waste by **sharding** responsibilities.

### 8.2 Agent Roles

Example roles:

* **Gemini UI Agent**

  * Scope: `web/src/app`, `web/src/components`.
  * Tasks: layout, styling, UI interactivity (no backend logic).

* **Gemini Backend Spec Agent**

  * Scope: `backend-spec/`, `n8n-workflows/`.
  * Tasks: define API contracts, update workflow descriptions and mapping docs.

* **Gemini Content Agent**

  * Scope: `web/src/content`, text portions of views.
  * Tasks: generate and maintain copy, tooltips, explainer text.

* **Codex Web Structure Agent**

  * Scope: `web/src/app`, routing, basic component skeletons.

* **Codex Visualization Agent**

  * Scope: `web/src/components/widgets/*`.
  * Tasks: implement timeline, argument map, dashboards.

* **Codex Test Agent**

  * Scope: test directories.
  * Tasks: generate unit and integration tests.

* **Codex Review/Refactor Agent**

  * Scope: full repo (read), selective write.
  * Tasks: review diffs, refactor for clarity/security/accessibility.

### 8.3 Operational Pattern

* Each agent runs in its own terminal or process with:

  * Narrow system prompt.
  * Scoped directory access.
* Development process:

  1. Update `SPECS.md` and `ARCHITECTURE.md` when requirements change.
  2. Launch agents with those docs as shared context.
  3. Agents modify files in their scope.
  4. Human-in-the-loop reviews diffs, merges via standard Git workflow.

---

## 9. Observability & Logging

* Frontend:

  * Basic error logging (console + optional lightweight telemetry).
  * User-visible error messages on failed API calls.

* Backend:

  * n8n logs for:

    * Incoming requests.
    * RAG queries (without sensitive content persisted unnecessarily).
    * Errors and exceptions.

* Optional:

  * Access logs to understand which surfaces are most used (e.g., Story Mode vs Deep Dive).

---

## 10. Future Extensions

* Multi-case capability (reuse architecture/spec for other cases).
* Localization and translation.
* Public campaign tooling (email/call scripts, petitions) integrated as separate modules.
* Advanced analytics: track what evidence objects are most frequently consulted by visitors (for advocate feedback loops).
