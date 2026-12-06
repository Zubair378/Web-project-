import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeDatabaseUrl } from "../lib/database-url";

test("local replica-set URLs stay unchanged", () => {
  const url = "mongodb://127.0.0.1:27017/ever_after?replicaSet=rs0";
  assert.equal(normalizeDatabaseUrl(url), url);
});
test("reserved password characters are encoded without changing options", () => {
  assert.equal(normalizeDatabaseUrl("mongodb+srv://app:p@ss#word/?@cluster.test/db?w=majority"),
    "mongodb+srv://app:p%40ss%23word%2F%3F@cluster.test/db?w=majority");
});
test("encoded passwords are not encoded twice", () => {
  const url = "mongodb+srv://app:p%40ss%23word@cluster.test/db";
  assert.equal(normalizeDatabaseUrl(url), url);
});
test("a literal percent sign is encoded", () => {
  assert.equal(normalizeDatabaseUrl("mongodb+srv://app:pass%word@cluster.test/db"),
    "mongodb+srv://app:pass%25word@cluster.test/db");
});
