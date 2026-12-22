"use client"

import React from 'react'
import { Player } from "@remotion/player";
import RemotionComposition from '@/app/_components/RemotionComposition';
import { VIDEO, getDurationInFrames } from '@/lib/videoConfig';

export default function RemotionPlayer({ videoData }) {
  return (
    <Player
      component={RemotionComposition}
      durationInFrames={getDurationInFrames(videoData)}
      compositionWidth={VIDEO.width}
      compositionHeight={VIDEO.height}
      fps={VIDEO.fps}
      controls
      style={{ height: '70vh', maxWidth: '100%', aspectRatio: '9 / 16' }}
      inputProps={{ videoData }}
    />
  )
}
