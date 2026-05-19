import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Explore my projects and contributions on GitHub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
