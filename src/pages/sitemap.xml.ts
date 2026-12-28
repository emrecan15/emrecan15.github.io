import { routes, pathFor } from "../data";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes
        .flatMap((r) =>
          [false, true].map((tr) => "<url><loc>" + new URL(pathFor(r, tr), site) + "</loc></url>"),
        )
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
