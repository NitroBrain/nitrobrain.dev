/** @type {import('tailwindcss').Config} */
import nitroui from "@nitrobrain/ui/tailwind";

export default {
  presets: [nitroui],
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./node_modules/@nitrobrain/ui/dist/**/*.{js,mjs,cjs}"],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}
