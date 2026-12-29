import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const repo = fileURLToPath(new URL("../../../../", import.meta.url));
const tokenFile = path.join("packages", "design-tokens", "src", "tokens.ts");

const sourceFiles = (directory: string) =>
  readdirSync(path.join(repo, directory), { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx?|css)$/.test(file))
    .map((file) => path.join(directory, file));

describe("Design token usage", () => {
  it("writes color and shadow values only in the token file", () => {
    const offenders = ["apps/web/src", "packages/ui/src", "packages/design-tokens/src"]
      .flatMap(sourceFiles)
      .filter((file) => file !== tokenFile && !file.includes(`${path.sep}test${path.sep}`))
      .filter((file) =>
        /#[0-9a-f]{3,8}\b(?![\w-])|\b(rgb|hsl)a?\(/i.test(
          readFileSync(path.join(repo, file), "utf8"),
        ),
      );

    expect(offenders).toEqual([]);
  });
});
