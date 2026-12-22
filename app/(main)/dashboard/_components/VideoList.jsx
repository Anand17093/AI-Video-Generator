"use client"

import { useAuthContext } from '@/app/provider';
import { Button } from '@/components/ui/button';
import { api } from '@/convex/_generated/api';
import { useConvex } from 'convex/react';
import { RefreshCcw } from 'lucide-react';
import moment from 'moment';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

// Generation takes a few minutes. After 45 minutes it has failed.
const GIVE_UP_MS = 45 * 60 * 1000;
const isGenerating=(video)=>
    video.status=='pending' && Date.now()-video._creationTime < GIVE_UP_MS;

function VideoList() {
     const [videoList, setVideoList] = useState([]);
     const convex = useConvex();
     const {user}=useAuthContext();

     useEffect(()=>{
        if(!user?._id) return;
        let timer;
        let active = true;
        const load=async()=>{
            try{
                const result= await convex.query(api.videoData.GetUserVidoes,{ uid:user._id });
                if(!active) return;
                setVideoList(result);
                if(result.some(isGenerating)) timer=setTimeout(load,5000);
            }catch(error){
                console.error(error);
                if(active) timer=setTimeout(load,15000);
            }
        }
        load();
        return ()=>{ active=false; clearTimeout(timer); }
     },[user?._id, convex])

  return (
    <div>
        {videoList?.length==0 ?
        <div className='flex flex-col items-center justify-center mt-28 gap-5 p-5 border border-dashed roundex-xl py-16'>
            <Image src ={'/logo.svg'} alt='logo' width={60} height={60}/>
            <h2 className='text-gray-400 text-lg'>You don't have any video created. Create new one</h2>
            <Link href={'create-new-video'}>
            <Button>+ Create new Video</Button>
            </Link>
        </div>  :
        <div className = 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-10'>
            {videoList?.map((video,index)=>(
                <Link key={index} href={'/play-video/'+video?._id}>
                <div className='relative'>
                    {video?.status=='completed'?<Image src={video?.images[0]} alt={video?.title} width={500} height={500} className='w-full object-cover rounded-xl aspect-[2/3]' unoptimized />:
                    <div className='aspect-[2/3] p-5 w-full rounded-xl bg-slate-900 flex items-center justify-center gap-2'>
                        {isGenerating(video)
                            ? <><RefreshCcw className='animate-spin'/><h2>Generating...</h2></>
                            : <h2 className='text-gray-400 text-center'>Generation failed. Please create it again.</h2>}
                    </div>}
                    <div className='absolute bottom-3 px-5 w-full'>
                        <h2>{video?.title}</h2>
                        {/* <h2>{ moment (video?.creationTime).fromNow()}</h2> */}

                    </div>
                </div>
                </Link>    
            ))}

            </div>
            }
    </div>
    )
}

export default VideoList



