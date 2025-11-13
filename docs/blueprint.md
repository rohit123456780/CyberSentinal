# **App Name**: CyberSentinal

## Core Features:

- Dashboard Overview: Real-time KPIs and visuals: active incidents, alerts per severity, mean time to acknowledge (MTTA), and system health tiles (Wazuh, TheHive, Cortex).
- Active Alert Feed: Live streaming feed with server-push (Firestore / WebSocket) updates, sortable and filterable by time, severity, source, and status.
- Detailed Alert View: Full incident panel showing raw logs, enriched intelligence (VT/AbuseIP/MISP), timeline, analytic notes, and suggested playbook actions.
- Incident Status Management: Assign, tag, add notes, set SLA deadlines, escalate and update status (Open / Investigating / Mitigated / Resolved). Every action is auditable.
- Threat Intelligence Integration: On-demand enrichment from VirusTotal, AbuseIPDB, MISP, Shodan, plus automatic indicators-of-compromise (IoC) extraction.
- Automated Alert Triage (LLM): An LLM (Gemini or similar) scores incoming alerts by likely severity and confidence, produces a short summary, and suggests first-step remediation. Scores are visible to analysts and can be tuned or overridden.
- Playbooks & Orchestration Hooks: Buttons for automated responders (quarantine host, block IP), routed through TheHive / Cortex or Cloud Functions.
- Reporting & Exports: One-click incident summary PDFs, CSV exports of alerts, and scheduled executive reports.
- Role-Based Access: Admin / SOC Manager / Analyst / Auditor roles with scoped UI and API permissions.

## Style Guidelines:

- Primary (Cyber Green): `#32CD32` — success, active indicators, positive states.
- Background (Charcoal): `#222222` — main canvas for low eye strain.
- Accent (Critical Red): `#FF4500` — critical/high alerts and destructive actions.
- Surface / Panels: `#1A1A1A` (slightly darker than background for depth).
- Muted Text / Secondary: `#B3B3B3`
- Primary Text / Headline: `#E6E6E6`
- Info Accent: `#00B4FF` — informational badges and links.
- Warning / Amber: `#FFB86B` — medium severity prompts.
- Font family: `Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`
- Scale (desktop):

  - H1: `32px / 48px` (bold 700)

  - H2: `24px / 36px` (600)

  - Body: `16px / 24px` (400)

  - Small / UI: `13px / 20px` (400)
- Base spacing unit: `8px`.
- Container max width: `1280px` (centered).
- Left side nav: `72px` collapsed / `280px` expanded.
- Use 12-column grid for dashboards; widgets span 3/4/6/12 columns.
- Cards: subtle shadow `0 6px 20px rgba(0,0,0,0.6)` and 8px radius.
- Panels use `#1A1A1A` with 1px border `rgba(255,255,255,0.03)`.
- Micro-interactions: hover elevation on cards, subtle scaling on CTA.
- Transitions: 160ms ease-out for opening flyouts; 240ms ease for larger layout changes.
- Loading states: skeleton loaders for lists; inline spinner for actions.
- Critical confirmations: any destructive network action must prompt a modal requiring typed confirmation (e.g., type `BLOCK-IP`).