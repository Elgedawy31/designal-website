import "@/styles/main.scss";
import "animate.css";
import localFont from "next/font/local";
import Header from "@/components/layouts/Header/Header";
import { NextIntlClientProvider } from "next-intl";
import ScrollToTop from "@/components/Scroller/Scroller";
import FloatingContact from "@/components/FloatingContact/FloatingContact";
import AOSProvider from "@/components/Animation/AOSProvider";
import Footer from "@/components/layouts/Footer/Footer";

// ----------- Fonts ------------  //
const nexa = localFont({
  src: [
    {
      path: "../../public/fonts/nexa-bold/NexaLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/nexa-bold/NexaBold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-nexa",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const alexandria = localFont({
  src: [
    {
      path: "../../public/fonts/alexandria/Alexandria-VariableFont_wght.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/alexandria/Alexandria-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-alexandria",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

// ----------- Metadata ------------  //
export const metadata = {
  title: "Designal Engineering - Trusted Construction Partner",
  description:
    "We develop landmark real estate projects delivering lasting value to investors and communities.",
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
};

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  console.log("Current locale:", locale);

  let messages;
  try {
    messages = (await import(`../messages/${locale}.json`)).default;
    // messages = (await import(`@app/messages/${locale}.json`)).default;
  } catch (error) {
    console.error(`Failed to load messages for locale: ${locale}`, error);
  }

  return (
    <html dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="UTC"
      >
        <body
          className={locale === "ar" ? alexandria.className : nexa.className}
        >
          <Header />
          <main>
            <AOSProvider>{children}</AOSProvider>
            <ScrollToTop />
            <FloatingContact />
          </main>
          <Footer />
        </body>
      </NextIntlClientProvider>
    </html>
  );
}
