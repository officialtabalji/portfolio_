import { motion } from "framer-motion";
import { achievements } from "../constants";

export default function Achievements() {
    return (
        <section id="achievements" className="py-20 px-4 md:px-12 flex flex-col items-center justify-center relative">
            <h2 className="text-4xl font-bold mb-16 text-center">
                <span className="text-electric-blue">05.</span> Milestones & <span className="text-neon-mint">Awards</span>
            </h2>

            <div className="flex flex-wrap justify-center gap-10 max-w-6xl">
                {achievements.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, type: "spring" }}
                        whileHover={{ y: -10 }}
                        className="glass-card p-6 rounded-full flex items-center gap-4 pr-10 border border-white/10 hover:border-electric-blue/50 transition-colors"
                    >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-electric-blue to-purple-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/20">
                            {item.icon}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">{item.title}</h3>
                            <p className="text-sm text-gray-400">{item.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
