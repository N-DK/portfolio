import Profile from "@/app/components/Profile";
import Showcase from "@/app/components/Showcase";
import Project from "@/app/components/Project";
import Contact from "@/app/components/Contact";
import FullPageWrapper from "@/components/FullPageWrapper";
import HomeContent from "./_ui/HomeContent";

export default async function Home() {
  return (
    <HomeContent>
      <FullPageWrapper>
        <Profile />
        <Showcase />
        <Project />
        <Contact />
      </FullPageWrapper>
    </HomeContent>
  );
}
