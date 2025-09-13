// app/layout.tsx
import Nav from "@/layout/nav";
import Footer from "@/components/Footer";
import "../globals.css";
import "../general.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen ">
        <main className="relative flex flex-col min-h-screen">
          {/* Full-width navbar */}
          <div className="w-full">
            <Nav />
          </div>

          {/* Centered content */}
          <div className="flex-1 mx-auto w-full max-w-[1440px] ">
            {children}
          </div>

          {/* Full-width footer */}
          <div className="w-full">
            <Footer />
          </div>
        </main>
      </body>
    </html>
  );
}
