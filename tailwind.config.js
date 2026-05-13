/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './*.md',
    './blog/**/*.md',
    './.vitepress/**/*.{js,ts,vue}'
  ],
  theme: {
    extend: {}
  },
  plugins: []
}
