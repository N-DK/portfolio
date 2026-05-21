"use client";

import WrapperContent from "@/components/WrapperContent";
import WrapperSection from "../../components/WrapperSection";
import ProjectItem from "@/components/ProjectItem";
import { useRepoQuery } from "@/queries/repo.query";
import type { GitHubRepoWithLanguages } from "@/services";
import Info from "@/components/Info";

function ProjectSkeleton() {
  return (
    <div className="rounded-xl border border-foreground/10 p-5 flex flex-col gap-3 animate-pulse">
      <div className="h-5 w-3/4 bg-foreground/10 rounded" />
      <div className="h-3 w-full bg-foreground/10 rounded" />
      <div className="h-3 w-2/3 bg-foreground/10 rounded" />
      <div className="flex items-center gap-4 mt-auto pt-2">
        <div className="h-3 w-10 bg-foreground/10 rounded" />
        <div className="h-3 w-10 bg-foreground/10 rounded" />
        <div className="h-3 w-16 bg-foreground/10 rounded ml-auto" />
      </div>
    </div>
  );
}

export default function Project() {
  const { data, isLoading } = useRepoQuery();

  const repos: GitHubRepoWithLanguages[] = data?.data || [];

  return (
    <WrapperSection className="lg:w-[75%] xl:w-[75%]" id="projects">
      <WrapperContent
        title="Projects."
        des="These are my open source projects which are fetched directly from Github. If you're a developer, feel free to make a pull request!"
        info={<Info />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <ProjectSkeleton key={i} />
              ))
            : repos.map((repo, index) => (
                <ProjectItem
                  key={repo.id}
                  title={repo.name}
                  des={repo.description || ""}
                  languages={repo.languages}
                  star={repo.stargazers_count || 0}
                  folk={repo.forks_count || 0}
                  index={index}
                />
              ))}
        </div>
      </WrapperContent>
    </WrapperSection>
  );
}
