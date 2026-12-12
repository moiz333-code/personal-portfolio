import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const src = fs.readFileSync(path.join(root, "app/data/services.ts"), "utf8");
const dir = path.join(root, "content/blog");

const blocks = [
  ...src.matchAll(
    /\{\s*slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?summary:\s*\n?\s*"([^"]+)"[\s\S]*?why:\s*"([^"]+)"[\s\S]*?build:\s*\[([\s\S]*?)\][\s\S]*?ships:\s*\[([\s\S]*?)\][\s\S]*?next:\s*"([^"]+)"/g,
  ),
];

function parseList(s) {
  return [...s.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

let day = 1;
for (const m of blocks) {
  const [, slug, title, summary, why, buildRaw, shipsRaw, next] = m;
  const build = parseList(buildRaw);
  const ships = parseList(shipsRaw);
  const publishedAt = `2026-12-${String(Math.min(day, 28)).padStart(2, "0")}`;
  day += 1;

  const body = `---
title: "${title.replace(/"/g, '\\"')}"
publishedAt: ${publishedAt}
summary: "${summary.replace(/"/g, '\\"')}"
imageName: services-cover.jpg
categories: ["Services"]
draft: false
---

By the team at XAIBRIDGE

## Why this gets built

${why}

## What we build

${build.map((b) => `- ${b}`).join("\n")}

## What ships

${ships.map((s) => `- ${s}`).join("\n")}

## Next step

${next}

Want this built? [See the full service page](/services/${slug}) or [book a call](/#contact).
`;

  fs.writeFileSync(path.join(dir, `${slug}.mdx`), body);
  console.log("wrote", slug);
}

console.log("total", blocks.length);
