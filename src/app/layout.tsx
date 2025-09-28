"use client";

import "./globals.css";
import { ContextProvider } from "@/providers/WalletContextProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <ContextProvider>{children}</ContextProvider>
      </body>
    </html>
  );
}
