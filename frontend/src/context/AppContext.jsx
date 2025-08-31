import { createContext, useState, useEffect } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '$'
    const backendURL = import.meta.env.VITE_BACKEND_URL
    const [doctors, setDoctors] = useState([])
    const [token, setToken] = useState(localStorage.getItem('token') || false)
    const [userData, setUserData] = useState(false)

    const userProfileData = async () => {
        try {
            
            const {data} = await axios.get(backendURL + '/Api/User/GetProfile', {headers: {token}})
            if (data.success) {
                setUserData(data.userData)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const getDocData = async () => {
        try {
            
            const {data} = await axios.get(backendURL + '/Api/Doctor/List')
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
      getDocData()
    }, [])
    
    useEffect(() => {
      if(token){
        userProfileData()
      } else {
        setUserData(false)
      }
    }, [token])
    

    const value = {
        doctors, getDocData,
        currencySymbol,
        token, setToken,
        backendURL, 
        setUserData, userData, userProfileData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider