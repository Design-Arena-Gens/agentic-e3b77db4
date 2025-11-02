export const metadata = {
  title: "Axiom AI Marketing",
  description: "AI-native B2B marketing platform",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-white/10 selection:text-white">
        {children}
      </body>
    </html>
  );
}
