import { createContext, useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const DoctorContext = createContext()

const DoctorContextProvider =  (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [dToken, setDtoken] = useState(localStorage.getItem('dToken') || '')
    const [appointments, setAppointments] = useState([])
    const [dashData, setDashData] = useState(false)
    const [profileData, setProfileData] = useState(false)

    const getAppointments = async () => {
        try {

            const {data} = await axios.get(backendUrl + '/Api/Doctor/DocAppointment', {headers:{dToken}})
            if(data.success){
                setAppointments(data.appointments.reverse())
            } else {
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const CompleteAppointment = async (appointmentId) => {
        try {

            const {data} = await axios.post(backendUrl + '/Api/Doctor/CompleteAppointment' ,{appointmentId}, {headers:{dToken}})
            if(data.success){
                toast.success(data.message)
                getAppointments()
            } else {
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const CancelAppointment = async (appointmentId) => {
        try {

            const {data} = await axios.post(backendUrl + '/Api/Doctor/CancelAppointment' ,{appointmentId}, {headers:{dToken}})
            if(data.success){
                toast.success(data.message)
                getAppointments()
            } else {
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const getDashData = async () => {
        try {

            const {data} = await axios.get(backendUrl + '/Api/Doctor/DashboardDoc', {headers:{dToken}})
            if(data.success){
                setDashData(data.dashData)
            } else {
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const getProfileData = async () => {
        try {
            
            const {data} = await axios.get(backendUrl + '/Api/Doctor/DocProfile', {headers:{dToken}})
            if(data.success){
                setProfileData(data.profileData)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }
    
    const value = {
        dToken,setDtoken,
        backendUrl,
        appointments, setAppointments,
        getAppointments,
        CompleteAppointment,
        CancelAppointment,
        dashData, setDashData,
        getDashData,
        profileData, setProfileData, getProfileData
    }

    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    )
}

export default DoctorContextProvider