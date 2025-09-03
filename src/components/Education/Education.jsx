import React from "react";
import { education } from "../../constants"; // Import the education data

const Education = () => {
    return (
        <section
            id="education"
            className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
        >
            {/* Section Title */}
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
                <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
                <p className="text-gray-400 mt-4 text-lg font-semibold">
                    My education has been a journey of learning and development. Here are the details of my academic background
                </p>
            </div>

            {/* Education Timeline */}
            <div className="relative max-w-6xl mx-auto">
                {/* Vertical line - centered */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-white h-full hidden sm:block"></div>

                {/* Mobile vertical line - left aligned */}
                <div className="absolute left-6 w-1 bg-white h-full sm:hidden"></div>

                {/* Education Entries */}
                {education.map((edu, index) => (
                    <div
                        key={edu.id}
                        className="relative flex items-center mb-16"
                    >
                        {/* Desktop Layout */}
                        <div className="hidden sm:flex w-full items-center">
                            {index % 2 === 0 ? (
                                // Left side content (even index)
                                <>
                                    <div className="w-5/12 pr-1">
                                        <div className="bg-gray-900 border border-white rounded-2xl p-6 shadow-2xl backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105">
                                            {/* Content */}
                                            <div className="flex items-center space-x-4 mb-4">
                                                <div className="w-16 h-16 bg-white rounded-md overflow-hidden flex-shrink-0">
                                                    <img
                                                        src={edu.img}
                                                        alt={edu.school}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-semibold text-white">
                                                        {edu.degree}
                                                    </h3>
                                                    <h4 className="text-md text-gray-300">
                                                        {edu.school}
                                                    </h4>
                                                    <p className="text-sm text-gray-500">{edu.date}</p>
                                                </div>
                                            </div>
                                            <p className="text-gray-400 mb-4">{edu.desc}</p>
                                            {/* <div>
                                                <h5 className="font-medium text-white mb-2">Grade:</h5>
                                                <span className="bg-[#8245ec] text-gray-300 px-4 py-2 text-sm rounded-lg border border-gray-400">
                                                    {edu.grade}
                                                </span>
                                            </div> */}
                                        </div>
                                    </div>

                                    {/* Center circle */}
                                    <div className="w-2/12 flex justify-center">
                                        <div className="w-16 h-16 bg-gray-400 border-4 border-[#8245ec] rounded-full overflow-hidden z-10">
                                            <img
                                                src={edu.img}
                                                alt={edu.school}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    {/* Right side spacer */}
                                    <div className="w-5/12"></div>
                                </>
                            ) : (
                                // Right side content (odd index)
                                <>
                                    {/* Left side spacer */}
                                    <div className="w-5/12"></div>

                                    {/* Center circle */}
                                    <div className="w-2/12 flex justify-center">
                                        <div className="w-16 h-16 bg-gray-400 border-4 border-[#8245ec] rounded-full overflow-hidden z-10">
                                            <img
                                                src={edu.img}
                                                alt={edu.school}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    <div className="w-5/12 pl-1">
                                        <div className="bg-gray-900 border border-white rounded-2xl p-6 shadow-2xl backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105">
                                            {/* Content */}
                                            <div className="flex items-center space-x-4 mb-4">
                                                <div className="w-16 h-16 bg-white rounded-md overflow-hidden flex-shrink-0">
                                                    <img
                                                        src={edu.img}
                                                        alt={edu.school}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-semibold text-white">
                                                        {edu.degree}
                                                    </h3>
                                                    <h4 className="text-md text-gray-300">
                                                        {edu.school}
                                                    </h4>
                                                    <p className="text-sm text-gray-500">{edu.date}</p>
                                                </div>
                                            </div>
                                            <p className="text-gray-400 mb-4">{edu.desc}</p>
                                            {/* <div>
                                                <h5 className="font-medium text-white mb-2">Grade:</h5>
                                                <span className="bg-[#8245ec] text-gray-300 px-4 py-2 text-sm rounded-lg border border-gray-400">
                                                    {edu.grade}
                                                </span>
                                            </div> */}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Mobile Layout */}
                        <div className="sm:hidden flex w-full items-start">
                            {/* Timeline circle */}
                            <div className="w-12 h-12 bg-gray-400 border-4 border-[#8245ec] rounded-full overflow-hidden flex-shrink-0 z-10">
                                <img
                                    src={edu.img}
                                    alt={edu.school}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="ml-6 flex-1">
                                <div className="bg-gray-900 border border-white rounded-2xl p-4 shadow-2xl backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]">
                                    <div className="flex items-center space-x-3 mb-3">
                                        <div className="w-10 h-10 bg-white rounded-md overflow-hidden flex-shrink-0">
                                            <img
                                                src={edu.img}
                                                alt={edu.school}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-semibold text-white">
                                                {edu.degree}
                                            </h3>
                                            <h4 className="text-sm text-gray-300">
                                                {edu.school}
                                            </h4>
                                            <p className="text-xs text-gray-500">{edu.date}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-3">{edu.desc}</p>
                                    {/* <div>
                                        <h5 className="font-medium text-white text-sm mb-2">Grade:</h5>
                                        <span className="bg-[#8245ec] text-gray-300 px-2 py-1 text-xs rounded-lg border border-gray-400">
                                            {edu.grade}
                                        </span>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;