import React from 'react'
import {assets} from '../assets/assets'

const Contact = () => {
  return (
    <div>
        <div className='text-2xl text-center pt-10 text-gray-500'>
          <p>CONTACT <span className='text-gray-700 font-medium'>US</span></p>
        </div>

        <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
          <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
          <div className='flex flex-col justify-center items-start gap-6'>
            <p className='font-semibold text-lg text-gray-600'>Our OFFICE</p>
            <p className='text-gray-500'>54709 Wiiliam Station, <br /> Suite 350, Washington, USA</p>
            <p className='text-gray-500'>TEL: (415) 555-0132 <br />Email: mernDev02@mysite.com</p>
            <p className='text-lg font-semibold text-gray-600'>Careers At PRESCRIPTO</p>
            <p className='text-gray-500'>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white duration-500 transition-all'>Explore Jobs</button>
          </div>
        </div>
    </div>
  )
}

export default Contact