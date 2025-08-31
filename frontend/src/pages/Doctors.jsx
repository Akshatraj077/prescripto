import React, { useContext, useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctors = () => {

  const {speciality} = useParams()
  const [FilterDoc, setFilterDoc] = useState([])
  const [ShowFilter, setShowFilter] = useState(false)
  const navigate = useNavigate()

  const {doctors} = useContext(AppContext)

  const applyFilter = () => {
    if(speciality){
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  },[doctors, speciality])

  return (
    <div>
        <p className='text-gray-600'>Browse through the specialist doctors.</p>
        <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
          <button className={`${ShowFilter ? 'bg-primary text-white' : ''} py-1 px-3 rounded border text-sm transition-all sm:hidden`} onClick={() => setShowFilter(!ShowFilter)}>Filters</button>
          <div className={`flex flex-col gap-4 text-sm text-gray-600 ${ShowFilter ? 'flex' : 'hidden sm:flex'}`}>
            <p onClick={() => speciality === 'General physician' ? navigate('/Doctors') : navigate('/Doctors/General physician')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'General physician'? "bg-indigo-100 text-black" : ""}`}>General Physician</p>
            <p onClick={() => speciality === 'Gynecologist' ? navigate('/Doctors') : navigate('/Doctors/Gynecologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Gynecologist'? "bg-indigo-100 text-black" : ""}`}>Gynecologist</p>
            <p onClick={() => speciality === 'Dermatologist' ? navigate('/Doctors') : navigate('/Doctors/Dermatologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Dermatologist'? "bg-indigo-100 text-black" : ""}`}>Dermatologist</p>
            <p onClick={() => speciality === 'Pediatricians' ? navigate('/Doctors') : navigate('/Doctors/Pediatricians')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Pediatricians'? "bg-indigo-100 text-black" : ""}`}>Pediatricians</p>
            <p onClick={() => speciality === 'Neurologist' ? navigate('/Doctors') : navigate('/Doctors/Neurologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Neurologist'? "bg-indigo-100 text-black" : ""}`}>NeuroLogist</p>
            <p onClick={() => speciality === 'Gastroenterologist' ? navigate('/Doctors') : navigate('/Doctors/Gastroenterologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Gastroenterologist'? "bg-indigo-100 text-black" : ""}`}>GastroenteroLogist</p>
          </div>
          <div className='grid grid-cols-auto gap-4 gap-y-6 w-full'>
            {
               FilterDoc.map((item, index) => (
                  <div onClick={() => navigate(`/Appointment/${item._id}`)} key={index} className='border border-blue-400 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'>
                      <img src={item.image} alt="" className='bg-blue-50'/>
                      <div className='p-4'>
                          <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : 'text-red-500'}`}>
                            <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-red-500'} rounded-full`}></p><p>{item.available ? 'Available' : 'Not Available now'}</p>
                          </div>
                          <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                          <p className='text-gray-600 text-sm'>{item.speciality}</p>
                      </div>
                  </div>
               ))
            }
          </div>
        </div>
    </div>
  )
}

export default Doctors