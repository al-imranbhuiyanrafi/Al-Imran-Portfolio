import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'
import ProjectCard from './ProjectCard'
import { FaArrowRight } from 'react-icons/fa'

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='projects'
      className='py-20  bg-dark-200'
    >
        <div className='container max-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
                My
                <span className='text-purple'>Projects</span>
            </h2>
            <p className='text-gray-500 text-center max-w-2xl mx-auto mb-16'>selection of my react work</p>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
                {/* project card*/}
                {
                    projects.map((projects, index)=>(
                        <ProjectCard key={index} {...projects}/>

                    ))
                }

            </div>
            <div className='text-center mt-12'>

                <a href="#" className='inline-flex items-center px-6 py-3 border border-purple-500 rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
                    <span >View More Projects</span>
                    <FaArrowRight className='ml-2 '/>
                </a>
            </div>

        </div>

    </motion.div>
  )
}

export default Projects