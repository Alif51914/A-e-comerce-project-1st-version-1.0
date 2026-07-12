import "./globals.css";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

export const metadata = {
  title: "ARI-J",
  description: "Next.js App with Login/Signup Modal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" data-scroll-behavior="smooth" translate="no" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body suppressHydrationWarning className="min-h-screen overflow-x-hidden">
        <CartProvider>
          <WishlistProvider>
            <TopBar />
            <Header />
            <Navbar />
            <main className="w-full min-h-screen">{children}</main>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}