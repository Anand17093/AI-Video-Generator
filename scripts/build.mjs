// Runs on every build. On Vercel production builds it first deploys the
// functions in convex/ so the backend always matches the site, then builds Next.js.
import { spawnSync } from "node:child_process";

function run(args) {
  const result = spawnSync("npx", args, { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const key = process.env.CONVEX_DEPLOY_KEY;

if (process.env.VERCEL_ENV === "production" && key) {
  // Deploy keys look like "prod:my-deployment-123|secret". Print only the name.
  const [type, name] = key.trim().split("|")[0].split(":");
  const siteHost = new URL(process.env.NEXT_PUBLIC_CONVEX_URL).host;

  if (!name || !siteHost.startsWith(`${name}.`)) {
    console.error(
      `CONVEX_DEPLOY_KEY is for "${name ?? "an unknown deployment"}", but the site uses ${siteHost}. ` +
        "Create the key on the deployment the site uses."
    );
    process.exit(1);
  }

  console.log(`Deploying Convex functions to ${type}:${name}`);
  run(type === "dev" ? ["convex", "dev", "--once"] : ["convex", "deploy"]);
} else {
  console.log("Skipping Convex deploy (not a production build, or no deploy key).");
}

run(["next", "build"]);
