import { Code, Database, Globe, Layers, Cpu, Brain, Zap, Key } from "lucide-react";

export const skills = [
    { name: "React", icon: Code, level: 90 },
    { name: "TailwindCSS", icon: Layers, level: 95 },
    { name: "Three.js", icon: Globe, level: 75 },
    { name: "Solidity", icon: Key, level: 80 },
    { name: "Web3.js", icon: Database, level: 70 },
    { name: "C++", icon: Cpu, level: 85 },
    { name: "AI/ML", icon: Brain, level: 60 },
    { name: "SaaS", icon: Zap, level: 80 },
];

export const projects = [
    {
        title: "QuickQueue",
        description: "Smart canteen system with digital ordering and real-time queue tracking to reduce wait times.",
        tech: ["React", "Node.js", "Socket.io"],
        image: "/quickqueue.png",
        link: "https://nitg-quickqueue.vercel.app/",
        github: "https://github.com/officialtabalji/nitg-quickqueue"
    },
    {
        title: "Goa Police Helpdesk",
        description: "Automated FIR filing assistance using NLP and sentiment analysis.",
        tech: ["Python", "Flask", "OpenAI API"],
        image: "/police.png",
        link: "https://goa-police-helpdesk.vercel.app",
        github: "https://github.com/officialtabalji/Goa_police_helpdesk"
    },
    {
        title: "ZeroVault",
        description: "Offline-first, zero-knowledge password manager with local AES-256 encryption and no backend.",
        tech: ["React", "Vite", "Tailwind CSS", "Web Crypto API", "IndexedDB"],
        image: "/zerovault.png",
        link: "https://zero-vault-eta.vercel.app/",
        github: "https://github.com/officialtabalji/ZeroVault"
    }

];

export const achievements = [
    {
        title: "Goa Police Hackathon Finalist",
        description: "Developed Goa Police Helpdesk with multilingual support to assist visitors efficiently.",
        icon: "🏆"
    },
    {
        title: "Manipal Hackathon Finalist",
        description: "Top 10 among 500+ teams.",
        icon: "🥈"
    },
    {
        title: "CCRT Scholarship",
        description: "National scholarship holder for Tabla (Classical Music).",
        icon: "🥁"
    },
];
