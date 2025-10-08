"use client";

import Nav from "@/layout/nav";
import Footer from "@/components/Footer";
import "../globals.css";
import "../general.css";
import Header from "@/components/new-design/Header/Header";
import Suppliers from "@/components/new-design/Suppliers";
import Newsletter from "@/components/new-design/Newsletter";
import { Provider } from "react-redux";
import { store } from "@/config/store";
import { ToastContainer } from "@/components/ToastContainer/ToastContainer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <ToastContainer />
      <html lang="en">
        <body className="min-h-screen ">
          <main className="min-h-screen bg-gray-50">
            <Header />
            {children}
            <Suppliers />
            <Newsletter />
            <Footer />
          </main>
          {/*
          <main className="relative flex flex-col min-h-screen">
  
          <div className="w-full">
            <Nav />
          </div>
          <div className="flex-1 mx-auto w-full max-w-[1440px] ">
            {children}
          </div>
          <div className="w-full">
            <Footer />
          </div>
        </main>
          */}
        </body>
      </html>
    </Provider>
  );
}
