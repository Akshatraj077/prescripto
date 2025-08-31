import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import {NavLink, useNavigate} from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

    const navigate = useNavigate()
    const [ShowMenu, setShowMenu] = useState(false)
    const [Open, setOpen] = useState(false)
    const {token, setToken, userData} = useContext(AppContext)

    const logout =  () => {
        setToken(false)
        localStorage.removeItem('token')
        navigate('/')
    }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
        <img onClick={() => navigate('/')} className='cursor-pointer w-44' src={assets.logo} alt="" />
        <ul className='hidden md:flex items-start gap-5 font-medium'>
            <NavLink to={'/'}>
                <li className='py-1'>HOME</li>
                <hr className='outline-none border-none h-0.5 bg-primary w-3/5 m-auto hidden' />
            </NavLink>
            <NavLink to={'/Doctors'}>
                <li className='py-1'>ALL-DOCTORS</li>
                <hr className='outline-none border-none h-0.5 bg-primary w-3/5 m-auto hidden' />
            </NavLink>
            <NavLink to={'/About'}>
                <li className='py-1'>ABOUT</li>
                <hr className='outline-none border-none h-0.5 bg-primary w-3/5 m-auto hidden' />
            </NavLink>
            <NavLink to={'/Contact'}>
                <li className='py-1'>CONTACT</li>
                <hr className='outline-none border-none h-0.5 bg-primary w-3/5 m-auto hidden' />
            </NavLink>
        </ul>
        <div className='flex items-center gap-4'>
            {
                token && userData ?
                <div onClick={() => setOpen(!Open)} className='flex items-center gap-2 group relative'>
                    <img className='rounded-full w-8' src={userData.image} alt="" />
                    <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                    {
                        Open && 
                        <div className='top-0 right-0 absolute pt-14 text-base font-medium text-gray-600 z-20'>
                            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                                <p onClick={() => navigate('/My-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                                <p onClick={() => navigate('/My-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                                <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
                            </div>
                        </div>
                    }
                </div>
                :
                <button onClick={() => navigate('/Login')} className='bg-primary text-white hidden px-8 py-3 rounded-full font-semibold cursor-pointer md:block'>Create Account</button>
            }
            <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />
            {/* Mobile menu */}
            <div className={`${ShowMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                <div className='flex items-center justify-between px-5 py-6'>
                    <img className='w-36' src={assets.logo} alt="" />
                    <img className='w-7' onClick={() => setShowMenu(false)} src={assets.cross_icon} alt="" />
                </div>
                <ul className='flex flex-col items-center px-5 mt-5 gap-2 text-lg font-medium'>
                    <NavLink onClick={() => setShowMenu(false)} to={'/'}><p className='px-4 py-2 rounded inline-block'>HOME</p></NavLink>
                    <NavLink onClick={() => setShowMenu(false)} to={'/Doctors'}><p className='px-4 py-2 rounded inline-block'>All DOCTORS</p></NavLink>
                    <NavLink onClick={() => setShowMenu(false)} to={'/About'}><p className='px-4 py-2 rounded inline-block'>ABOUT</p></NavLink>
                    <NavLink onClick={() => setShowMenu(false)} to={'/Contact'}><p className='px-4 py-2 rounded inline-block'>CONTACT</p></NavLink>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Navbar