/** @type {import('tailwindcss').Config} */
module.exports = {
  // Disable dark mode completely
  darkMode: false,
  
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
  ],
  
  theme: {
    extend: {
      backgroundSize: {
        'custom': '50% 50%', 
      },
      colors: {
        'custom-green': '#2fcf9e',
        'custom-blue': '#2a8dfc',
        'custom-pink': '#e95dab',
        'custom-yellow': '#FACC16',
      },
    },
  },
  
  // DaisyUI configuration (light theme only)
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "#EAB308",
          secondary: "#ff00ff",
          accent: "#37CDBE",
          neutral: "#3D4451",
          "base-100": "#FFFFFF", // Forces white background
          info: "#3ABFF8",
          success: "#36D399",
          warning: "#FBBD23",
          error: "#F87272",
        },
      },
    ],
    darkTheme: false, // Explicitly disable dark theme
  },

  plugins: [
    require("daisyui")
  ],
}


// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   darkMode: "class",
//   content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       backgroundSize: {
//         'custom': '50% 50%', 
//       },
//      colors: { // Corrected from 'color' to 'colors'
//         'custom-green': '#2fcf9e',
//         'custom-blue': '#2a8dfc',
//         'custom-pink': '#e95dab',
//         'custom-yellow': '#FACC16',
//       },
//     },
//   },
//   // daisyui: {
//   //   themes: [
//   //     {
//   //       mytheme: {
//   //         primary: "#EAB308",
//   //         secondary: "#ff00ff",
//   //       },
//   //     },
//   //   ],
//   // },
//   plugins: [require("daisyui")],
// };
