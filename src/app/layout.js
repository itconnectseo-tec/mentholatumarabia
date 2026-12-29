import Script from "next/script";
import { Poppins, Tajawal, Fraunces } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import SeoTags from "@/components/SeoTags";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mentholatum Arabia",
  url: "https://www.mentholatumarabia.com",
  logo: { "@type": "ImageObject", url: "https://www.mentholatumarabia.com/new/muk logo.webp" },
  description: "Mentholatum - Specialists in family healthcare for over 130 years",
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Mentholatum Arabia",
  url: "https://www.mentholatumarabia.com",
  description: "Mentholatum - Specialists in family healthcare for over 130 years",
  inLanguage: ["en", "ar"],
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.mentholatumarabia.com"),
  title: "Mentholatum - Specialists in family healthcare for over 130 years",
  description: "Mentholatum - Specialists in family healthcare for over 130 years. Quality products for your family.",
  keywords: "mentholatum, healthcare, family health, deep heat, deep freeze",
  openGraph: {
    title: "Mentholatum - Specialists in family healthcare for over 130 years",
    description: "Mentholatum - Specialists in family healthcare for over 130 years. Quality products for your family.",
    type: "website",
    url: "https://www.mentholatumarabia.com",
    images: [{ url: "/new/muk logo.webp" }],
  },
  verification: {
    google: "Mm0FJIzYE2hfD3OE40MX0806nY43LqGsgXEZvw7LLck",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=(window.location.pathname.split("/")[1]==="ar")?"ar":"en";var d=document.documentElement;d.lang=l;d.dir=l==="ar"?"rtl":"ltr";}catch(e){}})();`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            // Tracking loads only on the real domain, so preview copies
            // (e.g. *.vercel.app) don't add test visits to the client's data.
            __html: `if(/(^|\.)mentholatumarabia\.com$/.test(location.hostname))(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WZWN7HH9');`,
          }}
        />
        {/* End Google Tag Manager */}
        <link rel="preconnect" href="https://cdn.mentholatumarabia.com" />
        <link rel="dns-prefetch" href="https://cdn.mentholatumarabia.com" />
        <link rel="preconnect" href="https://api.mentholatumarabia.com" />
        <link rel="dns-prefetch" href="https://api.mentholatumarabia.com" />
        <link rel="preconnect" href="https://ip-api.com" />
        <link rel="preload" as="style" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" />
        <link id="fa-css" rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" media="print" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var l=document.getElementById('fa-css');if(l){l.addEventListener('load',function(){l.media='all'});if(l.sheet){l.media='all'}}})();`,
          }}
        />
        <noscript>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      </head>
      <body className={`${poppins.variable} ${tajawal.variable} ${fraunces.variable} min-h-full flex flex-col font-sans bg-white text-gray-900`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WZWN7HH9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            if (/(^|\.)mentholatumarabia\.com$/.test(location.hostname)) {
              var g = document.createElement('script');
              g.async = true;
              g.src = 'https://www.googletagmanager.com/gtag/js?id=G-HZPGBQZH56';
              document.head.appendChild(g);
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-HZPGBQZH56');
            }
          `}
        </Script>
        <SeoTags />
        <MotionProvider>
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
