/* SEO*/
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Per-Gratiam - Professional Counselling Services",
  description:
    "Offering professional counselling services including life coaching, addiction counselling, trauma-informed care, and more.",
  keywords:
    "counselling, life coaching, addiction counselling, trauma care, workplace counselling, career coaching",
  authors: [{ name: "206CE", url: "https://206ce.github.io" }],
  metadataBase: new URL("https://206ce.github.io"),

  /* BUG */
  openGraph: {
    title: "",
    description: "",
    url: "",
    siteName: "",
    images: [
      {
        url: "/default-og.png",
        width: 1200,
        height: 630,
        alt: "Per-Gratiam Banner",
      },
    ],
    type: "website",
  },
  /* BUG */
  twitter: {
    card: "summary_large_image",
    site: "@", // Your Twitter handle
    description: "",
    images: ["/"],
  },
  icons: {
    icon: "/",
  },
};

/* CSS */
import "./globals.css";

/* FONT */
import { Josefin_Sans } from "next/font/google";

const josefin = Josefin_Sans({
  /* other subsets are arabic or mandirin etc.*/
  subsets: ["latin"],
  /* different weights are different bold ness, cant remember.  */
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  /* this is a valriable name used in css just something tailwind uses, dont know why */
  variable: "--font-josefin",
});

/* LAYOUT */
import Container from "@/_Components/Layout/Container";

/* LOGO */
import Logo from "@/_Components/Content/Logo";

/* NAV */
import Navigation from "@/_Components/Nav/Navigation";

const nItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    dropdown: [
      { label: "Life Coaching", href: "/services/life" },
      { label: "Addiction Counselling", href: "/services/addiction" },
      { label: "Trauma-Informed Care", href: "/services/trauma" },
      {
        label: "Workplace & Employee Counselling",
        href: "/services/workplace",
      },{ label: "Career Coaching", href:"/services/career"},
      { label: "24/7 Crisis Control", href: "/services/crisis" },
    ],
  },
  { label: "Testimonials", href: "testimonials" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

/* CTA */
import Cta from "@/_Components/Ctas/Cta";



/* SOCIAL */
import Social from "@/_Components/Nav/Social";

const social = [
  "1","2"
];

/* CONTACT INFO */
import ContactInfo from "@/_Components/Content/ContactInfo";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${josefin.className} antialiased`}>
        {/* BACKGROUND */}
        <div className="bg-(--bg-primary)"></div>
        {/* HEADER */}
        <Container
          as={"header"}
          className="flex flex-row fixed bg-(--bg-primary) left-0 top-0 items-center w-full border-b border-(--border)"
        >
          {/* LOGO */}
          <div className="mx-2 shrink-0">
            <Logo
              text="Per-Gratiam"
              imagePath="/perGratiam_Logo.png"
              size={100}
            />
          </div>
          {/* NAV */}
          <Navigation items={nItems} itemClassName=" btn mx-2 md:text-2xl lg:text-2xl  " />
          {/* CTA  */}
          <Cta
            ctas={[{ label: "Contact Now!", href: "/contact" }]}
            itemClassFormat="hidden md:block btn ml-20 border p-5"
          />
          {/* LANG */}
        </Container>
        <div className="mb-15"></div>
        {children}
        {/* FOOTER */}
        <Container as={"footer"} className="p-3 flex flex-col border-t boreder-(--border)">
          {/* CTA Horizontal */}
          {/* PRIVACY */}
          {/* TERMS */}
          {/* TRUST (badges) */}
          {/* SOCIAL */}
          <Social urls={social} linkStyle="" />
          {/* CONTACT INFO */}
          <ContactInfo cellphone="" email="" />
          {/* COPY */}
        </Container>
      </body>
    </html>
  );
}
