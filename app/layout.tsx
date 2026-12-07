import type { Metadata } from "next";
import { Ubuntu } from "next/font/google";
import "./globals.css";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu",
});

export const metadata: Metadata = {
  title: "QA Tester Portfolio",
  description:
    "Automated and manual software testing: Selenium, Postman, Jira, Cypress and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={ubuntu.variable}>
      <body className="wrap min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
