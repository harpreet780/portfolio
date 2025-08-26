/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        gradientShift: {
          "0%, 100%": { transform: "translateX(0) rotate(0deg)" },
          "25%": { transform: "translateX(-5px) rotate(1deg)" },
          "50%": { transform: "translateX(0) rotate(0deg)" },
          "75%": { transform: "translateX(5px) rotate(-1deg)" },
        },
        float: {
          "0%": { transform: "translateY(100vh) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100px) rotate(360deg)", opacity: "0" },
        },
        techFloat: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "25%": { transform: "translateY(-15px) rotate(2deg)" },
          "50%": { transform: "translateY(-5px) rotate(-1deg)" },
          "75%": { transform: "translateY(-20px) rotate(3deg)" },
        },
      },
      animation: {
        gradientShift: "gradientShift 12s ease-in-out infinite",
        float: "float 8s linear infinite",
        techFloat: "techFloat 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
