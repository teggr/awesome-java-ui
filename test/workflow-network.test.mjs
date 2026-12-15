import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

for (const workflow of ["discover-candidates"]) {
  test(`${workflow} is compiled for real safe outputs, not diagnostic staging`, async () => {
    const lock = await readFile(new URL(`.github/workflows/${workflow}.lock.yml`, root), "utf8");
    const metadata = JSON.parse(lock.match(/^# gh-aw-metadata: (.+)$/m)[1]);
    assert.notEqual(metadata.dry_run, true);
    assert.doesNotMatch(lock, /GH_AW_SAFE_OUTPUTS_STAGED: ["']?true/);
    const outputs = lock.split("\n  safe_outputs:\n")[1]?.split(/\n  \w/)[0];
    assert.ok(outputs, "missing safe-output job");
    assert.match(outputs, /^      issues: write$/m);
  });
}
