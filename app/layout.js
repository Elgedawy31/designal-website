import "@/styles/main.scss"
import localFont from "next/font/local"
import Header from "@/components/layouts/Header/Header"
import Footer from "@/components/layouts/Footer/Footer"

// ----------- Font Type ------------  //
const nexa = localFont({
  src: [
    { path: "../public/fonts/nexa-bold/NexaLight.otf", weight: "300", style: "normal" },
    { path: "../public/fonts/nexa-bold/NexaBold.otf", weight: "700", style: "normal" }
  ],
  variable: "--font-nexa",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
})

// ----------- Metadata ------------  //
export const metadata = {
  title: "Designal Engineering - Trusted Construction Partner",
  description: "We develop landmark real estate projects delivering lasting value to investors and communities.",
  keywords: ["construction", "real estate", "architecture", "engineering"],
  openGraph: {
    title: "Designal Engineering - Trusted Construction Partner",
    description: "Delivering landmark real estate projects with lasting value.",
    url: "https://yourdomain.com",
    siteName: "Designal Engineering",
    images: [
      {
        url: "https://yourdomain.com/images/logo.webp", 
        width: 1200,
        height: 630,
        alt: "Designal Engineering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={nexa.variable}>
        <Header />
          {children}
        <Footer />
      </body>
    </html>
  )
}
