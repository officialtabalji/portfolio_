import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="min-h-screen py-20 px-8 flex flex-col items-center justify-center relative">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-tech-purple/20 rounded-full blur-[100px] -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl w-full"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
                    <span className="text-electric-blue">01.</span> About Me
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Glass Card for Bio */}
                    <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <p className="text-gray-300 text-lg leading-relaxed mb-6 relative z-10">
                            Hello! I'm <span className="text-neon-mint font-semibold">Shreya Majik</span> — a Full-Stack Developer and Blockchain Enthusiast who loves creating fast, modern, and intuitive digital experiences.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6 relative z-10">
                            I specialize in building frontend interfaces with React & Tailwind, developing scalable full-stack applications, and exploring the world of <span className="text-tech-purple">Web3 and decentralized systems</span>. My curiosity for emerging tech pushed me into AI, data structures, and blockchain, where I enjoy solving real-world problems with clean code and smart architecture.
                        </p>
                    </div>

                    {/* Visual/Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[
                            { title: "Build", desc: "Modern web apps & responsive UI" },
                            { title: "Explore", desc: "Blockchain, Web3 & decentralization" },
                            { title: "Learn", desc: "AI/ML concepts & applied systems" },
                            { title: "Create", desc: "Practical tools that solve real problems" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 rounded-xl border-neon-mint/20 hover:border-neon-mint/50 transition-colors flex flex-col justify-center"
                            >
                                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                                    <span>{item.icon}</span>
                                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-electric-blue to-neon-mint">{item.title}</span>
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
