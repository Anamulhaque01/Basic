import Image from "next/image"
import Link from "next/link"

function Projects() {
    return (
        <div id="work" className="px-6 md:px-16 xl:px-35 flex items-center mt-20 md:mt-40 scroll-mt-20">
            <div className="w-full">
                <h1 className="text-3xl md:text-5xl font-bold text-white">Projects I&apos;ve Built</h1>

                <div className="mt-10 flex flex-col gap-10">
                    {/* Project 01 */}
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 bg-transparent transition-all duration-300 rounded-xl p-4 md:p-6 border border-transparent hover:bg-slate-800/50 hover:backdrop-blur-sm hover:border-slate-700/50 hover:shadow-xl lg:-ml-7">
                        <div className="relative w-full lg:w-2/6 h-48 sm:h-55 rounded-sm overflow-hidden flex-shrink-0">
                            <Image 
                                src="/QurbaniHatProject.png"
                                alt="QurbaniHat Project"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="w-full lg:w-4/6">
                            <div className="flex items-center flex-wrap gap-2 mb-4 -ml-1 -mt-1">
                                <div className="tech-stack-box inline-block rounded-full">Tailwind CSS •</div>
                                <div className="tech-stack-box inline-block rounded-full">Next.js •</div>
                                <div className="tech-stack-box inline-block rounded-full">MongoDB •</div>
                                <div className="tech-stack-box inline-block rounded-full">Better Auth</div>
                            </div>

                            <h1 className="text-xl md:text-2xl font-semibold text-white">QurbaniHat – Livestock Booking Platform</h1>
                            <p className="text-gray-400 text-base md:text-lg mt-4 leading-relaxed">
                                A modern, high-end livestock marketplace where users can explore, view, and book premium animals for Qurbani. The platform provides a seamless booking flow, secure user authentication, and a fully responsive interface across all devices.
                            </p>

                            <div className="mt-5 ml-1 flex flex-wrap gap-4">
                                <Link href="https://qurbanihat-puce.vercel.app/">
                                    <button className="font2 border-2 border-[#10B981] bg-[#10B981] text-[#171B27] font-semibold px-5 py-3 rounded-sm button1">
                                        Live link <i className="ri-arrow-right-up-line"></i>
                                    </button>
                                </Link>
                                <Link href="/">
                                    <button className="font2 border-2 border-[#10B981] text-[#10B981] font-semibold px-5 py-3 rounded-sm button2">
                                        Case study <i className="ri-arrow-right-up-line"></i>
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Project 02 */}
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 bg-transparent transition-all duration-300 rounded-xl p-4 md:p-6 border border-transparent hover:bg-slate-800/50 hover:backdrop-blur-sm hover:border-slate-700/50 hover:shadow-xl lg:-ml-7">
                        <div className="relative w-full lg:w-2/6 h-48 sm:h-55 rounded-sm overflow-hidden flex-shrink-0">
                            <Image 
                                src="/KeenKeeperProject.png"
                                alt="KeenKeeper Project"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="w-full lg:w-4/6">
                            <div className="flex flex-wrap gap-2 mb-4 -ml-1 -mt-1">
                                <div className="tech-stack-box inline-block rounded-full">Tailwind CSS •</div>
                                <div className="tech-stack-box inline-block rounded-full">JavaScript •</div>
                                <div className="tech-stack-box inline-block rounded-full">Next.js</div>
                            </div>

                            <h1 className="text-xl md:text-2xl font-semibold text-white">KeenKeeper — Keep Your Friendships Alive</h1>
                            <p className="text-gray-400 text-base md:text-lg mt-4 leading-relaxed">
                                KeenKeeper is a relationship management dashboard built to help you nurture and maintain your most important connections. It allows you to track interaction frequency, set contact goals, and visualize your social habits so that you never lose touch with the people who matter most.
                            </p>

                            <div className="mt-5 ml-1 flex flex-wrap gap-4">
                                <Link href="https://ph-assignment-07-rouge.vercel.app/">
                                    <button className="font2 border-2 border-[#10B981] bg-[#10B981] text-[#171B27] font-semibold px-5 py-3 rounded-sm button1">
                                        Live link <i className="ri-arrow-right-up-line"></i>
                                    </button>
                                </Link>
                                <Link href="/">
                                    <button className="font2 border-2 border-[#10B981] text-[#10B981] font-semibold px-5 py-3 rounded-sm button2">
                                        Case study <i className="ri-arrow-right-up-line"></i>
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects