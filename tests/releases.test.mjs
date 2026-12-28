import test from "node:test";
import assert from "node:assert/strict";
import { latest } from "../src/releases.ts";

test("only stable published assets are offered", async (t) => {
  let data = {
    draft: false,
    prerelease: false,
    published_at: "2026-01-01",
    tag_name: "v1",
    assets: ["app-setup.exe", "app-portable.zip", "SHA256SUMS.txt"].map((name) => ({
      name,
      state: "uploaded",
      browser_download_url: name,
    })),
  };
  t.mock.method(globalThis, "fetch", async () => Response.json(data));
  const stable = await latest({ slug: "stable" });
  assert.equal(stable.setup, "app-setup.exe");
  assert.equal(stable.portable, "app-portable.zip");
  assert.equal(stable.checksum, "SHA256SUMS.txt");
  for (const flag of ["draft", "prerelease"]) {
    data[flag] = true;
    assert.deepEqual(await latest({ slug: flag }), { status: "missing" });
    data[flag] = false;
  }
});
test("missing releases and API failures expose no assets", async (t) => {
  for (const status of [404, 403, 503]) {
    const fn = t.mock.method(globalThis, "fetch", async () => new Response(null, { status }));
    assert.deepEqual(await latest({ slug: String(status) }), {
      status: status === 404 ? "missing" : "error",
    });
    fn.mock.restore();
  }
});
