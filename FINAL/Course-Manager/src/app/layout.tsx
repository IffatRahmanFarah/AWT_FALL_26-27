import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Manager",
  description: "React practice problem: Course Manager",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#eef1f4" }}>{children}</body>
    </html>
  );
}
