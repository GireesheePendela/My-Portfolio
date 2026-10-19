/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors';

// Theme tokens live in src/index.css as RGB triplets and flip under `.dark`.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

// Neutral surfaces, text and borders, shared by the slate and gray scales.
const neutralBg = { 50: token('bg-subtle'), 100: token('bg-muted'), 200: token('bg-muted-2') };
const neutralText = {
  400: token('text-faint'),
  500: token('text-faint'),
  600: token('text-body'),
  700: token('text-strong-3'),
  800: token('text-strong-2'),
  900: token('text-strong'),
};
const neutralBorder = { 100: token('line-soft'), 200: token('line'), 300: token('line-strong') };

// Single accent: blue and purple both resolve to indigo, so the old two-tone
// gradients collapse into one calm accent. Light tints flip in dark mode.
const accentBg = { 50: token('tint-50'), 100: token('tint-100'), 200: token('tint-200') };
const accentText = {
  600: token('accent-text'),
  700: token('accent-text'),
  800: token('accent-text'),
  900: token('accent-text-strong'),
};

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./Pages/**/*.{js,ts,jsx,tsx}",
    "./Components/**/*.{js,ts,jsx,tsx}",
    "./*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        blue: colors.indigo,
        purple: colors.indigo,
      },
      backgroundColor: {
        white: token('bg-surface'),
        slate: neutralBg,
        gray: neutralBg,
        blue: accentBg,
        purple: accentBg,
        green: { 100: token('success-bg') },
        amber: { 100: token('warning-bg') },
        yellow: { 100: token('warning-bg') },
      },
      textColor: {
        slate: neutralText,
        gray: neutralText,
        blue: accentText,
        purple: { 800: token('accent-text') },
        green: { 600: token('success-text'), 800: token('success-text') },
        amber: { 800: token('warning-text') },
        yellow: { 800: token('warning-text') },
      },
      borderColor: {
        slate: neutralBorder,
        gray: neutralBorder,
        blue: { 200: token('tint-border'), 300: token('tint-border') },
      },
      gradientColorStops: {
        white: token('bg-surface'),
        slate: { 50: token('bg-subtle') },
        blue: { 50: token('tint-50'), 100: token('tint-100'), 200: token('tint-200') },
        purple: { 50: token('tint-50'), 100: token('tint-100'), 200: token('tint-200') },
        amber: { 200: token('tint-200') },
      },
    },
  },
  plugins: [],
}
