import React, { useState } from 'react'
import { ScrollArea } from "@/components/ui/scroll-area"

const voiceOptions = [
  { value: "aura-asteria-en", name: "🇺🇸 Asteria (Female)" },
  { value: "aura-luna-en", name: "🇺🇸 Luna (Female)" },
  { value: "aura-stella-en", name: "🇺🇸 Stella (Female)" },
  { value: "aura-athena-en", name: "🇬🇧 Athena (Female)" },
  { value: "aura-hera-en", name: "🇺🇸 Hera (Female)" },
  { value: "aura-orion-en", name: "🇺🇸 Orion (Male)" },
  { value: "aura-arcas-en", name: "🇺🇸 Arcas (Male)" },
  { value: "aura-perseus-en", name: "🇺🇸 Perseus (Male)" },
  { value: "aura-angus-en", name: "🇮🇪 Angus (Male)" },
  { value: "aura-orpheus-en", name: "🇺🇸 Orpheus (Male)" },
  { value: "aura-helios-en", name: "🇬🇧 Helios (Male)" },
  { value: "aura-zeus-en", name: "🇺🇸 Zeus (Male)" }
];


function Voice({onHandleInputChange}) {
    const [selectedVoice , setSelectedVoice]= useState();
  return (
    <div>
        <h2>Video Voice</h2>
        <p className='text-sm text-gray-400'>Select Voice for your Video</p>
        <ScrollArea className ='h-[200px] w-full' >
        <div className='grid grid-cols-2 gap-3'>
            {voiceOptions.map((voice,index)=>(
                    <h2 className={`cursor-pointer p-3 dark:bg-slate-900 dark:border-white rounded-lg hover:border ${voice.name== selectedVoice && 'border'}`}
                    onClick={()=>{setSelectedVoice(voice.name);
                        onHandleInputChange('voice',voice.value)
                    }}
                    key={index}>{voice.name}</h2>
            ))}
        </div>
        </ScrollArea>
    </div>
  )
}

export default Voice