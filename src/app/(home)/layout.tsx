import Header from "@/components/Header";
import NextSection from "@/components/NextSection";
import PageIndicator from "@/components/PageIndicator";
import ScrollDownIndicator from "@/components/ScrollDownIndicator";
import SocialMediaIndicator from "@/components/SocialMediaIndicator";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <NextSection />
      <PageIndicator />
      <ScrollDownIndicator />
      <SocialMediaIndicator />
    </>
  );
}

