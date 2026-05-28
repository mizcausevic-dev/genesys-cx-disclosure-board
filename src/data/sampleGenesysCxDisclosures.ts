// SPDX-License-Identifier: AGPL-3.0-or-later

import type { GenesysCxDisclosureExport } from "../types.js";

export const sampleGenesysCxDisclosurePayload: GenesysCxDisclosureExport = {
  programs: [
    {
      id: "GCX-1042",
      journey: "Claims intake voice assistant",
      queue: "Auto Claims Triage",
      platform: "Genesys Cloud CX",
      owner: "CX Governance",
      status: "AT_RISK",
      workflowHealthy: false,
      daysToLaunch: 2,
      packet: "Bot disclosure and escalation packet",
      excerpt: "Launch review found missing voice bot notice proof and incomplete supervisor handoff attestation.",
      nextAction: "Route the disclosure packet and escalation attestation before the CX release council review."
    },
    {
      id: "GCX-2077",
      journey: "Premium-card service concierge",
      queue: "Priority Service",
      platform: "Genesys Cloud CX",
      owner: "Operations Readiness",
      status: "ON_TRACK",
      workflowHealthy: true,
      daysToLaunch: 5,
      packet: "Consent and queue attestation packet",
      excerpt: "Consent packet is complete; only release-ops acknowledgment is pending.",
      nextAction: "Keep the packet ready and hold for release signoff."
    },
    {
      id: "GCX-3109",
      journey: "Utility outage IVR modernization",
      queue: "Storm Response Queue",
      platform: "Genesys Engage",
      owner: "Digital Service Assurance",
      status: "AT_RISK",
      workflowHealthy: false,
      daysToLaunch: 1,
      packet: "Consent, routing, and fallback packet",
      excerpt: "Disclosure reopened after fallback path drift and stale consent evidence across the outage queue.",
      nextAction: "Repair the fallback chronology and finalize consent proof for the high-volume route."
    }
  ],
  packets: [
    {
      id: "PKT-001",
      programId: "GCX-1042",
      journey: "Claims intake voice assistant",
      queue: "Auto Claims Triage",
      platform: "Genesys Cloud CX",
      owner: "CX Governance",
      domain: "BOT",
      kind: "Disclosure",
      severity: "high",
      status: "OPEN",
      scope: "Bot disclosure review",
      principal: "Voice notice packet",
      message: "Bot disclosure packet is still missing the final spoken notice proof referenced in the release review.",
      openedAt: "2026-05-24T08:00:00Z",
      dueAt: "2026-05-30T18:00:00Z"
    },
    {
      id: "PKT-002",
      programId: "GCX-1042",
      journey: "Claims intake voice assistant",
      queue: "Auto Claims Triage",
      platform: "Genesys Cloud CX",
      owner: "Supervisor Tooling",
      domain: "QUEUE",
      kind: "Routing",
      severity: "medium",
      status: "OPEN",
      scope: "Escalation handoff review",
      principal: "Supervisor handoff attestation",
      message: "Queue handoff packet does not yet reconcile the escalation trigger and live-agent fallback path.",
      openedAt: "2026-05-26T12:00:00Z",
      dueAt: "2026-05-30T18:00:00Z"
    },
    {
      id: "PKT-003",
      programId: "GCX-3109",
      journey: "Utility outage IVR modernization",
      queue: "Storm Response Queue",
      platform: "Genesys Engage",
      owner: "Digital Service Assurance",
      domain: "CONSENT",
      kind: "Consent",
      severity: "high",
      status: "OPEN",
      scope: "Outage consent packet",
      principal: "Recorded consent chronology",
      message: "Consent packet is missing the final chronology tying outage fallback prompts to the customer-notice path.",
      openedAt: "2026-05-23T09:30:00Z",
      dueAt: "2026-05-29T21:00:00Z"
    },
    {
      id: "PKT-004",
      programId: "GCX-3109",
      journey: "Utility outage IVR modernization",
      queue: "Storm Response Queue",
      platform: "Genesys Engage",
      owner: "Routing Operations",
      domain: "QUEUE",
      kind: "Routing",
      severity: "medium",
      status: "OPEN",
      scope: "Overflow routing review",
      principal: "Queue overflow attestation",
      message: "Overflow routing proof needs reattached evidence after the reopened launch review.",
      openedAt: "2026-05-25T16:00:00Z",
      dueAt: "2026-05-29T21:00:00Z"
    },
    {
      id: "PKT-005",
      programId: "GCX-2077",
      journey: "Premium-card service concierge",
      queue: "Priority Service",
      platform: "Genesys Cloud CX",
      owner: "Operations Readiness",
      domain: "CONSENT",
      kind: "Attestation",
      severity: "low",
      status: "RESOLVED",
      scope: "Consent and release packet",
      principal: "Consent completion proof",
      message: "Consent packet was accepted on the last release-governance touchpoint.",
      openedAt: "2026-05-22T10:00:00Z",
      dueAt: "2026-05-28T17:00:00Z"
    }
  ]
};

export const cxLanePackets = [
  {
    id: "disclosure-lane",
    lane: "Bot disclosure and release packet triage",
    owner: "CX Governance",
    focus: "Missing bot notice proof and release-safe disclosure context",
    status: "RED",
    nextAction: "Repair the two at-risk packets before release posture hardens.",
    note: "The intake desk should surface which launches are missing disclosure proof, not just queue counts."
  },
  {
    id: "consent-lane",
    lane: "Consent and notice coverage",
    owner: "Operations Readiness",
    focus: "Consent evidence and customer-notice visibility",
    status: "YELLOW",
    nextAction: "Close the outage consent chronology gap for GCX-3109.",
    note: "Consent packets need owner-safe routing before they become audit exceptions."
  },
  {
    id: "routing-lane",
    lane: "Queue escalation and handoff proof",
    owner: "Supervisor Tooling",
    focus: "Escalation trigger mapping and live-agent fallback readiness",
    status: "YELLOW",
    nextAction: "Complete supervisor handoff reconciliation for the claims intake flow.",
    note: "Routing drift should stay visible before it contaminates launch trust."
  },
  {
    id: "fallback-lane",
    lane: "Overflow and fallback operations",
    owner: "Routing Operations",
    focus: "Overflow queues, outage fallback, and recovery-safe attestation",
    status: "RED",
    nextAction: "Finalize the fallback chronology and repair stale overflow proof.",
    note: "CX disclosure packets must stay readable to both release managers and auditors."
  }
];

export const reviewPackets = [
  {
    packetId: "CPK-14",
    lane: "Claims intake assistant",
    owner: "CX Governance",
    completenessScore: 58,
    status: "RED",
    blocker: "Spoken bot disclosure proof still missing",
    launchWindowHours: 18,
    decisionNote: "Do not clear the launch until the bot disclosure and escalation attestation are bundled together."
  },
  {
    packetId: "CPK-18",
    lane: "Priority service concierge",
    owner: "Operations Readiness",
    completenessScore: 91,
    status: "GREEN",
    blocker: "No active blocker",
    launchWindowHours: 42,
    decisionNote: "Packet is safe for release confirmation and operator follow-up."
  },
  {
    packetId: "CPK-22",
    lane: "Storm response IVR",
    owner: "Digital Service Assurance",
    completenessScore: 63,
    status: "YELLOW",
    blocker: "Consent chronology is stale",
    launchWindowHours: 12,
    decisionNote: "Review can clear if the consent packet is repaired in the current launch window."
  }
];
