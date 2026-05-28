import { describe, expect, test } from "vitest";

import { renderDocs, renderOverview } from "./render.js";

describe("render surfaces", () => {
  test("overview carries the new genesys disclosure title", () => {
    expect(renderOverview()).toContain("Genesys CX Disclosure Board");
    expect(renderOverview()).toContain("/cx-lane");
  });

  test("docs route exposes the CLI and API shape", () => {
    const html = renderDocs();
    expect(html).toContain("genesys-cx-board");
    expect(html).toContain("/api/disclosure-gaps");
  });
});
