import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goal Tracker – TCS NQT & System Design Preparation",
  description:
    "Structured multi-goal preparation tracker for TCS NQT (60-Day Plan) and System Design (40-Day Roadmap) with sprint progress, interactive practice, and persistent analytics.",
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasClerk =
    Boolean(publishableKey) && !publishableKey?.includes("your_clerk");

  const content = (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans min-h-screen antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );

  if (hasClerk) {
    return <ClerkProvider telemetry={false}>{content}</ClerkProvider>;
  }

  return content;
}
