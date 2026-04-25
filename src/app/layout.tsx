import type { Metadata } from "next";
import "./globals.css";

import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Akhil Gurijala - AI Systems Engineer & Vibe Coder",
  description:
    "Self-taught systems thinker and relentless problem solver with hands-on experience building n8n workflows for automation and deploying AI models on serverless GPUs.",
  keywords: [
    "Akhil Gurijala",
    "AI Engineer",
    "Vibe Coder",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Automation",
  ],
  openGraph: {
    title: "Akhil Gurijala - AI Systems Engineer & Vibe Coder",
    description:
      "Self-taught systems thinker with hands-on experience in AI/ML deployment and full-stack development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
