import React, {useContext, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import {AppContext} from '../context/AppContext'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyAppointments = () => {

  const {token, backendURL, getDocData} = useContext(AppContext)
  const [appointments, setAppointments] = useState([])
  const navigate = useNavigate()
  const months = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('_')
    return dateArray[0] + " " + months[Number(dateArray[1])] + " , " + dateArray[2]
  }

  const getUserAppoint = async () => {
    try {
      
      const {data} = await axios.get(backendURL + '/Api/User/ListAppointment', {headers:{token}})
      if(data.success){
        setAppointments(data.appointments.reverse())
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  const cancelAppoint = async (appointmentId) => {
    try {
      
      const {data} = await axios.post(backendURL + '/Api/User/CancelAppointment', {appointmentId}, {headers:{token}})
      if(data.success){
        toast.success(data.message)
        getUserAppoint()
        getDocData()
      } else {
        toast.error(data.message)
      }
      
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Appointment Payment',
      description: 'Appointment Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        console.log(response);
        try {
          
          const {data} = await axios.post(backendURL + '/Api/User/VerifyRzp', response, {headers:{token}})
          if(data.success){
            getUserAppoint()
            toast.success(data.message)
            navigate('/My-appointments')
          } 

        } catch (error) {
          console.log(error);
          toast.error(error.message)
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const appointmentRazorpay = async (appointmentId) => {
    try {
      
      const {data} = await axios.post(backendURL + '/Api/User/PaymentRazorpay', {appointmentId}, {headers:{token}})
      if (data.success) {
        initPay(data.order)
      }

    } catch (error) {
      
    }
  }

  useEffect(() => {
    if(token){
      getUserAppoint()
    }
  }, [])

  return (
    <div>
        <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My appointments</p>
        <div>
          {
            appointments.map((item, index) => (
              <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b' key={index}>
                <div>
                  <img className='w-32 bg-indigo-50' src={item.docData.image} alt="" />
                </div>
                <div className='flex-1 text-sm text-zinc-600'>
                  <p className='text-neutral-800 font-semibold'>{item.docData.name}</p>
                  <p>{item.docData.speciality}</p>
                  <p className='text-zinc-800 font-medium mt-1'>Address:</p>
                  <p className='text-xs'>{item.docData.address.line1}</p>
                  <p className='text-xs'>{item.docData.address.line2}</p>
                  <p className='text-xs mt-1'><span className='text-sm font-medium text-neutral-800'>Date & Time:</span> {slotDateFormat(item.slotDate)} | {item.slotTime}</p>
                </div>
                <div></div>
                <div className='flex flex-col justify-end gap-2'>
                  {!item.cancelled && item.payment && !item.isCompleted && <button className='sm:min-w-48 py-2 border rounded border-green-500 text-green-500'>Paid</button>}
                  {!item.cancelled && !item.payment && !item.isCompleted && <button onClick={() => appointmentRazorpay(item._id)} className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary transition-all hover:text-white duration-300'>Pay Online</button>}
                  {!item.cancelled && !item.isCompleted && <button onClick={() => cancelAppoint(item._id)} className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 transition-all hover:text-white duration-300'>Cancel Appointment</button>}
                  {item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500 '>Appointment Cancelled</button>}
                  {item.isCompleted && <button className='sm:min-w-48 py-2 border rounded border-green-500 text-green-500'>Completed</button>}
                </div>
              </div>
            ))
          }
        </div>
    </div>
  )
}

export default MyAppointments