import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  profile,
  projects,
  review,
  site,
  language,
} from "../content/portfolio.ts";

const directory = process.argv[2] ?? "out";
const read = (file) => readFileSync(join(directory, file), "utf8");
const html = read("index.html");
const index = read("llms.txt");
const full = read("llms-full.txt");
const schema = JSON.parse(read("openapi.json"));
const jsonld = JSON.parse(
  html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
);
assert.equal(jsonld.mainEntity.name, profile.name);
assert.equal(jsonld.hasPart.length, projects.length);
assert.equal(schema.servers[0].url, site);
assert.ok(index.includes(review.note));
assert.ok(full.includes(profile.bio) && full.includes(review.note));
assert.ok(html.includes('href="/llms.txt"'));
for (const file of [
  "llms-full.txt",
  "profile.json",
  "projects.json",
  "openapi.json",
]) {
  assert.ok(html.includes(site + file) && index.includes(site + file), file);
}

function check(value, spec) {
  if (spec.type === "array") {
    assert.ok(Array.isArray(value));
    for (const entry of value) check(entry, spec.items);
  } else if (spec.type === "object") {
    assert.deepEqual(Object.keys(value).sort(), [...spec.required].sort());
    for (const key of spec.required) check(value[key], spec.properties[key]);
  } else {
    assert.equal(typeof value, spec.type);
    assert.ok(value.trim());
    if (spec.format === "uri") assert.equal(new URL(value).protocol, "https:");
  }
}
for (const file of ["profile.json", "projects.json"]) {
  const doc = JSON.parse(read(file));
  check(
    doc,
    schema.paths["/" + file].get.responses[200].content["application/json"]
      .schema,
  );
  assert.deepEqual(doc.review, review);
  assert.equal(doc.site, site);
  assert.equal(doc.language, language);
  if (file === "profile.json") {
    assert.deepEqual(doc.profile, profile);
    continue;
  }
  assert.equal(doc.projects.length, projects.length);
  assert.equal(new Set(projects.map((p) => p.repo)).size, projects.length);
  for (const [i, p] of doc.projects.entries()) {
    const source = projects[i];
    assert.match(source.repo, /^[a-zA-Z0-9._-]+$/);
    assert.equal(p.url, site + "#project-" + source.repo);
    assert.ok(html.includes('id="project-' + source.repo + '"'));
    assert.equal(p.repository, jsonld.hasPart[i].codeRepository);
    assert.equal(p.repository, profile.github + "/" + source.repo);
    for (const field of ["name", "title", "detail", "repository", "tags"]) {
      assert.deepEqual(p[field], source[field]);
      for (const value of [p[field]].flat())
        assert.ok(full.includes(value), value);
    }
  }
}
console.log(
  "Verified HTML, JSON-LD, Markdown, OpenAPI and JSON for",
  projects.length,
  "projects.",
);
