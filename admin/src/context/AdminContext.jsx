import { useState, createContext } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AdminContext = createContext()

const AdminContextProvider =  (props) => {

    const [aToken, setAToken] = useState(localStorage.getItem('aToken') || '')
    const [doctors, setDoctors] = useState([])
    const [appointments, setAppointments] = useState([])
    const [dashData, setDashData] = useState(false)
    const backendURL = import.meta.env.VITE_BACKEND_URL

    const getAllDoctor = async () => {
        try {
            
            const {data} = await axios.post(backendURL + '/Api/Admin/All-Doctor', {}, {headers : {aToken}})
            if(data.success){
                setDoctors(data.doctors)
                console.log(doctors);
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const changeDocAvail = async (docId) => {
        try {
            
            const {data} = await axios.post(backendURL + '/Api/Admin/Change-Docavail', {docId}, {headers : {aToken}})
            if(data.success){
                toast.success(data.message)
                getAllDoctor()
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const getAllAppointments = async () => {
        try {
            
            const {data} = await axios.get(backendURL + '/Api/Admin/AppointmentsAd',{headers:{aToken}})
            if(data.success){
                setAppointments(data.appointments)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const cancelAppointment = async (appointmentId) => {
        try {
            
            const {data} = await axios.post(backendURL + '/Api/Admin/CancelAppointmentAd', {appointmentId}, {headers:{aToken}})
            if(data.success){
                toast.success(data.message)
                getAllAppointments()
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
            
            const {data} = await axios.get(backendURL + '/Api/Admin/DashboardAd', {headers:{aToken}})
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
    
    const value = {
        aToken, setAToken,
        backendURL,
        doctors, getAllDoctor,
        changeDocAvail,
        appointments, setAppointments,
        getAllAppointments,
        cancelAppointment,
        dashData, getDashData
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider