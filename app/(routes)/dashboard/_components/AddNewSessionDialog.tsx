"use client"
import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { DialogClose } from '@radix-ui/react-dialog'
import { ArrowRight, Loader2 } from 'lucide-react'
import axios from 'axios'
import DoctorAgentCard, { doctorAgent } from '@/app/_components/DoctorAgentCard'
import SuggestedDoctorsCard from './SuggestedDoctorsCard'
import { useRouter } from 'next/navigation'


function AddNewSessionDialog() {

  const [note, setNote] = useState<string>('');
  const [loading, setLoading] = useState(false)
  const [suggestedDoctors, setSuggestedDoctors] = useState<doctorAgent[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<doctorAgent>();
  const router = useRouter();

  const OnClickNext = async () => {
  setLoading(true);
  try {
    const result = await axios.post('/api/suggest-doctors', {
      notes: note
    });
console.log(result.data);
    
    setSuggestedDoctors(result.data?.suggestedDoctors || [] );
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};


  const onStartConsultation = async() => {
    setLoading(true);
    // Save all info to database
    const result= await axios.post('/api/session-chat',{
      notes:note,
      selectedDoctor:selectedDoctor
    });
     console.log(result.data);
    if(result.data?.sessionId)
    {
      console.log(result.data.sessionId);
      //Route new conversation screen
      router.push('/dashboard/medical-agent/'+result.data.sessionId);
    }
    setLoading(false);
    
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="mt-3">+ Start a Consultation</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Basic Details</DialogTitle>

          <DialogDescription asChild>
            {suggestedDoctors.length === 0 ? (
              <div>
                <h2>Add Symptoms or Any Other Details</h2>
                <Textarea
                  placeholder='Add Detail here...'
                  className='mt-1 h-[200px]'
                  onChange={(e) => setNote(e.target.value)}
                  value={note}
                />
              </div>
            ) : (
              <div>
                <h2>Select the doctor</h2>
                <div className='gap-5 grid grid-cols-3'>
                  {suggestedDoctors.map((doctor, index) => (
                    <SuggestedDoctorsCard
                      doctorAgent={doctor}
                      key={index}
                      setSelectedDoctor={() => setSelectedDoctor(doctor)}
                      //@ts-ignore
                      selectedDoctor={selectedDoctor}
                    />
                  ))}
                </div>
              </div>
            )}
          </DialogDescription>

        </DialogHeader>

        <DialogFooter>
          <DialogClose>
            <Button variant="outline">Cancel</Button>
          </DialogClose>

          {suggestedDoctors.length === 0 ? (
            <Button disabled={!note || loading} onClick={OnClickNext}>
              Next {loading ? <Loader2 className='animate-spin' /> : <ArrowRight />}
            </Button>
          ) : (
            <>
            <Button disabled={ loading || !selectedDoctor}  onClick={onStartConsultation}>Start Consultation</Button>
            {loading ? <Loader2 className='animate-spin' /> : <ArrowRight />}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default AddNewSessionDialog


