/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif'],
            },
            colors: {
                gold: {
                    50: '#F9F5EB',
                    100: '#F2E8D1',
                    200: '#E4CC9C',
                    300: '#D6B068',
                    400: '#C89434',
                    500: '#B07D1C',
                    600: '#8C6316',
                    700: '#694A10',
                    800: '#45310B',
                    900: '#221805',
                }
            }
        },
    },
    plugins: [],
}
