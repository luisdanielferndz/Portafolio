module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFFFFF",
        like: "#F3F4F6",
        secondary: "#FAFAFA",
        grayL: "#DCDCDC",
        grayD: "#4B5563",
        dark: "#000000",
        redou: "#ECD7CA",
        carm: "#84591F",
        gray26: "#262626",

        grayCream: "#EFEFEF",
        navy: "#111827",
        cream: "#FEFEF2",

        ax: "#212934",
        aa: "#FFFFFF",
        bb: "#EFEFEF", 
        cc: "#212934",
        dd: "#1D242D",
        ee: "#E9EEF5"
      },
      fontFamily: {
        luxury: ["Cormorant Garamond", "serif"],
        poppins: ["Poppins", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
      },
      animation: {
        signature: "signatureAnim 3.5s 0.2s steps(85) forwards",
      },
      keyframes: {
        signatureAnim: {
          to: { backgroundPosition: "0 -7140px" },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

// #3A3936