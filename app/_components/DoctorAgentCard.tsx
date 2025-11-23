import { Button } from '@/components/ui/button'
import { IconArrowRight } from '@tabler/icons-react'
import Image from 'next/image'
import React from 'react'

export type doctorAgent={
id:number,
specialist:string,
image:string,
description:string,
agentPrompt:string

}
type props={
    doctorAgent:doctorAgent
}

function DoctorAgentCard({doctorAgent}:props) {
  return (
    <div >
        <Image src={doctorAgent.image}
        alt={doctorAgent.specialist}
        width={200}
        height={300}
        className='rounded-xl w-full h-[250px] object-cover' />
        <h2 className='mt-1 font-bold'>{doctorAgent.specialist}</h2>
        <p className='text-gray-500 text-sm line-clamp-2'>{doctorAgent.description}</p>
        <Button className='mt-2 w-full'>Start Consultation <IconArrowRight/></Button>
    </div>
  )
}

export default DoctorAgentCard
