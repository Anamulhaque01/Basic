import Link from "next/link"

function Footer() {
    return (
        <div className="px-6 md:px-16 xl:px-35 flex items-center justify-start pb-12 md:pb-25 mt-12 md:mt-25">
            <div>
                <div className="flex gap-5">
                    <Link href={"#home"} className="text-white hover:text-[#10B981] text-sm md:text-base">HOME</Link>
                    <Link href={"/"} className="text-white hover:text-[#10B981] text-sm md:text-base">PRIVACY POLICY</Link>
                </div>
                <div>
                    <p className="text-white text-sm md:text-lg mt-5 leading-relaxed">Copyright © 2026 By Anamul Haque. Designed and Coded by Anamul Haque. Built with React and Next.js, Tailwind CSS and GSAP</p>
                    <p className="text-white text-sm md:text-lg mt-3 md:mt-5 leading-relaxed">+88 0176 4513074 | anamulhaque0357@gmail.com | asionis.co.uk</p>
                </div>
            </div>
        </div>
    )
}

export default Footer