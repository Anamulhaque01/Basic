import Link from 'next/link'
import React from 'react'

function Contact() {
    return (
        <div id="contact" className='flex items-center justify-center px-6 md:px-16 xl:px-35 pb-20 mt-20 md:mt-40 scroll-mt-20'>
            <div className='w-full'>
                <div className="w-full form-container mt-10 lg:mt-[5vw] transition-all duration-300 rounded-xl p-6 md:p-8 border bg-slate-800/50 backdrop-blur-sm border-slate-700/50 shadow-xl">
                    <form action="" className="contact-form flex flex-col items-center gap-[15px]">
                        <div className='flex flex-col sm:flex-row items-center justify-between gap-5 w-full'>
                            <div className='w-full'>
                                <label htmlFor="name" className='text-[#10B981] text-base md:text-lg'>Name*</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="John Doe"
                                    className="contact-input w-full border rounded-lg border-slate-700/50 p-3 bg-transparent outline-none text-base md:text-lg text-slate-200 placeholder:text-slate-600 focus:border-teal-500 transition-colors mt-3"
                                    required
                                />
                            </div>
                            <div className='w-full'>
                                <label htmlFor="email" className='text-[#10B981] text-base md:text-lg'>Email*</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="john@doe.com"
                                    className="contact-input w-full border rounded-lg border-slate-700/50 p-3 bg-transparent outline-none text-base md:text-lg text-slate-200 placeholder:text-slate-600 focus:border-teal-500 transition-colors mt-3"
                                    required
                                />
                            </div>
                        </div>
                        <div className='w-full'>
                            <label htmlFor="message" className='text-[#10B981] text-base md:text-lg'>Message*</label>
                            <textarea
                                id="message"
                                placeholder="How can I help you"
                                className="contact-input w-full h-40 md:h-50 border rounded-lg border-slate-700/50 p-3 bg-transparent outline-none text-base md:text-lg text-slate-200 placeholder:text-slate-600 focus:border-teal-500 transition-colors mt-3"
                                required
                            ></textarea>
                        </div>

                        <div className='flex justify-end w-full'>
                            <button type='submit' className="font2 border-2 border-[#10B981] bg-[#10B981] text-[#0F172A] font-semibold px-5 py-3 rounded-sm mt-5 button1">Send <i className="ri-send-plane-fill"></i></button>
                        </div>
                    </form>
                </div>

                <h2 className='text-white text-lg mt-10'>Or contact me with...</h2>

                <div className='flex items-center flex-wrap mt-5 gap-4 md:gap-5'>
                    {/* <Link href={"/"}><div className="tech-stack-box text-white py-3 px-4 rounded-lg bg-slate-400/10 flex gap-2 text-xl md:text-3xl button"><i className="ri-at-line"></i> Email <i className="ri-arrow-right-line"></i></div></Link> */}
                    <Link href={"https://www.linkedin.com/in/anamulhaque-dev/"}><div className="tech-stack-box text-white py-3 px-4 rounded-lg bg-slate-400/10 flex gap-2 text-xl md:text-3xl button"><i className="ri-linkedin-box-fill"></i> LinkedIn <i className="ri-arrow-right-line"></i></div></Link>
                    <Link href={"https://github.com/Anamulhaque01"}><div className="tech-stack-box text-white py-3 px-4 rounded-lg bg-slate-400/10 flex gap-2 text-xl md:text-3xl button"><i className="ri-github-fill"></i> Github <i className="ri-arrow-right-line"></i></div></Link>
                </div>
            </div>
        </div>
    )
}

export default Contact