import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
};

export const metadata: Metadata = {
  title: "Abdul Ahad | CSE Graduate & IoT Developer",
  description:
    "Abdul Ahad — Computer Science and Engineering graduate from Daffodil International University and IoT & Embedded Systems researcher. Experienced in data analytics, machine learning, and hardware prototyping. Open to opportunities.",
  authors: [{ name: "Abdul Ahad" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Abdul Ahad | CSE Graduate & IoT Developer",
    description:
      "CSE graduate and IoT & Embedded Systems researcher from Daffodil International University. Data analytics, machine learning, IoT and embedded systems.",
    images: ["/abdul-ahad.jpeg"],
    siteName: "Abdul Ahad",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Ahad | CSE Graduate & IoT Developer",
    description:
      "CSE graduate and IoT & Embedded Systems researcher from Daffodil International University.",
    images: ["/abdul-ahad.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Ahad",
  jobTitle: "IoT & Embedded Systems Researcher",
  description:
    "Computer Science and Engineering graduate with experience in data analytics, machine learning, IoT and embedded systems.",
  email: "mailto:contactwithnirjon@gmail.com",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Daffodil International University" },
    { "@type": "CollegeOrUniversity", name: "Patuakhali Government College" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  knowsAbout: [
    "IoT",
    "Embedded Systems",
    "Machine Learning",
    "Data Analytics",
    "Computer Networking",
  ],
  sameAs: [
    "https://www.linkedin.com/in/abdul-ahad-01b71935b",
    "https://github.com/nirjon3",
    "https://youtube.com/@potatobikers",
    "https://wa.me/qr/FEOXOVW4V3L4B1",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FAF9F6] text-[#1E201E] font-sans leading-relaxed antialiased selection:bg-[#556B2F]/20 selection:text-[#1E201E]">
        {children}
      </body>
    </html>
  );
}
