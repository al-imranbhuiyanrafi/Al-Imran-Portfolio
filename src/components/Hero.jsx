import React from 'react'
import { motion } from 'framer-motion'
import {assets} from '../assets/assets/'
const Hero = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6, ease: 'easeOut'}}
    viewport={{once: true}}
    id='home'
    className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#lalala] via-[#2b2b2b] to-[#lalala]'

    >
        <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
            {/* left side content */}
            <div className='md:w1/2 mb-10 md:mb-0'>
            <h1 className='text-4xl mb:text-6xl font-bold mb-4'>
                Hi, I'm <span className='text-purple-500'>Al-Imran</span>
            </h1>
            <h2 className='text-2xl md:text-4xl font-semibold mb-5 typewriter '>Fornt-End Developer</h2>
            <p className='text-lg text-gray-400 mb-8'>I creat stunning web experiences with modern technologies and innovative design</p>

            <div className=' flex space-x-4'>
                {/* <a href="#project" className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-800 duration-300 transition'>View Work</a> */}
                <a href="https://file:///C:/Users/User/Desktop/Al-Imran%20Bhuiyan%20Rafi%20CV%20.pdf" className='px-6 py-3 border border-purple font-medium hover:bg-purple-800 transition decoration-purple-400 rounded-lg'>Resume</a>

            </div>

            </div>
            {/* right side image */}
            <div className='md:w-1/2 flex justify-center'>
            <div className='relative w-64 h-64 md:w-80 md:h-80'>
                <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink animate-pluse-slow opacity-70'>
                    <motion.img
                    animate={{y:[0,-20, 0]}}
                    transition={{
                     duration:4,
                     repeat:Infinity,
                     repeatType:"loop",
                     ease:"easeInOut",
            
                    }}
                     className='reative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 animate-float'
                     src={assets.profileImg} alt="profile"/>

                </div>
            </div>



            </div>









        </div>

    </motion.div>
  )
}

export default Hero