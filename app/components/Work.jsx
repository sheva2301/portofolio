import { assets, workData} from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Work = () => {
  return (
    <div id='work' className='w-full px-5 sm:px-10 md:px-[8%] py-10 scroll-mt-20'>
        <motion.h4
        initial={{opacity: 0, y: -20}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 1.5, delay:0.2}}
        className='text-center mb-2 text-lg'>A Journey</motion.h4>
        <motion.h2
        initial={{opacity: 0, y: -30}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 1.5, delay:0.3}}
        className='text-center text-4xl sm:text-5xl'>My Portofolio</motion.h2>
        <motion.div
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        transition={{duration: 0.8, delay: 0.5}}
        className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 my-10'>

            {workData.map((project, index)=>(
                <div key={index} 
                className='aspect-square bg-no-repeat bg-hover bg-center rounded-lg relative cursor-pointer group'
                style={{backgroundImage: `url(${project.bgImage})`}}>
                    <div className='bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2
                    py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7'>
                        <div>
                            <h2 className='font-semibold'>{project.title}</h2>
                            <p className='text-sm text-gray-700'>{project.description}</p>
                        </div>
                        <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className='border rounded-full border-black w-9 aspect-square flex 
                            items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition'>
                                <Image src={assets.send_icon} alt="send icon" className='w-5'/>
                        </a>
                    </div>
                </div>
            ))}
        </motion.div>
        <a
        href="" className='w-max flex items-center justify-center gap-2 text-gray-700 
        border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:backdrop-brightness-75 
        hover:translate-x-1 transition duration-500'>
            Show more <Image src={assets.right_arrow_bold} alt='Right arrow' className='w-4'/>
        </a>
    </div>
  )
}

export default Work
