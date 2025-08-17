import "@/styles/main.scss"
import localFont from 'next/font/local'
import Header from "@/components/layouts/Header/Header";
import Footer from "@/components/layouts/Footer/Footer";


// ----------- Font ------------
const nexa = localFont({
  src: [
    {
      path: '../public/fonts/nexa-bold/NexaLight.otf',
      weight: "300",
      style: 'normal',
    },
    {
      path: '../public/fonts/nexa-bold/NexaBold.otf',
      weight: "700",
      style: 'normal',
    }
  ],
  variable: "--font-nexa",
})

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${nexa.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
