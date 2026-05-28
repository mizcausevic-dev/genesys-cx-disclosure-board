// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  cxLane,
  disclosureGaps,
  reviewPosture,
  summary
} from "../src/services/genesysCxDisclosureBoardService.js";

console.log("genesys-cx-disclosure-board demo");
console.log(JSON.stringify(summary(), null, 2));
console.log(`cx lanes: ${cxLane().length}`);
console.log(`disclosure gap findings: ${disclosureGaps().length}`);
console.log(`review packets: ${reviewPosture().length}`);
