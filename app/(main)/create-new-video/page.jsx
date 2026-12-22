"use client"
import React, { useState } from 'react'
import Topic from './_components/Topic'
import VideoStyle from './_components/VideoStyle';
import Voice from './_components/Voice';
import Captions from './_components/Captions';
import { Loader2Icon, WandSparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Preview from './_components/Preview';
import axios from 'axios';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useMutation } from 'convex/react';
import { useAuthContext } from '@/app/provider';
import { api } from '@/convex/_generated/api';

export default function CreateNewVideo() {
  const [formData,setFormData]=useState({});
  const CreateInitialVideoRecord = useMutation(api.videoData.CreateVideoData);
  const {user, setUser}= useAuthContext();
  const [loading,setLoading]=useState(false);
  const router = useRouter();

  const onHandleInputChange=(fieldName,fieldValue)=>{
    setFormData(prev=>({
      ...prev,
      [fieldName]:fieldValue
    }))
    console.log(formData);
  }

  const GenerateVideo =async ()=>{
    // if(!formData?.topic || !formData?.script || !formData.videostyle || !formData?.caption || !formData?.voice ){
    //   console.log("Error","Enter All Fields");
    //   return ;
    // }
    if(!user){
      toast.error('Your account is not loaded yet. Please refresh and try again.');
      return;
    }
    if(user.credits <=0 ){
      toast('Please add more credits!')
      return;
    }
    if (!formData?.topic || !formData?.videostyle || !formData?.caption || !formData?.voice || !formData?.script) {
  toast.error("Pick a topic, script, style, voice and caption first.");
  return;
}
setLoading(true);
    try {
      const recordId = await CreateInitialVideoRecord({
        title: formData.title,
        topic: formData.topic,
        script: formData.script,
        videostyle: formData.videostyle,
        caption: formData.caption,
        voice: formData.voice,
        uid: user._id,
        createdBy: user.email,
        credits: user.credits,
      });
      setUser(prev => ({ ...prev, credits: prev.credits - 1 }));
      await axios.post('/api/generate-video-data', { ...formData, recordId });
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
      toast.error('Could not start the video. Please try again.');
    } finally {
      setLoading(false);
    }
  }
   
  return (
    <div> 
        <h2 className='text-3xl '>Create New Video</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 mt-8 gap-7'>
            <div className='col-span-2 p-7 border rounded-xl h-[75vh] overflow-auto'>
                <Topic onHandleInputChange={onHandleInputChange}/>
                <VideoStyle onHandleInputChange={onHandleInputChange}/>
                <Voice onHandleInputChange={onHandleInputChange }/>
                <Captions onHandleInputChange={onHandleInputChange }/>
                <Button className='w-full mt-5'
                disabled={loading}
                onClick={GenerateVideo}
                >{loading?<Loader2Icon className='animate-spin'/>:<WandSparkles/>}Generate Video</Button>
            </div>
        <div>
          <Preview formData={formData}/>
        </div>
        </div>
    </div>
  )
}
