import Profile from "@/app/components/Profile";
import Showcase from "./components/Showcase";
import Project from "./components/Project";
import Contact from "./components/Contact";
import FullPageWrapper from "../components/FullPageWrapper";

export default async function Home() {
  return (
    <main>
      <FullPageWrapper>
        <Profile />
        <Showcase />
        <Project />
        <Contact />
      </FullPageWrapper>
    </main>
  );
}
