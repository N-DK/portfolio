import Header from "@/components/Header";
import HomeIndicators from "@/components/HomeIndicators";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <HomeIndicators />
    </>
  );
}
