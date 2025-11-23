import { doctorAgent } from '@/app/_components/DoctorAgentCard'
import Image from 'next/image'

import React from 'react'

type props={
    doctorAgent: doctorAgent
    setSelectedDoctor: any
    selectedDoctor:doctorAgent
}

function SuggestedDoctorsCard({doctorAgent,setSelectedDoctor,selectedDoctor}:props) {
  return (
    <div className={`flex flex-col items-center shadow p-5 border hover:border-blue-500 rounded-2xl cursor-pointer ${selectedDoctor?.id==doctorAgent?.id&&'border-blue-500'}`}onClick={()=>setSelectedDoctor(doctorAgent)}>
        <Image src={doctorAgent?.image} 
        alt={doctorAgent?.specialist}
        width={70}
        height={70}
        className='rounded-4xl w-[50px] h-[50px] object-cover' />
        <h2 className='font-bold text-sm text-center'>{doctorAgent?.specialist}</h2>
        <p className='text-xs text-center line-clamp-2'>{doctorAgent?.description}</p>
    </div>
  )
}

export default SuggestedDoctorsCard
