import localFont from "next/font/local";
import "./globals.css";

const head = localFont({
  src: [
    { path: "../fonts/bricolage-grotesque-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/bricolage-grotesque-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/bricolage-grotesque-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-head",
  display: "swap",
});
const body = localFont({
  src: [
    { path: "../fonts/hanken-grotesk-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/hanken-grotesk-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/hanken-grotesk-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "SpiritWolf Technologies",
  description:
    "SpiritWolf Technologies is an AI-based technology company building intelligent solutions that help businesses navigate complexity, make better decisions and unlock new opportunities.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
