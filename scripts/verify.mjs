import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const skill = await readFile(new URL("../SKILL.md", import.meta.url), "utf8");
assert.match(skill, /^---\nname: payments-hot-intelligence/m);
assert.match(skill, /https:\/\/pmthot\.com/);
assert.match(skill, /read-only/i);
assert.match(skill, /api\/agent\/brief/);
assert.match(skill, /api\/openapi/);
console.log("Payments Hot Agent Skill package is valid.");
