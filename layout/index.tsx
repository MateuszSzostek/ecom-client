// app/layout.tsx
import Footer from "./footer";
import Nav from "./nav";
import "../globals.css";
import "../general.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main className="relative">
          <Nav />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
