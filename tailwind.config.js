/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "electric-blue": "#3B82F6",
                "soft-cyan": "#60A5FA",
                "tech-purple": "#6366F1",
                "neon-mint": "#10B981",
                "deep-black": "#0B0F19",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                "neon-blue": "0 0 20px rgba(59, 130, 246, 0.5)",
                "neon-purple": "0 0 20px rgba(99, 102, 241, 0.5)",
            },
            animation: {
                "float": "float 6s ease-in-out infinite",
                "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-20px)" },
                },
            },
        },
    },
    plugins: [],
}
