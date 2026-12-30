import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AIUB Course Registration",
  description: "AWT Final Lab Task 1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
