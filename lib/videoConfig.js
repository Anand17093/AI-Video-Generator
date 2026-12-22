export const VIDEO = { fps: 30, width: 720, height: 1280 };

// The video ends with the last spoken word.
export function getDurationInFrames(videoData) {
  const end = videoData?.captionJson?.at(-1)?.end;
  return end ? Math.max(1, Math.round(end * VIDEO.fps)) : 200;
}
