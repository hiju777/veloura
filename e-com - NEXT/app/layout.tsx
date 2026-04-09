import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ReactNode } from 'react';
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: 'Sha_kart | e_com',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800 min-h-screen flex flex-col">

        
        <Navbar />

        <Toaster position="top-center" />

        <main className="flex-1 w-full px-2 sm:px-4">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
