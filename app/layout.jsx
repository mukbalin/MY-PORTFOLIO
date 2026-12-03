import localFont from "next/font/local";
import Header from "../components/header";
import Footer from "../components/footer";
import CustomCursor from "../components/custom-cursor";
import SmoothScroll from "../components/smooth-scroll";
import "lenis/dist/lenis.css";
import "./globals.css";
const outfit = localFont({
  src: "./fonts/outfit.woff2",
  variable: "--font-body",
  weight: "400 800",
  display: "swap",
});
const display = localFont({
  src: "./fonts/bebas.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});
export const metadata = {
  title: {
    default: "Mukhtar Bello | Creative Web Developer",
    template: "%s | Mukhtar Bello",
  },
  description:
    "Mukhtar Bello is a creative web developer turning good ideas into thoughtful, interactive experiences for the web.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${display.variable}`}>
        <SmoothScroll>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <CustomCursor />
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
