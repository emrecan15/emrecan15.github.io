import type { Project } from "./data";
type Release = {
  status: "missing" | "error" | "published";
  version?: string;
  notes?: string;
  setup?: string;
  portable?: string;
  checksum?: string;
};
const cache = new Map<string, Promise<Release>>();
export function latest(p: Project) {
  if (!p.repo) return Promise.resolve<Release>({ status: "missing" });
  const repo = p.repo;
  if (!cache.has(repo)) cache.set(repo, lookup(repo));
  return cache.get(repo)!;
}
async function lookup(repo: string): Promise<Release> {
  try {
    const response = await fetch("https://api.github.com/repos/emrecan15/" + repo + "/releases/latest", {
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) return { status: "missing" };
    if (!response.ok) throw Error(String(response.status));
    const r = await response.json();
    if (r.draft !== false || r.prerelease !== false || !r.published_at) return { status: "missing" };
    const asset = (regex: RegExp) =>
      r.assets.find((a: { state: string; name: string }) => a.state === "uploaded" && regex.test(a.name))
        ?.browser_download_url;
    return {
      status: "published",
      version: r.tag_name,
      notes: r.html_url,
      setup: asset(/(?:setup|installer).*\.(exe|msi)$/i),
      portable: asset(/portable.*\.zip$/i),
      checksum: asset(/sha256/i),
    };
  } catch {
    console.warn("Unavailable release metadata for " + repo);
    return { status: "error" };
  }
}
