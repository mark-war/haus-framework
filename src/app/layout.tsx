import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import Layout from "components/Layout/Layout";
import WhatsAppButton from "components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Haus Framework",
  description:
    "A dynamic, reusable Next.js real estate framework inspired by haus & haus.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans">
        <Layout>
          <main className="flex-grow">{children}</main>
          <WhatsAppButton
            phoneNumber="971501234567" // Replace with your actual WhatsApp number
            message="Hello! I'm interested in your properties and would like to know more."
            position="right"
          />
        </Layout>
      </body>
    </html>
  );
}
