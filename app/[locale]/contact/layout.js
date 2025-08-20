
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
    <>
      {children}
    </>
  );
}
