import { api } from "@/convex/_generated/api";

// Vercel's filesystem is read-only and is not shared between requests,
// so generated media goes to Convex file storage instead of /public.
export async function uploadToConvex(convex, data, contentType) {
  const uploadUrl = await convex.mutation(api.videoData.GenerateUploadUrl, {});
  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: { "Content-Type": contentType },
    body: data,
  });
  if (!res.ok) throw new Error(`Convex upload failed (${res.status})`);
  const { storageId } = await res.json();
  const url = await convex.query(api.videoData.GetFileUrl, { storageId });
  if (!url) throw new Error("Convex returned no file URL");
  return url;
}
