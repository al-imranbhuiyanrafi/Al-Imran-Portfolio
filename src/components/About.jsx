import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'

const About = () => {
  return (
    <motion.div
     initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='about'
      className='py-20  bg-dark-200'
     
    >
      <div className='container mx-0 px-6 '>
        {/* Heading */}
        <h2 className='text-3xl font-bold text-center mb-6'>About
          <span className='text-purple-500'>Me</span>
        </h2>
        <p className='text-gray-600 text-center max-w-2xl mx-auto mb-16'>Get to know more about by background and passion</p>


        {/* image + my journey */}
        <div className='flex  md: flex-row items-center gap-12'>
          {/* image */}
          <div className='md:W-1/2 rounded-2xl overflow-hidden'>
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.2 }}
              className='w-full h-full object-cover'
              img src={assets.profileImg} alt="profile" />

          </div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className='md:w-1/2'
          >

            <div className='rounded-2xl p-8'>
              <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
              <p className='text-gray-600 mb-6'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda, mollitia?</p>
              <p className='text-gray-500'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda, mollitia?</p>

              {/* cards */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {
                  aboutInfo.map((data, index) => (
                    <div key={index} className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer' >
                      <div className='text-purple-500'>
                        <data.icon/>
                      </div>
                      <h3 className='text-xl font-semibold'>{data.title}</h3>
                      <p className='text-shadow-gray-400'>{data.description}</p>

                    </div>

                  ))
                }

              </div>

            </div>




          </motion.div>

        </div>




      </div>



    </motion.div>
  )
}

export default About