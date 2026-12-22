"use client"
import { useAuthContext } from '@/app/provider'
import { SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'

export default function AppHeader() {
    const {user}=useAuthContext();
  return (
    <div className='p-3 flex justify-between items-center'>
        <SidebarTrigger/>
        {user?.pictureUrl && (
          <img src={user.pictureUrl} alt="Your profile" width={40} height={40}
            referrerPolicy="no-referrer" className="rounded-full" />
        )}
    </div>
  )
}
