import type { Metadata, Viewport } from "next";
import { EB_Garamond, Figtree } from "next/font/google";
import { themeScript } from "@/lib/theme";
import type { ReactNode } from "react";
import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/layout/PageTransition";
import Footer from "@/components/layout/Footer";
import { resumeProfile } from "@/data/resume";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} | Software Engineer`, template: `%s | ${siteName}` },
  description: siteDescription,
  // "./" resolves against each page's own path, so canonical and og:url always agree.
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName, url: "./", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffeb" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

// Downloaded at build time and served from this site, with size-matched fallbacks so text does not jump when they load.
const garamond = EB_Garamond({ subsets: ["latin"], weight: "400", variable: "--font-eb-garamond-file" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree-file" });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets data-theme before React loads, so the server markup differs on purpose.
    <html lang="en" className={`${garamond.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" className="page">
          <Container><PageTransition>{children}</PageTransition></Container>
        </main>
        <Footer>
          <Container className="footer-content">
            <p>
              © 2026 Mauricio Callahan. Code licensed under{" "}
              <a href="https://github.com/MauricioCallahan/portfolio/blob/main/LICENSE">
                MIT
              </a>
              .
            </p>
            <section id="get-in-touch" className="footer-contact" aria-labelledby="footer-contact-title">
              <h2 id="footer-contact-title">Get in touch</h2>
              <div className="footer-socials">
                <a href="https://cal.com/mauricio-callahan/15min" target="_blank" rel="noopener noreferrer" aria-label="Schedule a chat (opens in a new tab or window)" title="Schedule a chat (opens in a new tab or window)">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </a>
                <a href={`mailto:${resumeProfile.email}`} aria-label="Email" title="Email">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 6 9 7 9-7" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/mauricio-callahan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab or window)" title="LinkedIn (opens in a new tab or window)">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.79-1.52 2.98 0 3.58 1.96 3.58 4.51v5.26Z" />
                  </svg>
                </a>
                <a href={resumeProfile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab or window)" title="GitHub (opens in a new tab or window)">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                  </svg>
                </a>
              </div>
            </section>
          </Container>
        </Footer>
      </body>
    </html>
  );
}
