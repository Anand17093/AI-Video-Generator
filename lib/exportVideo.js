import { canRenderMediaOnWeb, renderMediaOnWeb } from '@remotion/web-renderer';
import RemotionComposition from '@/app/_components/RemotionComposition';
import { VIDEO, getDurationInFrames } from '@/lib/videoConfig';

// Renders the video inside the browser tab, so no render server is needed.
export async function exportVideo(videoData, onProgress) {
  const { width, height } = VIDEO;
  // Some browsers cannot encode MP4. WebM is the fallback.
  let container = null;
  for (const option of ['mp4', 'webm']) {
    const { canRender } = await canRenderMediaOnWeb({ container: option, width, height });
    if (canRender) {
      container = option;
      break;
    }
  }
  if (!container) {
    throw new Error('This browser cannot export video. Please use the latest Chrome or Edge.');
  }

  const { getBlob } = await renderMediaOnWeb({
    composition: {
      id: 'youtubeShort',
      component: RemotionComposition,
      durationInFrames: getDurationInFrames(videoData),
      ...VIDEO,
    },
    inputProps: { videoData },
    container,
    videoBitrate: 'high',
    onProgress: ({ progress }) => onProgress?.(progress),
  });
  return { blob: await getBlob(), extension: container };
}
