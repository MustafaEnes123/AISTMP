/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            // Theme-aware Color Palette using CSS Variables
            colors: {
                // Theme colors
                'theme-bg': 'var(--bg-primary)',
                'theme-bg-secondary': 'var(--bg-secondary)',
                'theme-bg-accent': 'var(--bg-accent)',
                'theme-text': 'var(--text-primary)',
                'theme-text-secondary': 'var(--text-secondary)',
                'theme-accent': 'var(--accent)',
                'theme-border': 'var(--border-color)',

                // Legacy colors (for compatibility)
                paper: 'var(--bg-primary)',
                pencil: 'var(--text-primary)',
                'correction-red': 'var(--accent-secondary)',
                'ballpoint-blue': 'var(--accent)',
                'postit-yellow': 'var(--bg-accent)',
                'card-bg': 'var(--bg-secondary)',

                // Marker colors (static)
                'marker-green': '#c8e6c9',
                'marker-pink': '#f8bbd9',
                'marker-orange': '#ffe0b2',

                // Swiss accent
                'swiss-red': '#FF3000',
            },

            // Theme-aware Fonts
            fontFamily: {
                heading: ['var(--font-heading)'],
                body: ['var(--font-body)'],
                // Specific fonts
                sketch: ['Patrick Hand', 'cursive'],
                swiss: ['Inter', 'sans-serif'],
            },

            // Theme-aware Border Radius
            borderRadius: {
                'theme': 'var(--radius-md)',
                'theme-sm': 'var(--radius-sm)',
                'theme-lg': 'var(--radius-lg)',
                'theme-button': 'var(--radius-button)',
                // Sketch-specific
                'wobbly': '255px 15px 225px 15px / 15px 225px 15px 255px',
                'wobbly-sm': '15px 225px 15px 255px / 225px 15px 255px 15px',
                'wobbly-md': '185px 25px 235px 25px / 25px 205px 25px 215px',
                'wobbly-lg': '295px 10px 265px 20px / 20px 245px 10px 285px',
                'blob': '30% 70% 70% 30% / 30% 30% 70% 70%',
            },

            // Theme-aware Shadows
            boxShadow: {
                'theme': 'var(--shadow-md)',
                'theme-sm': 'var(--shadow-sm)',
                'theme-lg': 'var(--shadow-lg)',
                // Sketch-specific
                'sketch': '4px 4px 0px 0px var(--border-color)',
                'sketch-sm': '2px 2px 0px 0px var(--border-color)',
                'sketch-hover': '2px 2px 0px 0px var(--border-color)',
                'sketch-red': '4px 4px 0px 0px var(--accent-secondary)',
                'sketch-blue': '4px 4px 0px 0px var(--accent)',
                'postit': '3px 3px 0px 0px rgba(0,0,0,0.15)',
            },

            // Animations
            keyframes: {
                jiggle: {
                    '0%, 100%': { transform: 'rotate(-1deg)' },
                    '50%': { transform: 'rotate(1deg)' },
                },
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-0.5deg) scale(1)' },
                    '50%': { transform: 'rotate(0.5deg) scale(1.02)' },
                },
            },
            animation: {
                jiggle: 'jiggle 0.3s ease-in-out',
                wiggle: 'wiggle 0.2s ease-in-out',
            },
        },
    },
    plugins: [],
};
