"use client";

import { BREAKPOINTS } from "@/constants/breakpoints";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { GitHubUserInfo } from "@/services";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Info() {
  const [info, setInfo] = useState<GitHubUserInfo | null>(null);
  const isMobile = useMediaQuery(BREAKPOINTS.isMobile);

  useEffect(() => {
    const controller = new AbortController();

    const fetchInfo = async () => {
      try {
        const res = await fetch("/api/project/info", {
          signal: controller.signal,
        });
        if (res.ok) {
          const { data }: { data: GitHubUserInfo | null } = await res.json();

          setInfo(data ?? null);
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        console.error(error);
      }
    };

    fetchInfo();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    !isMobile && (
      <div className="flex items-center">
        <div className="w-12.5 h-12.5 rounded-full overflow-hidden relative">
          <Image
            src={info?.avatar_url || "/ava.jpg"}
            alt="Avatar"
            fill
            sizes="50px"
            className="object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>
        <div className="ml-4">
          <h3 className="text-[16px] text-foreground font-bold">
            {info?.login}
          </h3>
          <p className="text-[14px] text-muted-foreground">{info?.name}</p>
        </div>
      </div>
    )
  );
}
