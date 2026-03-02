import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Services = () => {
  return (
    <div id='services' className='w-full px-5 sm:px-10 md:px-[8%] py-10 scroll-mt-20'>
    <motion.h4
    initial={{opacity: 0, y: -20}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 1.5, delay:0.2}}
    className='text-center mb-2 text-lg'>What I Offer</motion.h4>
    <motion.h2
    initial={{opacity: 0, y: -30}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 1.5, delay:0.3}}
    className='text-center text-4xl sm:text-5xl'>My Services</motion.h2>

  <motion.div
  initial={{opacity: 0}}
  whileInView={{opacity: 1}}
  transition={{duration: 0.8, delay: 0.5}}
  className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-10'>
    {serviceData.map(({ icon, title, description, link }, index) => (
      <div key={index}
        className='border border-gray-400 rounded-lg px-6 py-10 sm:px-8 sm:py-12 hover:shadow-black
        cursor-pointer hover:backdrop-brightness-75 hover:-translate-y-1 transition duration-500'>
        <Image src={icon} alt='' className='w-10' />
        <h3 className='text-lg my-4 text-gray-700'>{title}</h3>
        <p className='text-sm text-gray-600 leading-5'>
          {description}
        </p>
      </div>
    ))}
  </motion.div>
</div>

  )
}

export default Services
