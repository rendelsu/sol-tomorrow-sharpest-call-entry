import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

// $52.00 + 0.618 x ($72.49 - $52.00) = $64.66, just under the $65 short cluster.
const call =
  "SOL closes tomorrow at $64.66, the 61.8% retrace of the $72.49-to-$52.00 crash, as shorts who sold the $63.00/$62.97 double top cover into the $65 cluster.";

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, call + "\n", "utf8");
chmodSync(outFile, 0o644);
