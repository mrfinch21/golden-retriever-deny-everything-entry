import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate: whole PNG, 1024x1024, at most 1 MiB. Verify integrity before copying.
const src = join(here, "entry.png");
const bytes = readFileSync(src);
const sha = createHash("sha256").update(bytes).digest("hex");
if (sha !== "a6acc520d08ef7ea493c2b6bb78d4d7befdedc05bcf54fa4b8feea121065da3a") {
  throw new Error(`entry.png integrity check failed: ${sha}`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png over 1 MiB gate: ${bytes.length} bytes`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
