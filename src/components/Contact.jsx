import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="min-h-screen py-20 px-4 md:px-12 flex flex-col items-center justify-center relative">

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center glass-card p-8 md:p-12 rounded-3xl"
            >
                <div>
                    <h2 className="text-4xl font-bold mb-6">Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-mint to-electric-blue">Connect</span></h2>
                    <p className="text-gray-300 mb-8 text-lg">
                        Have a project in mind or just want to chat about Blockchain & AI? Drop me a message!
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-gray-300">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-electric-blue">
                                ✉️
                            </div>
                            <span>shreyamajik123@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-300">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neon-mint">
                                📍
                            </div>
                            <span>Goa, India</span>
                        </div>
                    </div>
                </div>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                        <input
                            type="text"
                            className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-blue focus:shadow-neon-blue transition-all"
                            placeholder="Your name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                        <input
                            type="email"
                            className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-blue focus:shadow-neon-blue transition-all"
                            placeholder="youremail@gmail.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                        <textarea
                            rows="4"
                            className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-blue focus:shadow-neon-blue transition-all"
                            placeholder="Tell me about your project..."
                        />
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-electric-blue to-tech-purple rounded-lg font-bold text-white hover:opacity-90 transition-opacity">
                        Send Message
                    </button>
                </form>
            </motion.div>

            <footer className="absolute bottom-4 text-gray-500 text-sm">
                © 2025 Shreya Majik. Built with React & Three.js.
            </footer>
        </section>
    );
}
