import { inngest } from "@/inngest/client";
import { GenerateVideoData, helloWorld } from "@/inngest/functions";
import { serve } from "inngest/next";
// import { inngest } from "../../../inngest/client";

// Create an API that serves zero functions
// Generating audio and images can take longer than the default limit.
export const maxDuration = 300;

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    helloWorld,
    GenerateVideoData
    /* your functions will be passed here later! */
  ],
});
