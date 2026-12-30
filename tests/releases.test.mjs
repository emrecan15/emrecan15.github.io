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
  const stable = await latest({ repo: "stable" });
  assert.equal(stable.setup, "app-setup.exe");
  assert.equal(stable.portable, "app-portable.zip");
  assert.equal(stable.checksum, "SHA256SUMS.txt");
  for (const flag of ["draft", "prerelease"]) {
    data[flag] = true;
    assert.deepEqual(await latest({ repo: flag }), { status: "missing" });
    data[flag] = false;
  }
});
test("missing releases and API failures expose no assets", async (t) => {
  for (const status of [404, 403, 503]) {
    const fn = t.mock.method(globalThis, "fetch", async () => new Response(null, { status }));
    assert.deepEqual(await latest({ repo: String(status) }), {
      status: status === 404 ? "missing" : "error",
    });
    fn.mock.restore();
  }
});

test("does not query unpublished repositories", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch");
  assert.deepEqual(await latest({ slug: "internal" }), { status: "missing" });
  assert.equal(fetch.mock.callCount(), 0);
});
test("public routes have bilingual pairs and download sources are explicit", async () => {
  const { routes, projects, software, pathFor } = await import("../src/data.ts");
  assert.equal(new Set(routes).size, routes.length);
  for (const slug of routes) assert.equal(pathFor(slug, true), "/tr" + pathFor(slug, false));
  assert.deepEqual(
    software.map((p) => p.repo),
    ["penartis", "smart-brightness"],
  );
  for (const p of projects)
    for (const [name, en, tr] of p.images) {
      assert(en && tr);
      assert((await import("node:fs")).existsSync("public/" + name + ".webp"));
    }
});
test("project filters share one ordered catalog and software icons exist", async () => {
  const { projects, software } = await import("../src/data.ts");
  const { existsSync } = await import("node:fs");
  const slugs = (category) => projects.filter((p) => p.categories.includes(category)).map((p) => p.slug);
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  assert.equal(projects[0].slug, "nodeglide");
  assert.deepEqual(slugs(0), ["nodeglide", "moviva"]);
  assert.deepEqual(slugs(2), ["nodeglide", "car-rental"]);
  for (const app of software) assert(app.icon && existsSync("public" + app.icon));
});
test("certificate previews and issuer verification links are paired", async () => {
  const { certificates } = await import("../src/data.ts");
  const { existsSync } = await import("node:fs");
  assert.equal(new Set(certificates.map((c) => c.verification)).size, certificates.length);
  for (const c of certificates) {
    assert(c.title.every(Boolean));
    assert(existsSync("public" + c.preview));
    const origin =
      c.issuer === "BTK Akademi"
        ? "https://www.btkakademi.gov.tr/portal/c/"
        : "https://www.netacad.com/recognitions/verify/";
    assert(c.verification.startsWith(origin));
    assert.equal(new Date(c.date).toISOString().slice(0, 10), c.date);
  }
});
