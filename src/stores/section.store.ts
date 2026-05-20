"use client";

import { create } from "zustand";

export type SectionId = "profile" | "showcases" | "projects" | "contact";

type SectionState = {
  activeSection: SectionId;
  setActiveSection: (section: SectionId) => void;
  syncFromLocation: () => void;
};

function replaceHash(hash: string) {
  if (typeof window === "undefined") return;
  if (window.location.hash === hash) return;
  history.replaceState(null, "", hash);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function readSectionFromHash(): SectionId {
  const raw = (
    typeof window === "undefined" ? "" : window.location.hash.replace("#", "")
  ).toLowerCase();

  if (raw === "showcases") return "showcases";
  if (raw === "projects") return "projects";
  if (raw === "contact") return "contact";
  return "profile";
}

export const useSectionStore = create<SectionState>((set) => ({
  activeSection: "profile",
  setActiveSection: (section) => {
    set({ activeSection: section });
    replaceHash(`#${section}`);
  },
  syncFromLocation: () => {
    set({ activeSection: readSectionFromHash() });
  },
}));

let isInitialized = false;
if (typeof window !== "undefined" && !isInitialized) {
  isInitialized = true;
  // Initialize once, keep store in sync with back/forward and manual hash edits.
  useSectionStore.getState().syncFromLocation();
  window.addEventListener("hashchange", () => {
    useSectionStore.getState().syncFromLocation();
  });
}
