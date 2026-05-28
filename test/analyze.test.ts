import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { analyze } from "../src/analyze.js";
import { toMarkdown, toSummary } from "../src/format.js";
import type { GenesysCxDisclosureExport } from "../src/types.js";

const here = fileURLToPath(new URL(".", import.meta.url));
const fixture = (name: string): GenesysCxDisclosureExport =>
  JSON.parse(readFileSync(`${here}/../fixtures/${name}`, "utf8")) as GenesysCxDisclosureExport;

const NOW = "2026-05-30T00:00:00Z";

describe("analyze", () => {
  it("counts programs and packets", () => {
    const report = analyze(fixture("genesys-cx-disclosures.json"), { now: NOW });
    expect(report.programs).toBe(3);
    expect(report.onTrackPrograms).toBe(1);
    expect(report.packets).toBe(5);
  });

  it("flags missing on-track programs as high", () => {
    const report = analyze({ programs: [], packets: [] }, { now: NOW });
    expect(report.findingsList.find((finding) => finding.code === "no-on-track-programs")?.severity).toBe("high");
  });

  it("flags cx disclosure gaps", () => {
    const report = analyze(fixture("genesys-cx-disclosures.json"), { now: NOW });
    expect(report.findingsList.find((finding) => finding.code === "cx-disclosure-gap")?.scope).toBe("Genesys Cloud CX");
  });

  it("flags disclosure, consent, routing, and workflow gaps", () => {
    const report = analyze(fixture("genesys-cx-disclosures.json"), { now: NOW });
    expect(report.findingsList.find((finding) => finding.code === "missing-bot-disclosure")).toBeDefined();
    expect(report.findingsList.find((finding) => finding.code === "missing-consent-proof")).toBeDefined();
    expect(report.findingsList.find((finding) => finding.code === "missing-routing-attestation")).toBeDefined();
    expect(report.findingsList.find((finding) => finding.code === "workflow-gap")).toBeDefined();
  });

  it("flags stale open packets", () => {
    const report = analyze(fixture("genesys-cx-disclosures.json"), { now: NOW, staleDetectionAfterHours: 24 });
    expect(report.findingsList.find((finding) => finding.code === "stale-open-packet")).toBeDefined();
  });

  it("ok=true on a clean fixture", () => {
    const report = analyze(fixture("genesys-cx-disclosures-clean.json"), { now: NOW });
    expect(report.ok).toBe(true);
    expect(report.findingsList.filter((finding) => finding.severity === "high")).toEqual([]);
  });
});

describe("formatters", () => {
  it("toMarkdown ranks high findings first", () => {
    const markdown = toMarkdown(analyze(fixture("genesys-cx-disclosures.json"), { now: NOW }));
    expect(markdown).toContain("❌");
    expect(markdown.indexOf("🔴")).toBeLessThan(markdown.indexOf("🟠"));
  });

  it("toSummary emits a one-liner", () => {
    const summary = toSummary(analyze(fixture("genesys-cx-disclosures.json"), { now: NOW }));
    expect(summary).toMatch(/programs/);
    expect(summary).toMatch(/packets/);
  });
});
