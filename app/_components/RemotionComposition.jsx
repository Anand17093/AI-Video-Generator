"use client"
import React from 'react'
import { AbsoluteFill, Img, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';

// Used by both the player and the MP4 export, so they always match.
export default function RemotionComposition({ videoData }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const captions = videoData?.captionJson ?? [];
  const images = videoData?.images ?? [];

  const time = frame / fps;
  const caption = captions.find((item) => time >= item.start && time <= item.end);

  const captionStyle = videoData?.caption?.style || 'text-white text-3xl font-bold';

  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {images.map((src, index) => {
        const start = Math.round((index * durationInFrames) / images.length);
        const scale = interpolate(
          frame,
          [start, start + durationInFrames / 2, start + durationInFrames],
          index % 2 === 0 ? [1, 1.8, 1] : [1.8, 1, 1.8],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        return (
          <Sequence key={index} from={start}>
            <AbsoluteFill>
              <Img
                src={src}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})` }}
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      {videoData?.audioUrl && <Audio src={videoData.audioUrl} />}

      <AbsoluteFill style={{ justifyContent: 'center', top: undefined, bottom: 50, height: 150, alignItems: 'center', textAlign: 'center' }}>
        {caption && (
          <h2
            className={captionStyle}
            style={{
              transform: 'scale(1.8)',
              // The exporter cannot draw Tailwind's oklab gradients.
              ...(captionStyle.includes('bg-gradient') && {
                backgroundImage: 'linear-gradient(to right, #c084fc, #ec4899)',
              }),
            }}
          >
            {caption.word}
          </h2>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
