"use client";

import { useEffect, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Showcase, ShowcaseListItem } from "@/services";

async function fetchShowcaseList(): Promise<ShowcaseListItem[]> {
  const res = await fetch("/api/showcase");
  if (!res.ok) throw new Error("Failed to load showcases");
  return (await res.json()) as ShowcaseListItem[];
}

async function fetchShowcaseDetail(slug: string): Promise<Showcase> {
  const res = await fetch(`/api/showcase/${slug}`);
  if (!res.ok) throw new Error("Failed to load showcase");
  return (await res.json()) as Showcase;
}

export function useShowcasesQuery(enabled: boolean = true) {
  return useQuery({
    queryKey: ["showcases"],
    queryFn: fetchShowcaseList,
    enabled,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

export function useShowcaseDetailQuery(slug: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["showcase", slug],
    queryFn: () => fetchShowcaseDetail(slug),
    enabled: enabled && !!slug,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

export function useShowcasePager(slug: string) {
  const queryClient = useQueryClient();

  const showcasesQuery = useShowcasesQuery(true);
  const showcaseQuery = useShowcaseDetailQuery(slug, true);

  const list = useMemo(() => showcasesQuery.data ?? [], [showcasesQuery.data]);

  const index = useMemo(
    () => list.findIndex((i) => i.slug === slug),
    [list, slug],
  );

  const prev = index > 0 ? list[index - 1] : null;
  const next = index >= 0 && index < list.length - 1 ? list[index + 1] : null;

  useEffect(() => {
    if (prev?.slug) {
      queryClient.prefetchQuery({
        queryKey: ["showcase", prev.slug],
        queryFn: () => fetchShowcaseDetail(prev.slug),
      });
    }
    if (next?.slug) {
      queryClient.prefetchQuery({
        queryKey: ["showcase", next.slug],
        queryFn: () => fetchShowcaseDetail(next.slug),
      });
    }
  }, [prev?.slug, next?.slug, queryClient]);

  return {
    list,
    showcase: showcaseQuery.data,
    isLoading: showcasesQuery.isLoading || showcaseQuery.isLoading,
    prev,
    next,
  };
}
