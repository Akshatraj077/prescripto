import React, { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [state, setState] = useState('Sign-up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const {token, setToken, backendURL} = useContext(AppContext)
  const navigate = useNavigate()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      
      if(state === 'Sign-up'){
        const {data} = await axios.post(backendURL + '/Api/User/Registeru', {name, email, password})
        if(data.success){
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const {data} = await axios.post(backendURL + '/Api/User/Loginu', {email, password})
        if(data.success){
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }      
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if(token){
      navigate('/')
    }
  }, [token])
  

  return (
    <form onSubmit={onSubmitHandler} className='min-w-[80vh] flex items-center mt-12'>
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border border-amber-100 rounded-xl text-zinc-600 text-sm shadow-lg'>
          <p className='text-2xl font-semibold'>{state === 'Sign-up' ? "Create Account" : "Login"}</p>
          <p>Please {state === 'Sign-up' ? "sign up" : "log in"} to book an Appointment</p>
          {
            state === 'Sign-up' && 
            <div className='w-full'>
              <p>Full Name</p>
              <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" onChange={(e) => setName(e.target.value)} value={name} required/>
            </div>
          }
          <div className='w-full'>
            <p>Email</p>
            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" onChange={(e) => setEmail(e.target.value)} value={email} required/>
          </div>
          <div className='w-full'>
            <p>Passowrd</p>
            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" onChange={(e) => setPassword(e.target.value)} value={password} required/>
          </div>
          <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base'>{state === 'Sign-up' ? "Create Account" : "Login"}</button>
          {
            state === 'Sign-up' ?
            <p>Already have an Account? <span onClick={() => setState('Login')} className='text-primary underline cursor-pointer'>Login here</span></p> :
            <p>Create a new Account? <span onClick={() => setState('Sign-up')} className='text-primary underline cursor-pointer'> click here</span></p>
          }
        </div>
    </form>
  )
}

export default Login