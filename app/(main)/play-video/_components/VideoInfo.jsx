"use client"
import { Button } from '@/components/ui/button'
import { ArrowBigLeft, DownloadCloud, Loader2Icon } from 'lucide-react'
import Link from 'next/link'
import React, { useState } from 'react'
import { toast } from 'sonner'

export default function VideoInfo({ videoData }) {
  // null when idle, otherwise 0 to 100
  const [progress, setProgress] = useState(null);
  const exporting = progress !== null;
  const ready = videoData?.status === 'completed';

  const handleDownload = async () => {
    setProgress(0);
    try {
      const { exportVideo } = await import('@/lib/exportVideo');
      const { blob, extension } = await exportVideo(videoData, (p) => setProgress(Math.round(p * 100)));

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const name = (videoData.title || videoData.topic || 'video').replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 60);
      link.href = url;
      link.download = `${name}.${extension}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      toast.success('Video downloaded.');
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Could not export the video. Please try again.');
    } finally {
      setProgress(null);
    }
  };

  return (
    <div className='p-5 border rounded-xl'>
      <Link href={'/dashboard'}>
        <h2 className='flex gap-2 items-center'>
          <ArrowBigLeft />
          Back to Dashboard
        </h2>
      </Link>
      <div className='flex flex-col gap-3'>
        <h2 className='mt-5'>Project Name: {videoData?.title}</h2>
        <p className='text-gray-500'>Script: {videoData?.script}</p>
        <h2>Video Style: {videoData?.videostyle}</h2>

        <Button onClick={handleDownload} disabled={!ready || exporting}>
          {exporting ? <Loader2Icon className='mr-2 animate-spin' /> : <DownloadCloud className='mr-2' />}
          {exporting ? `Exporting ${progress}%` : 'Export & Download'}
        </Button>
        {exporting && <p className='text-sm text-gray-400'>Keep this tab open until the export finishes.</p>}
      </div>
    </div>
  )
}
