// SPDX-License-Identifier: AGPL-3.0-or-later

export type ProgramStatus = "ON_TRACK" | "AT_RISK";
export type PacketStatus = "OPEN" | "RESOLVED";
export type Severity = "high" | "medium" | "low" | "info";
export type EvidenceKind = "Disclosure" | "Consent" | "Escalation" | "Routing" | "Attestation" | string;
export type DisclosureDomain = "BOT" | "CONSENT" | "QUEUE" | "KNOWLEDGE" | "ESCALATION" | string;

export interface GenesysProgram {
  id: string;
  journey: string;
  queue: string;
  platform: string;
  owner: string;
  status: ProgramStatus;
  workflowHealthy: boolean;
  daysToLaunch: number;
  packet: string;
  excerpt: string;
  nextAction: string;
}

export interface DisclosurePacket {
  id: string;
  programId: string;
  journey: string;
  queue: string;
  platform: string;
  owner?: string;
  domain: DisclosureDomain;
  kind: EvidenceKind;
  severity: Severity;
  status: PacketStatus;
  scope: string;
  principal?: string;
  message: string;
  openedAt: string;
  dueAt: string;
}

export interface GenesysCxDisclosureExport {
  programs: GenesysProgram[];
  packets: DisclosurePacket[];
}

export type FindingCode =
  | "no-on-track-programs"
  | "cx-disclosure-gap"
  | "missing-bot-disclosure"
  | "missing-consent-proof"
  | "missing-routing-attestation"
  | "workflow-gap"
  | "stale-open-packet"
  | "high-severity-unassigned";

export interface Finding {
  code: FindingCode;
  severity: Severity;
  subject: "program" | "packet" | "workflow";
  subjectId: string;
  subjectName?: string;
  owner?: string;
  scope?: string;
  principal?: string;
  message: string;
}

export interface AnalysisOptions {
  now?: string;
  staleDetectionAfterHours?: number;
}

export interface CoverageReport {
  ok: boolean;
  programs: number;
  onTrackPrograms: number;
  packets: number;
  highSeverityPackets: number;
  workflowGaps: number;
  stalePackets: number;
  findingsList: Finding[];
}
