import { put } from "@vercel/blob";

// Vercel's filesystem is read-only and is not shared between requests,
// so generated media goes to Vercel Blob instead of /public.
export async function uploadMedia(pathname, data, contentType) {
  const { url } = await put(pathname, data, {
    access: "public",
    contentType,
    addRandomSuffix: true,
  });
  return url;
}
