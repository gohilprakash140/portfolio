// import React from 'react'
// import ReactTypingEffect from 'react-typing-effect'

// const About = () => {
//     return (
//         <section
//             id='about'
//             className='py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'
//         >
//             <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
//                 {/* Ledt side */}
//                 <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
//                     {/* Greeting */}
//                     <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
//                         Hi, I am
//                     </h1>
//                     {/* Name */}
//                     <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>
//                         Prakash Gohil
//                     </h2>
//                     {/* Skills heading with typing effect */}
//                     <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight'>
//                         <span className='text-white'>
//                             I am a
//                         </span>
//                         {/* <ReactTypingEffect
//                             text={[
//                                 'Fullstack Developer',
//                                 'Web Developer',
//                                 'Node.js Developer',
//                                 'API Specialist',
//                                 'Tech Explorer',
//                                 'Coder'
//                             ]}
//                             speed={100}
//                             eraseSpeed={50}
//                             typingDelay={500}
//                             eraseDelay={2000}
//                             cursorRenderer={(cursor) => (
//                                 <span className="text-[#8245ec]">{cursor}</span>
//                             )}
//                         /> */}
//                     </h3>
//                 </div>

//             </div>

//         </section>
//     )
// }

// export default About


// import React from 'react';
// import { Typewriter } from 'react-simple-typewriter';
// import Tilt from 'react-parallax-tilt';
// import profileImage from '../../assets/profile2.png'

// const About = () => {
//     return (
//         <section
//             id='about'
//             className='py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'
//         >
//             <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
//                 {/* Left side */}
//                 <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
//                     {/* Greeting */}
//                     <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
//                         Hi, I am
//                     </h1>

//                     {/* Name */}
//                     <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>
//                         Prakash Gohil
//                     </h2>

//                     {/* Typing effect */}
//                     <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-tight'>
//                         <span className='text-white'>I am a </span>
//                         <span className='text-[#8245ec]'>
//                             <Typewriter
//                                 words={[
//                                     'Fullstack Developer',
//                                     'Web Developer',
//                                     'Node.js Developer',
//                                     'API Specialist',
//                                     'Tech Explorer',
//                                     'Coder'
//                                 ]}
//                                 loop={true}
//                                 cursor
//                                 cursorStyle='|'
//                                 typeSpeed={100}
//                                 deleteSpeed={50}
//                                 delaySpeed={2000}
//                             />
//                         </span>
//                     </h3>
//                     {/* About me paragraph */}
//                     <p className='text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed'>
//                         2 years of experience as a Node.js developer, proficient in building scalable server-side applications using Node.js. Skilled in API development, performance optimization, debugging, and improving backend architecture for enhanced efficiency and reliability.
//                     </p>
//                     {/* Resume Button */}
//                     <a href='https://drive.google.com/file/d/1zWC3cxwx6ZQToB0Af6jS3HoRtMjrUcnL/view?usp=sharing'
//                         target='_blank'
//                         rel='noopener noreferrer'
//                         className='inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105'
//                         style={{
//                             background: 'linear-gradient(90deg,#8245ec,#a855f7)',
//                             boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',

//                         }}
//                     >
//                         DOWNLOAD CV
//                     </a>
//                 </div>
//                 {/* Right Side */}
//                 <div className='md:w-1/2 flex justify-center md:justify-end'>
//                     <Tilt
//                         className='w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full'
//                     >
//                         <img src={profileImage} alt='Prakash Gohil'
//                             className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]'
//                         />
//                     </Tilt>

//                 </div>
//             </div>
//         </section>
//     )
// }

// export default About


import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import profileImage from '../../assets/profile2.png';

const About = () => {
    return (
        <section
            id="about"
            className="relative py-16 px-[7vw] md:px-[7vw] lg:px-[15vw] font-sans overflow-hidden"
        >
            {/* Animated background gradient */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-900 via-black to-purple-900 opacity-90"></div>
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

            <div className="flex flex-col-reverse md:flex-row justify-between items-center relative z-10">
                {/* Left Side */}
                <motion.div
                    className="md:w-1/2 text-center md:text-left mt-8 md:mt-0"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    {/* Greeting */}
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
                        Hi, I am
                    </h1>

                    {/* Name */}
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
                        Prakash Gohil
                    </h2>

                    {/* Typing effect */}
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 leading-tight">
                        <span className="text-white">I am a </span>
                        <span className="text-[#8245ec]">
                            <Typewriter
                                words={[
                                    'Fullstack Developer',
                                    'Web Developer',
                                    'Node.js Developer',
                                    'API Specialist',
                                    'Tech Explorer',
                                    'Coder',
                                ]}
                                loop={true}
                                cursor
                                cursorStyle="|"
                                typeSpeed={100}
                                deleteSpeed={50}
                                delaySpeed={2000}
                            />
                        </span>
                    </h3>

                    {/* About me paragraph */}
                    <p className="text-base sm:text-lg md:text-lg text-gray-300 mb-10 leading-relaxed">
                        With 2 years of experience as a <span className="text-purple-400 font-medium">Node.js Developer</span>,
                        I specialize in building scalable server-side applications, API development, performance optimization, and debugging.
                        Passionate about creating efficient backend architecture and seamless web solutions.
                    </p>

                    {/* Resume Button */}
                    <a
                        href="https://drive.google.com/file/d/1hr41PL7Bm8QnGMdBCdR3-OUtAa0yw12i/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-500 transform hover:scale-110 hover:shadow-[0_0_20px_#8245ec] bg-gradient-to-r from-purple-600 to-pink-500"
                    >
                        DOWNLOAD CV
                    </a>
                </motion.div>

                {/* Right Side - Compact Illuminated Design */}
                <motion.div
                    className="md:w-1/2 flex justify-center md:justify-end"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <div className="relative">
                        {/* Illumination rings */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-80 h-80 border border-purple-600/20 rounded-full animate-spin-very-slow"></div>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-72 h-72 border border-purple-500/30 rounded-full animate-spin-reverse"></div>
                        </div>

                        {/* Main profile container - Smaller size */}
                        <Tilt
                            className="relative z-10"
                            tiltMaxAngleX={15}
                            tiltMaxAngleY={15}
                            perspective={1000}
                            scale={1.05}
                            transitionSpeed={800}
                            gyroscope={true}
                        >
                            <div className="relative w-72 h-96 sm:w-80 sm:h-[25rem] md:w-96 md:h-[28rem]">
                                {/* Glow backdrop for better lighting */}
                                <div className="absolute -inset-4 bg-gradient-to-br from-purple-500/20 via-transparent to-purple-600/20 rounded-2xl blur-xl"></div>

                                {/* Main frame with better contrast */}
                                <div className="relative bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 p-1 rounded-2xl shadow-2xl">
                                    <div className="w-full h-full bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 rounded-xl overflow-hidden relative">
                                        <img
                                            src={profileImage}
                                            alt="Prakash Gohil"
                                            className="w-full h-full object-cover"
                                        />


                                        {/* Light overlay instead of dark - Better visibility */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-purple-900/20"></div>

                                        {/* Spotlight effect for face illumination */}
                                        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-radial from-white/30 to-transparent rounded-full blur-2xl"></div>

                                        {/* Modern frame indicators */}
                                        <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-purple-400"></div>
                                        <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-purple-400"></div>
                                        <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-purple-400"></div>
                                        <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-purple-400"></div>

                                        {/* Compact info panel */}
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                                            <div className="text-center">
                                                <div className="text-white text-lg font-bold">PRAKASH GOHIL</div>
                                                <div className="text-purple-300 text-sm font-mono">Full Stack Developer</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Compact floating elements */}
                                <div className="absolute -top-3 left-6 animate-bounce-slow">
                                    <div className="w-3 h-3 bg-purple-500 rounded-full shadow-lg"></div>
                                </div>

                                <div className="absolute top-1/4 -right-6">
                                    <div className="bg-gray-900/80 border border-purple-500/50 text-purple-300 px-2 py-1 rounded text-xs font-mono">
                                        React
                                    </div>
                                </div>

                                <div className="absolute bottom-1/3 -left-8">
                                    <div className="bg-gray-900/80 border border-purple-500/50 text-purple-300 px-2 py-1 rounded text-xs font-mono">
                                        Node.js
                                    </div>
                                </div>

                                <div className="absolute -bottom-3 right-8 animate-bounce-slow" style={{ animationDelay: '1s' }}>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full shadow-lg"></div>
                                </div>

                                {/* Energy pulses */}
                                <div className="absolute top-1/2 -left-2 w-4 h-px bg-gradient-to-r from-purple-600 to-transparent animate-pulse"></div>
                                <div className="absolute top-1/3 -right-2 w-4 h-px bg-gradient-to-l from-purple-600 to-transparent animate-pulse"></div>
                            </div>
                        </Tilt>

                        {/* Orbital tech badges - More compact */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8">
                            <div className="bg-gray-900 border border-purple-600/50 text-purple-300 px-3 py-1 rounded-full text-xs font-mono shadow-lg animate-float">
                                JavaScript
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8">
                            <div className="bg-gray-900 border border-purple-600/50 text-purple-300 px-3 py-1 rounded-full text-xs font-mono shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                                MongoDB
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Enhanced animations */}
            <style jsx>{`
                @keyframes spin-very-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes spin-reverse {
                    from { transform: rotate(360deg); }
                    to { transform: rotate(0deg); }
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-6px); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px) translateX(-50%); }
                    50% { transform: translateY(-10px) translateX(-50%); }
                }
                
                .animate-spin-very-slow { 
                    animation: spin-very-slow 40s linear infinite; 
                }
                .animate-spin-reverse { 
                    animation: spin-reverse 30s linear infinite; 
                }
                .animate-bounce-slow { 
                    animation: bounce-slow 3s ease-in-out infinite; 
                }
                .animate-float { 
                    animation: float 2s ease-in-out infinite; 
                }
                
                .bg-gradient-radial {
                    background: radial-gradient(circle, var(--tw-gradient-stops));
                }
            `}</style>
        </section>
    );
};

export default About;