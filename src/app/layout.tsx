import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaShop — Mini e-commerce",
  description: "Démonstration full stack : Spring Boot + PostgreSQL + Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ToastProvider>
          <CartProvider>
            <Header />
            <main className="container main">{children}</main>
            <footer className="footer">
              <div className="container">
                NovaShop · Spring Boot · PostgreSQL · Next.js ·{" "}
                <a href="/api-docs" target="_blank" rel="noreferrer">Documentation API</a>
              </div>
            </footer>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
