/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'neon-cyan': '#00f3ff',
                'neon-magenta': '#ff00ff',
            },
            fontFamily: {
                display: ['Orbitron', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            boxShadow: {
                'neon': '0 0 10px #00f3ff, 0 0 20px #00f3ff',
            },
            dropShadow: {
                'neon': '0 0 10px rgba(0, 243, 255, 0.5)',
            }
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
