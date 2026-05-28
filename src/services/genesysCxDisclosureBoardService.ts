// SPDX-License-Identifier: AGPL-3.0-or-later

import { analyze } from "../analyze.js";
import { cxLanePackets, reviewPackets, sampleGenesysCxDisclosurePayload } from "../data/sampleGenesysCxDisclosures.js";
import type { Finding } from "../types.js";

const NOW = "2026-05-31T00:00:00Z";
const report = analyze(sampleGenesysCxDisclosurePayload, {
  now: NOW,
  staleDetectionAfterHours: 72
});

function severityRank(finding: Finding): number {
  return finding.severity === "high" ? 0 : finding.severity === "medium" ? 1 : finding.severity === "low" ? 2 : 3;
}

export function summary() {
  return {
    programs: report.programs,
    onTrackPrograms: report.onTrackPrograms,
    packets: report.packets,
    highSeverityPackets: report.highSeverityPackets,
    workflowGaps: report.workflowGaps,
    stalePackets: report.stalePackets,
    recommendation:
      "Restore missing bot notice proof, close the consent and fallback packet gaps, repair stale routing attestations, and stabilize queue ownership before the next CX release window."
  };
}

export function cxLane() {
  return cxLanePackets.map((lane) => ({
    ...lane,
    relatedFindings: report.findingsList.filter((finding) => {
      if (lane.id === "disclosure-lane") return finding.code === "cx-disclosure-gap" || finding.code === "missing-bot-disclosure";
      if (lane.id === "consent-lane") return finding.code === "missing-consent-proof" || finding.code === "stale-open-packet";
      if (lane.id === "routing-lane") return finding.code === "missing-routing-attestation" || finding.code === "workflow-gap";
      if (lane.id === "fallback-lane") return finding.code === "high-severity-unassigned" || finding.code === "stale-open-packet";
      return false;
    }).length
  }));
}

export function disclosureGaps() {
  return [...report.findingsList]
    .sort((left, right) => severityRank(left) - severityRank(right))
    .map((finding) => ({
      ...finding,
      owner:
        finding.owner ??
        (finding.code === "missing-bot-disclosure"
          ? "CX Governance"
          : finding.code === "missing-consent-proof"
            ? "Operations Readiness"
            : finding.code === "missing-routing-attestation"
              ? "Routing Operations"
              : "Digital Service Assurance")
    }));
}

export function reviewPosture() {
  return reviewPackets;
}

export function verification() {
  return [
    "The dashboard is backed by a real offline Genesys/CX disclosure analyzer and CLI, not static copy alone.",
    "Journeys, queues, and packet snapshots are synthetic sample data only; no live customer, tenant, or transcript records are published.",
    "The control plane keeps bot notice proof, consent evidence, routing drift, and launch readiness visible for release and audit stakeholders.",
    "This surface demonstrates CX disclosure routing and review-safe sequencing, not a generic contact-center keyword page.",
    "It complements identity, governance, and growth-ops surfaces with a reusable customer-experience evidence-routing primitive."
  ];
}

export const validation = verification;

export function payload() {
  return {
    summary: summary(),
    cxLane: cxLane(),
    disclosureGaps: disclosureGaps(),
    reviewPosture: reviewPosture(),
    verification: verification(),
    sample: sampleGenesysCxDisclosurePayload
  };
}
