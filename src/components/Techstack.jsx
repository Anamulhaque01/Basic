function TechStack() {
  return (
    <div id="skills" className="px-6 md:px-16 xl:px-35 flex items-center mt-20 md:mt-40 scroll-mt-20">
      <div>
        <h1 className="text-3xl md:text-5xl font-bold text-white">Technologies I use</h1>
        <p className="text-white text-base md:text-lg mt-6 md:mt-8">
            Over the years, I have worked with a variety of technologies. Here are some of the technologies I have experience with:
        </p>

        <div className="flex items-center flex-wrap gap-2 mt-8">
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">Tailwind CSS</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">JavaScript</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">React</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">Next.js</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">Node.js</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">Express.js</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">MongoDB</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">Better Auth</div>
          <div className="tech-stack-box inline-block py-2 px-4 rounded-lg bg-teal-400/10">Git & Github</div>
        </div>
      </div>
    </div>
  )
}

export default TechStack