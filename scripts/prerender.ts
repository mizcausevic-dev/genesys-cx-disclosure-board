// SPDX-License-Identifier: AGPL-3.0-or-later

import { mkdir, writeFile } from "node:fs/promises";

import {
  cxLane,
  disclosureGaps,
  payload,
  reviewPosture,
  summary,
  verification
} from "../src/services/genesysCxDisclosureBoardService.js";
import {
  renderCxLane,
  renderDisclosureGaps,
  renderDocs,
  renderOverview,
  renderReviewPosture,
  renderValidation
} from "../src/services/render.js";

async function writePage(route: string, html: string) {
  const directory = route === "/" ? "site" : `site${route}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, html, "utf8");
}

async function writeJson(name: string, value: unknown) {
  await mkdir("site/api", { recursive: true });
  await writeFile(`site/api/${name}.json`, JSON.stringify(value, null, 2), "utf8");
}

await writePage("/", renderOverview());
await writePage("/cx-lane", renderCxLane());
await writePage("/disclosure-gaps", renderDisclosureGaps());
await writePage("/review-posture", renderReviewPosture());
await writePage("/verification", renderValidation());
await writePage("/docs", renderDocs());

await writeJson("summary", summary());
await writeJson("cx-lane", cxLane());
await writeJson("disclosure-gaps", disclosureGaps());
await writeJson("review-posture", reviewPosture());
await writeJson("verification", verification());
await writeJson("sample", payload());
