import Profile from "@/app/_ui/Profile";
import Showcase from "./_ui/Showcase";
import Project from "./_ui/Project";
import Contact from "./_ui/Contact";
import FullPageWrapper from "../components/FullPageWrapper";
import Info from "@/components/Info";

export default async function Home() {
  return (
    <main>
      <FullPageWrapper>
        <Profile />
        <Showcase />
        <Project info={<Info />} />
        <Contact />
      </FullPageWrapper>
    </main>
  );
}
