import { motion } from "framer-motion";

const skills = [
    {
        name: "React",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full text-[#61DAFB]">
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <g stroke="currentColor">
                    <ellipse rx="10" ry="4.5" transform="rotate(0 12 12)" cx="12" cy="12" />
                    <ellipse rx="10" ry="4.5" transform="rotate(60 12 12)" cx="12" cy="12" />
                    <ellipse rx="10" ry="4.5" transform="rotate(120 12 12)" cx="12" cy="12" />
                </g>
            </svg>
        ),
    },
    {
        name: "Tailwind CSS",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#38B2AC]">
                <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
            </svg>
        ),
    },
    {
        name: "Three.js",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-white">
                <path d="M4 17L12 22L20 17V7L12 2L4 7V17ZM12 4.5L17.5 7.8V15.5L12 18.8L6.5 15.5V7.8L12 4.5Z" />
            </svg>
        ),
    },
    {
        name: "Solidity",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#363636]">
                <path d="M12 0L4 13L12 24L20 13L12 0ZM12 18.5L7 12.5L12 3.5L17 12.5L12 18.5Z" fill="white" />
            </svg>
        ),
    },
    {
        name: "Web3.js",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full text-[#F16822]">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
    },
    {
        name: "C++",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#00599C]">
                <path d="M11.6,18.8c-0.6,0.3-1.4,0.5-2.2,0.5c-3,0-5.3-2.3-5.3-5.3s2.3-5.3,5.3-5.3c0.8,0,1.6,0.2,2.2,0.5l1.3-2.2 C12,6.5,10.8,6.1,9.5,6.1C5.6,6.1,2.5,9.2,2.5,13s3.2,6.9,6.9,6.9c1.3,0,2.5-0.4,3.5-1L11.6,18.8z M16.9,8.4h-1.6v3h-3v1.6 h3v3h1.6v-3h3v-1.6h-3V8.4z M21.9,8.4h-1.6v3h-3v1.6h3v3h1.6v-3h3v-1.6h-3V8.4z" />
            </svg>
        ),
    },
    {
        name: "Node.js",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#339933]">
                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 19L5 15.5V8.5L12 5L19 8.5V15.5L12 19Z" />
                <circle cx="12" cy="12" r="3" fill="white" />
            </svg>
        ),
    },
    {
        name: "Git",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-[#F05032]">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21V19.31C6.73 19.91 6.14 17.98 6.14 17.98C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.42 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.42 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26V21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12C22 6.48 17.52 2 12 2Z" />
            </svg>
        ),
    },
    {
        name: "GitHub",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-white">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-1.125-3.795-1.125-.54-.915-1.29-1.155-1.29-1.155-.99-.675.075-.66.075-.66 1.095.075 1.665 1.125 1.665 1.125.975 1.68 2.58 1.185 3.21.915.09-.72.39-1.185.705-1.455-2.565-.285-5.265-1.275-5.265-5.67 0-1.245.435-2.265 1.155-3.075-.12-.285-.51-1.455.105-3.03 0 0 .96-.3 3.15 1.185a10.95 10.95 0 0 1 2.88-.39c.975.015 1.965.15 2.88.39 2.175-1.485 3.15-1.185 3.15-1.185.615 1.575.225 2.745.105 3.03.72.81 1.155 1.83 1.155 3.075 0 4.41-2.7 5.385-5.28 5.67.405.345.765 1.035.765 2.085 0 1.515-.015 2.73-.015 3.105 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
    },
];

export default function Skills() {
    return (
        <section id="skills" className="min-h-screen py-20 px-8 flex flex-col items-center justify-center relative">
            <h2 className="text-4xl md:text-5xl font-bold mb-20 text-center relative z-10">
                <span className="text-neon-mint drop-shadow-[0_0_15px_rgba(0,255,178,0.5)]">02.</span> Technical Arsenal
            </h2>

            {/* Glowing background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-electric-blue/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-mint/10 rounded-full blur-[150px]" />
            </div>

            <div className="max-w-5xl w-full">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12 justify-items-center">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                            whileHover={{ scale: 1.1, y: -5 }}
                            className="group flex flex-col items-center gap-4 cursor-pointer"
                        >
                            {/* Glass Icon Container */}
                            <div className="relative w-28 h-28 flex items-center justify-center rounded-full glass-card border-none bg-white/5 group-hover:bg-white/10 transition-all duration-300 shadow-lg group-hover:shadow-[0_0_30px_rgba(0,255,178,0.2)]">
                                {/* Inner Glow */}
                                <div className="absolute inset-2 rounded-full border border-white/10 group-hover:border-neon-mint/50 transition-colors" />

                                <div className="w-12 h-12 relative z-10 filter drop-shadow-[0_0_5px_rgba(255,255,255,0.3)] transition-all duration-300 group-hover:drop-shadow-[0_0_15px_currentColor]">
                                    {skill.icon}
                                </div>
                            </div>

                            {/* Skill Name */}
                            <h3 className="text-lg font-medium text-gray-400 group-hover:text-white transition-colors tracking-wide">
                                {skill.name}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
