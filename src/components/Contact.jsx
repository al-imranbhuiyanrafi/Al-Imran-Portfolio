import React from 'react'
import { motion } from 'framer-motion'
import { FaFacebook, FaGithub, FaLinkedin, FaPhone,  } from 'react-icons/fa6'
import { FaEnvelope, FaInstagram, FaMapMarkerAlt, FaTwitter, FaWhatsapp } from 'react-icons/fa'



const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='Contact'
            className='py-20  bg-dark-200'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>
                    Get In
                    <span className='text-purple-800'>Touch</span>
                </h2>
                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Have a Project in mind or want to collaborate? Let's talk!</p>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl max-auto'>
                    {/* contact form */}
                    <div>
                        <form className='space-y-6'>
                            <div>
                                <label htmlFor="name" className='black text-gray-300 mb-2'>Your Name</label>
                                <input className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none' type="text" />
                            </div>


                            <div>
                                <label htmlFor="Email" className='black text-gray-300 mb-2'>Email Address</label>
                                <input className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none' type="text" />
                            </div>


                            <div>
                                <label htmlFor="Message" className='black text-gray-300 mb-2'>Your Message</label>
                                <textarea className='w-full h-40 bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none' type="text" />
                            </div>

                            <button className='w-full px-6 py-3 bg-purple-500 rounded-lg font-medium hover:bg-purple-800 transition duration-300 cursor-pointer'>
                                send
                            </button>

                        </form>
                    </div>

                    {/* contact Information */}
                    <div className='space-y-8'>
                        <div className='flex items-start'>
                            <div className='text-purple-700 text-2xl mr-4'>
                                <FaMapMarkerAlt/>
                            </div>
                            <div>
                                <h3 className='text-lg font-semiboldmb-2'>Location</h3>
                                <p className='text-gray-400 '>237/2 uttor jurain paip Rasta,Dhaka_Bangladesh.</p>
                            </div>

                        </div>
                        

                        <div className='flex items-start'>
                            <div className='text-purple-700 text-2xl mr-4'>
                                <FaEnvelope/>
                            </div>
                            <div>
                                <h3 className='text-lg font-semiboldmb-2'>Email</h3>
                                <p className='text-gray-400 '>rafiimran69326@gmail.com</p>
                            </div>

                        </div>


                        <div className='flex items-start'>
                            <div className='text-purple-700 text-2xl mr-4'>
                                <FaPhone/>
                            </div>
                            <div>
                                <h3 className='text-lg font-semiboldmb-2'>Phone Number</h3>
                                <p className='text-gray-400 '>01641949819</p>
                            </div>

                        </div>

                        <div className='pt-4'>
                            <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                            <div className='flex space-x-4'>
                                <a href="https://github.com/al-imranbhuiyanrafi" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-purple hover:text-white transition duration-300'>
                                    <FaGithub/>
                                </a>

                                <a href="https://www.linkedin.com/in/rafi-imran-213aaa260/" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-600 hover:bg-blue-400 hover:text-white transition duration-300'>
                                    <FaLinkedin/>
                                </a>

                                <a href="https://www.instagram.com/aibrafi/" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-red-400 hover:bg-purple hover:text-white transition duration-300'>
                                    <FaInstagram/>
                                </a>

                                {/* <a href="#" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-600 hover:bg-blue-400 hover:text-white transition duration-300'>
                                    <FaTwitter/>
                                </a> */}


                                <a href="https://www.facebook.com/share/16ZM6VtyjP/" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-600 hover:bg-blue-400 hover:text-white transition duration-300'>
                                    <FaFacebook />
                                </a>

                            </div>

                        </div>

                    </div>

                </div>




            </div>


        </motion.div>
    )
}

export default  Contact