import "../styles.css";
import { AuthProvider } from "../components/AuthProvider";
import { SiteChrome } from "../components/SiteChrome";

export const metadata = {
  title: "CraftdIn | Professional Minecraft Network",
  description: "A professional discovery, hiring, and networking platform for Minecraft communities."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AuthProvider>
          <SiteChrome>{children}</SiteChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
