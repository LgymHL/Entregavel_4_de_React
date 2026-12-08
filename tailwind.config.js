/** @type {import('tailwindcss').Config} */
export default {
  // A diretiva "content" aponta para o index.html e para TODOS os arquivos dentro de src,
  // assim o Tailwind encontra as classes usadas nos componentes e gera só o CSS necessário.
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
