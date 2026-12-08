// @ts-nocheck -- tsconfig has no Node.js types (types: []), and the test reads the source via node:fs

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

test("comments", () => {
  const code = readFileSync(fileURLToPath(new URL("./index.js", import.meta.url)), "utf-8");

  // The code must contain a single-line TODO comment with a note after it
  expect(code).toMatch(/\/\/[ \t]*TODO\b(?::|[ \t])[ \t]*\S/);
});
