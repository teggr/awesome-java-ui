import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("candidate discovery permits the identifiers for its evidence and date commands", async () => {
  const source = await readFile(new URL(".github/workflows/discover-candidates.md", root), "utf8");
  const lock = await readFile(new URL(".github/workflows/discover-candidates.lock.yml", root), "utf8");
  assert.match(source, /bash: \["cat", "date"\]/);
  for (const identifier of ["cat", "date"]) {
    assert.ok(lock.includes(`--allow-tool shell(${identifier})`), `compiled discovery workflow does not permit ${identifier}`);
  }
  assert.match(source, /`date -u \+%F`/);
});

test("candidate discovery limits repository pushes and artifact releases to the last year", async () => {
  const source = await readFile(new URL(".github/workflows/discover-candidates.md", root), "utf8");
  const script = await readFile(new URL(".github/scripts/DiscoverCandidates.java", root), "utf8");
  assert.match(script, /\.toLocalDate\(\)\.minusYears\(1\)/);
  assert.match(script, /pushed:>=" \+ cutoff/);
  assert.match(source, /GitHub repositories pushed and Maven artifacts released within the last year/);
  assert.match(source, /latest push is more than a year old/);
});
