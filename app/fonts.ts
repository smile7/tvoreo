import localFont from "next/font/local";

export const display = localFont({
  src: "./fonts/Geologica.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
  preload: true,
});

export const body = localFont({
  src: "./fonts/Onest.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
  preload: true,
});
