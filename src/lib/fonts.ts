import localFont from "next/font/local";

export const alexandria = localFont({
  src: [
    { path: "../fonts/alexandria-arabic-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/alexandria-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-alexandria",
  display: "swap",
});
export const unbounded = localFont({
  src: "../fonts/unbounded-latin-wght-normal.woff2",
  weight: "200 900",
  variable: "--font-unbounded",
  display: "swap",
});
export const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
export const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});
