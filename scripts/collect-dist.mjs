// Lovable deploys <repo root>/dist, while the app builds inside apps/web. Copy the output up.
// Outside Lovable the build writes apps/web/.output instead, and there is nothing to copy.
import { cpSync, existsSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const fromRoot = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

rmSync(fromRoot("dist"), { recursive: true, force: true });

if (existsSync(fromRoot("apps/web/dist"))) {
  cpSync(fromRoot("apps/web/dist"), fromRoot("dist"), { recursive: true });

  // Points Wrangler at dist/server/wrangler.json; its relative path also holds at the root.
  const deployConfig = "apps/web/.wrangler/deploy";
  if (existsSync(fromRoot(deployConfig))) {
    cpSync(fromRoot(deployConfig), fromRoot(".wrangler/deploy"), { recursive: true });
  }
}
