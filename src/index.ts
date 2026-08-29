/* console.log("Ambiente OK, " + process.version); */

import { z } from "zod";

const ambienteSchema = z.object({
  nodeVersion: z.string(),
});

const ambiente = ambienteSchema.parse({ nodeVersion: process.version });

console.log("Ambiente OK, " + ambiente.nodeVersion);