import "./globals.css";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Loopla Events",
  description: "Technical test app",
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased max-w-3xl mx-auto p-6">
        <nav className="mb-6 flex gap-4">
          <a href="/" className="underline">Home</a>
          <a href="/create" className="underline">Create</a>
        </nav>
        {children}
         <Toaster position="top-right" />
      </body>
    </html>
  );
}