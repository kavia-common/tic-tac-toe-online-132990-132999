import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tic Tac Toe",
  description: "Play Tic Tac Toe vs player or computer in the browser.",
  applicationName: "Tic Tac Toe",
  keywords: ["tic tac toe", "game", "nextjs", "board game", "AI"],
  authors: [{ name: "Tic Tac Toe Online" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}
