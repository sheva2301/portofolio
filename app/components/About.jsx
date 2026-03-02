import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const About = () => {
  return (
    <motion.div 
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1.5}}
    id='about' className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h4
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 1.5, delay:0.2}}
      className='text-center mb-2 text-lg'>Introduction</motion.h4>
      <motion.h2
      initial={{opacity: 0, y: -30}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 1.5, delay:0.3}}
      className='text-center text-5xl'>About Me</motion.h2>

      <motion.div
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 0.8}}
      className='flex w-full flex-col lg:flex-row items-center
        gap-20 my-20'>
        <motion.div
        initial={{opacity: 0, scale: 0.9}}
        whileInView={{opacity: 1, scale: 1}}
        transition={{duration: 0.6}}
        className='w-50 sm:w-150 rounded-3xl max-w-none'>
            <Image src={assets.user_image} alt='user' className='w-full
            rounded-3xl'/>
        </motion.div>
        <motion.div
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        transition={{duration: 0.6, delay: 0.8}}
        className='flex-1'>
            <h1 className='text-3xl sm:text-6xl lg:text-[85px] mb-6'> Sheva Agung Hermansyah</h1>
            <p className='mb-10 max-w-2xl text-xl'>
                an enthusiastic Computer Science student at Widyatama University, 
                eager to bring positive energy and fresh ideas to the professional world. 
                Through my studies in Informatics Engineering, I have developed a strong foundation 
                in computer science and gained practical skills essential for success in today’s tech-driven industry.
            </p>
            <motion.ul
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{duration: 0.8, delay: 1}}
            className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
              {infoList.map(({icon, title, description},
                index)=>(
                  <motion.li
                  whileInView={{opacity: 1.5}}
                  className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:backdrop-brightness-75 
                  hover:-translate-y-1 duration-500'
                   key={index}>
                    <Image src={icon} alt={title} className='w-7 mt-3'/>
                    <h3 className='my-4 font-semibold text-gray-700'>{title}</h3>
                    <p className='text-gray-600 text:sm'>{description}</p>
                  </motion.li>
                ))}
            </motion.ul>
            <h4 className='my-6 text-gray-700'>Tools I use</h4>

            <ul className='flex items-center gap-3 sm:gap-5'>
              {toolsData.map((tool, index)=>(
                <li className='flex items-center justify-center w-15
                sm:w-18 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500'
                key={index}>
                  <Image src={tool} alt='Tool' className='w-8 sm:w-10'/>
                </li>
              ))}
            </ul>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default About
