"use client"; 
import { doctorAgent } from '@/app/_components/DoctorAgentCard';
import axios from 'axios';
import { Circle } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import React, { use, useEffect, useState } from 'react'

type SessionDetail={
  id:number,
  notes:string,
  sessionId:string,
  report:JSON,
  selectedDoctor:doctorAgent,
  createdOn:string,
}

function MedicalVoiceAgent() {
  const {sessionId} =useParams();
  const [sessionDetail,setSessionDetail]=useState<SessionDetail>();

  useEffect(()=>{
sessionId&&GetSessionDetails();
  },[sessionId])

const GetSessionDetails=async()=>{
const result= await axios.get('/api/session-chat?sessionId='+sessionId);
console.log(result.data);
setSessionDetail(result.data);
}


  return (
    <div>
      <div className='flex justify-between items-center'>
        <h2 className='flex items-center gap-2 p-1 px-2 border rounded-md'> <Circle className='w-4 h-4'/> Not Connected</h2>
        <h2 className='font-bold text-gray-400 text-xl'>00:00</h2>
      </div>

 {sessionDetail&&<div>
  <Image src={sessionDetail?.selectedDoctor?.image} alt={sessionDetail?.selectedDoctor?.specialist ?? ''}
  width={80}
  height={80} />
 </div>}


      </div>
    
  )
}

export default MedicalVoiceAgent
