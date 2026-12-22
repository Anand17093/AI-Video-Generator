import { Inngest } from "inngest";

// In production the SDK reads INNGEST_EVENT_KEY and INNGEST_SIGNING_KEY from
// the environment. Locally, run `npx inngest-cli dev`; no keys are needed.
export const inngest = new Inngest({ id: "ai-video-generator" });
