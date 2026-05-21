import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | Khoa Ngo.",
    default: "Portfolio | Khoa Ngo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
