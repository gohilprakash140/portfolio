// import React from 'react'
// import { SkillsInfo } from '../../constants'
// const Skills = () => {
//     return (
//         <section
//             id='skills'
//             className='py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient'
//         >
//             {/* Section Title */}
//             <div className='text-center mb-8'>
//                 <h2 className='text-3xl sm:text-4xl font-bold text-white'>SKILLS</h2>
//                 <div className='w-24 h-1 bg-[#8245ec] mx-auto mt-2'>
//                 </div>
//                 <p className='text-gray-400 mt-4 text-lg font-semibold '>Turning ideas into reality with skills sharpened through experience, innovation, and dedication.</p>
//             </div>
//             {/* Skills Categories  */}
//             <div className='flex flex-wrap gap-1 lg:gap-5 py-10 justify-between'>
//                 {SkillsInfo.map((category) => (
//                     <div
//                         key={category.title}
//                         className='bg-gray-900 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]'
//                     >
//                         <h3 className='text-2xl sm:text-3xl font-semibold text-gray-400 mb-4 text-center'>
//                             {category.title}
//                         </h3>

//                         {/* Skill Items */}
//                         <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 w-full'>
//                             {category.skills.map((skills) => (
//                                 <div
//                                     key={skills.name}
//                                     className='flex items-center justify-center space-x-2 bg-transparent border-2 border-gray-700 rounded-3xl py-2 px-2 sm:py-2 sm:px-2 text-center'
//                                 >
//                                     <img
//                                         src={skills.logo}
//                                         alt={`${skills.name} logo`}
//                                         className='w-6 h-6 sm:w-8 sm:h-8'
//                                     ></img>
//                                     <span className='text-xs sm:text-sm text-gray-300'>
//                                         {skills.name}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     )
// }

// export default Skills



import React, { useRef, useEffect } from 'react'
import { SkillsInfo } from '../../constants'

const Skills = () => {
    const skillItemRefs = useRef([])

    useEffect(() => {
        const handleMouseMove = (e, element) => {
            if (!element) return

            const rect = element.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            const centerX = rect.width / 2
            const centerY = rect.height / 2

            const rotateX = ((y - centerY) / centerY) * -10
            const rotateY = ((x - centerX) / centerX) * 10

            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
        }

        const handleMouseLeave = (element) => {
            if (!element) return
            element.style.transform =
                'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
        }

        skillItemRefs.current.forEach((ref) => {
            if (ref) {
                const mouseMoveHandler = (e) => handleMouseMove(e, ref)
                const mouseLeaveHandler = () => handleMouseLeave(ref)

                ref.addEventListener('mousemove', mouseMoveHandler)
                ref.addEventListener('mouseleave', mouseLeaveHandler)

                // Cleanup per ref
                ref.cleanup = () => {
                    ref.removeEventListener('mousemove', mouseMoveHandler)
                    ref.removeEventListener('mouseleave', mouseLeaveHandler)
                }
            }
        })

        return () => {
            skillItemRefs.current.forEach((ref) => {
                if (ref && ref.cleanup) {
                    ref.cleanup()
                }
            })
        }
    }, [])

    return (
        <section
            id="skills"
            className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
        >
            {/* Section Title */}
            <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">SKILLS</h2>
                <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
                <p className="text-gray-400 mt-4 text-lg font-semibold">
                    Turning ideas into reality with skills sharpened through experience,
                    innovation, and dedication.
                </p>
            </div>

            {/* Skills Categories */}
            <div className="flex flex-wrap gap-1 lg:gap-5 py-10 justify-between">
                {SkillsInfo.map((category, categoryIndex) => (
                    <div
                        key={category.title}
                        className="bg-gray-900 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] 
                       hover:shadow-[0_0_30px_2px_rgba(130,69,236,0.5)] hover:scale-[1.02] transition-transform duration-300 ease-out"
                    >
                        <h3 className="text-2xl sm:text-3xl font-semibold text-gray-400 mb-4 text-center">
                            {category.title}
                        </h3>

                        {/* Skill Items */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                            {category.skills.map((skills, skillIndex) => (
                                <div
                                    key={skills.name}
                                    ref={(el) =>
                                    (skillItemRefs.current[categoryIndex * 20 + skillIndex] =
                                        el)
                                    }
                                    className="flex items-center space-x-3 bg-gray-800/40 border-2 border-gray-700 rounded-3xl py-3 px-4 sm:py-3 sm:px-5 text-center cursor-pointer min-h-[52px] w-full hover:border-[#8245ec] hover:shadow-[0_0_15px_rgba(130,69,236,0.6)] transition-all duration-200"
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        transition: 'transform 0.15s ease-out',
                                    }}
                                >
                                    <img
                                        src={skills.logo}
                                        alt={`${skills.name} logo`}
                                        className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0"
                                    />
                                    <span className="text-sm sm:text-base text-gray-300 flex-1 text-left leading-relaxed">
                                        {skills.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills
