import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

export default function About() {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1="ABOUT" text2="US"/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-[450px] ' alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum incidunt illum numquam ea necessitatibus earum iure! Adipisci molestias qui, voluptatibus laboriosam esse nulla reprehenderit!</p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vitae, nam magnam animi repellendus aliquam iusto laborum nostrum hic et, ullam tempora, placeat molestias quas.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Molestias voluptas laboriosam quia eius accusantium cupiditate amet id.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1="WHY" text2="CHOOSE US"/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam nemo nulla modi in unde.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam nemo nulla modi in unde.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam nemo nulla modi in unde.</p>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}
