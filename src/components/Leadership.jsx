import { motion } from "framer-motion";
import { Users, Globe } from "lucide-react";

export default function Leadership() {
    const roles = [
        {
            title: "Blockchain Lead",
            org: "Coding Club, NIT Goa",
            icon: <Users className="w-8 h-8 text-electric-blue" />,
            description: [
                "Lead blockchain initiatives, workshops, and developer training.",
                "Mentor juniors in Web3 fundamentals, smart contracts, and decentralized application development.",
                "Organize hands-on sessions and contribute to building a strong blockchain culture within the campus tech community."
            ]
        },
        {
            title: "Blockchain Lead",
            org: "Google Developer Groups (GDG) NIT Goa",
            icon: <Globe className="w-8 h-8 text-neon-mint" />,
            description: [
                "Represent and lead blockchain efforts within GDG NIT Goa.",
                "Conduct sessions on Ethereum, Solidity, and Web3 tooling.",
                "Help students build real-world blockchain projects and stay updated with industry trends."
            ]
        }
    ];

    return (
        <section id="leadership" className="min-h-screen py-20 px-8 flex flex-col items-center justify-center relative">
            <div className="max-w-6xl w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center"
                >
                    <span className="text-electric-blue">03.</span> Leadership & Community
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {roles.map((role, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:bg-white/5 transition-all duration-300 border border-white/10 hover:border-electric-blue/30"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                                {role.icon}
                            </div>

                            <div className="mb-6">
                                <div className="bg-white/5 w-fit p-3 rounded-xl mb-4 text-electric-blue border border-white/10 group-hover:border-electric-blue/50 transition-colors">
                                    {role.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-electric-blue transition-colors">{role.title}</h3>
                                <p className="text-neon-mint font-medium">{role.org}</p>
                            </div>

                            <ul className="space-y-3">
                                {role.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-electric-blue/50 group-hover:bg-electric-blue transition-colors" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
