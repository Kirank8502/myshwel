/** @type {import('tailwindcss').Config} */
module.exports = {
    prefix: "tw-", // prevents Bootstrap conflict
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
        fontFamily: {
            serif: ['var(--font-playfair)', 'serif'], // Use Playfair Display
            sans: ['var(--font-inter)', 'sans-serif'],
        },
        colors: {
            gold: '#b9a68d',
        }
        },
    },
}