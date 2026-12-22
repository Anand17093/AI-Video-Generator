# AI Video Generator

Turns a topic into a 15 to 30 second vertical video with an AI-written script, voiceover, images and captions.

**Live demo:** https://ai-video-generator-6b1a.vercel.app

## How it works

1. The user signs in with Google (Firebase) and picks a topic, visual style, voice and caption style.
2. Gemini writes two scripts to choose from.
3. An Inngest background job then:
   - creates the voiceover with Deepgram
   - transcribes it to get word-level caption timings
   - writes one image prompt per scene with Gemini and generates the images with Pollinations
   - saves the audio and images in Convex file storage
4. Remotion plays the finished video in the browser, with captions in sync.

Each image is its own job step, so if one fails, only that image is retried.

## Tech stack

Next.js, Tailwind CSS, shadcn/ui, Convex, Firebase Authentication, Inngest, Gemini, Deepgram, Remotion, PayPal

## Run locally

```bash
npm install
npx convex dev          # database and file storage
npx inngest-cli dev     # background jobs
npm run dev
```

Create `.env.local`:

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_CONVEX_URL` | Convex |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Google sign-in |
| `GEMINI_API_KEY` | Scripts and image prompts |
| `NEXT_PUBLIC_DEEPGRAM_API_KEY` | Voiceover and captions |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | Buying credits |
| `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY` | Background jobs, production only |
| `CONVEX_DEPLOY_KEY` | Deploys Convex functions on each production build, Vercel only |

## Known limitation

Exporting an MP4 needs a server that can run Remotion's renderer, so it works locally but not on Vercel.
