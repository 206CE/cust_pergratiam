/* This is my Logo component */
import Logo from "@/Components/Content/Logo";

/* This is my Navigation component  */
import Navigation from "@/Components/Nav/Navigation";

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
      },
      { label: "24/7 Crisis Control", href: "/services/crisis" },
    ]}, 
    {label:"Testimonials",href:"testimonials"},
    {label:"Resources",href:"/resources"},
    {label:"Contact",href:"/contact"},
  
];
/*          <nav className="fixed flex flex-row">
            
            <Link href={"/services/career"}>
              Workplace & Employee Counselling
            </Link>
            <Link href={"/services/crisis"}>24/7 Crisis Control</Link>
            <Link href={"/testimonials"}>Testimonials</Link>
            <Link href={"/resources"}>Resources</Link>
            <Link href={"/Contact"}>Contact</Link>
          </nav> */

/* This is what next use to do meta data for SEO */
import type { Metadata } from "next";

/* This is where the CSS file is where the styling comes from */
import "./globals.css";

/* next component replacing <img />  */
import Image from "next/image";

/* next component replacing <a /> */
import Link from "next/link";

/* OLD: */
/* This is a google font name that I am importing from next/font/google */
import { Josefin_Sans } from "next/font/google";

/* declaring a variable called josefin */
const josefin = Josefin_Sans({
  /* other subsets are arabic or mandirin etc.*/
  subsets: ["latin"],
  /* different weights are different bold ness, cant remember.  */
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  /* this is a valriable name used in css just something tailwind uses, dont know why */
  variable: "--font-josefin",
});

/* SearchEngineOptimization */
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${josefin.variable} antialiased`}>
        <div>Background</div>
        <header>
          {/* LOGO */}
          <Logo
            text="Per-Gratiam"
            imagePath="/perGratiam_Logo.png"
            size={100}
          />

          {/* Navigation */}
          <Navigation items={nItems} />
        </header>
        {/* Analitics Google analitics & Sentry */}
        <header>
          {/* Notifications */}
          {/* CallToAction (advertisement) */}
        </header>
        {children}
        <footer>
          {/* CTA Horizontal (advertisement) */}
          {/* Left Bottom Social Media menu or links */}
          {/* Right Bottom ... */}
          {/* Copy Write our trademark*/}
        </footer>
      </body>
    </html>
  );
}
