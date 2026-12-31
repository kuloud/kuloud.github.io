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
assert.equal(language, "en");
assert.ok(html.includes('<html lang="en"'));
assert.equal(jsonld.inLanguage, language);
for (const file of [
  "index.html",
  "profile.json",
  "projects.json",
  "llms.txt",
  "llms-full.txt",
  "openapi.json",
]) {
  assert.doesNotMatch(
    read(file),
    /[\p{Script=Han}]/u,
    file + " must be English only",
  );
}
assert.equal(jsonld.mainEntity.name, profile.name);
assert.deepEqual(jsonld.mainEntity.jobTitle, profile.roles);
assert.deepEqual(jsonld.mainEntity.knowsAbout, profile.focus);
assert.equal(jsonld.mainEntity.description, profile.bio);
for (const value of [
  ...profile.rolesEn,
  ...profile.focus,
  ...profile.interests,
])
  assert.ok(full.includes(value), value);
for (const value of [
  ...profile.roles,
  profile.summary,
  ...profile.bio.split("\n\n"),
  profile.philosophy,
  profile.tagline,
  ...profile.expertise.flatMap((area) => [
    area.name,
    area.nameEn,
    area.description,
    ...area.tags,
  ]),
]) {
  assert.ok(html.includes(value) && full.includes(value), value);
}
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
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const [i, p] of doc.projects.entries()) {
    const source = projects[i];
    assert.match(source.id, /^[a-zA-Z0-9._-]+$/);
    assert.equal(p.url, site + "#project-" + source.id);
    assert.ok(html.includes('id="project-' + source.id + '"'));
    assert.equal(p.url, jsonld.hasPart[i].url);
    assert.deepEqual(p, { ...source, url: p.url });
    assert.ok(p.architecture.length);
    for (const { topic, text } of p.architecture) {
      assert.ok(full.includes(topic) && full.includes(text));
      assert.ok(jsonld.hasPart[i].articleBody.includes(text));
    }
    for (const field of ["name", "title", "detail", "tags"]) {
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
