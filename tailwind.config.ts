// import type { Config } from 'tailwindcss'

// const config: Config = {
//     content: [
//         "./src/**/*.{js,jsx,ts,tsx}",
//     ],
//     plugins: [],
// }

// export default config
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['"Cabinet Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
