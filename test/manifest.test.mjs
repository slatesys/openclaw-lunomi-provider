import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("openclaw.plugin.json manifest has valid Lunomi provider schema and shorthands", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.resolve("openclaw.plugin.json"), "utf8")
  );
  assert.equal(manifest.id, "lunomi-provider");
  assert.deepEqual(manifest.modelSupport.providers, ["lunomi"]);
  assert.equal(
    manifest.modelSupport.shorthands["lunomi-deepseek"],
    "lunomi/deepseek-v4.1-flash-uncensored"
  );
  assert.equal(
    manifest.configSchema.properties.baseUrl.default,
    "https://api.lunomi.io/v1"
  );
});

test("package.json declares ClawHub openclaw extension metadata", () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf8"));
  assert.equal(pkg.name, "@lunomi/openclaw-lunomi-provider");
  assert.deepEqual(pkg.openclaw.extensions, ["./dist/index.js"]);
  assert.ok(pkg.openclaw.compat.pluginApi);
});
