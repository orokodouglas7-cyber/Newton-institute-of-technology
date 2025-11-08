// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Your custom colors
       
        'yellow-500': '#eab308', // Gold
        'navy-blue': '#001f3f',
        'gold': '#d4af37',
        'gray': {
          200: '#e5e7eb',
        }
      },
    },
  },
  plugins: [],
} satisfies Config