import React from 'react'
import {assets} from '../assets/assets'

const About = () => {
  return (
    <div>
        <div className='text-2xl text-center pt-10 text-gray-500'>
          <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
        </div>

        <div className='my-10 flex flex-col md:flex-row gap-12'>
          <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem ab laborum maiores dolorum, sit, recusandae molestiae quia cupiditate mollitia alias eaque accusamus distinctio ipsum amet earum tempore est? Maiores tempore laudantium quis.</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cupiditate officiis nesciunt eaque tempore dolores ipsam, libero omnis, harum cumque, velit aperiam odio ad neque similique impedit rem ratione culpa itaque nisi asperiores nihil. Provident quos dolorum culpa itaque voluptates quo nihil! Facere ipsa cupiditate soluta nisi, excepturi incidunt.</p>
            <b className='text-gray-800'>Our Vision</b>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi architecto tempora repellat accusantium molestiae nam non quo, harum sed eos. Lorem ipsum dolor sit.</p>
          </div>
        </div>

        <div className='text-xl my-4 text-gray-500'>
          <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>

        <div className='flex flex-col md:flex-row mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-500 text-gray-600 cursor-pointer'>
            <b>Efficiency:</b>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id, praesentium?Lorem ipsum dolor sit.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-500 text-gray-600 cursor-pointer'>
            <b>Convinience:</b>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste laboriosam sed Lorem ipsum dolor sit amet consectetur.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-500 text-gray-600 cursor-pointer'>
            <b>Personalization:</b>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore cupiditate consequatur explicabo!</p>
          </div>
        </div>

    </div>
  )
}

export default About