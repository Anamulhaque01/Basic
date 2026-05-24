import Image from "next/image"

function About() {
    return (
        <div id="about" className="flex items-center justify-center min-h-screen md:h-160 mt-20 md:mt-40 scroll-mt-20 px-6 md:px-16 xl:px-35">
            <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 w-full">
                <div className="w-full lg:w-2/3 lg:pr-16">
                    <h1 className="text-3xl md:text-5xl font-bold text-white">About me</h1>
                    <p className="text-gray-300 text-base md:text-lg mt-6 md:mt-8 leading-relaxed md:leading-[32px]">
                        I am a Computer Science undergraduate at Northern University of Business and Technology Khulna (NUBTK) with a rigorous approach to full-stack engineering. My work focuses on the intersection of user interface precision and backend scalability. <br /><br />
                        While my technical foundation is built on the MERN stack, I approach development through a systems-first lens. I am currently deepening my expertise in distributed systems, PostgreSQL, and containerized deployments to move beyond standard web applications into high-performance, data-driven architecture. I am actively seeking junior developer or internship opportunities with engineering-focused teams where I can contribute to robust, scalable software solutions.
                        <br /><br />
                        When I’m away from the IDE, you can usually find me reading fiction and non-fiction, gardening, cooking, or catching up on the latest anime. I’m also a lifelong learner; in my downtime, I’m often exploring new tools like Framer Motion and GSAP or studying the minimalist UI design trends featured on Awwwards.
                    </p>
                </div>

                <div className="w-full lg:w-1/3 flex items-center lg:items-end justify-center">
                    <div className="rounded-sm overflow-hidden shadow-lg border border-slate-700/50">
                        <Image src={"/my-img.jpeg"}
                        alt="My-Img"
                        height={"500"}
                        width={"340"}
                        className="object-cover"
                        ></Image>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About