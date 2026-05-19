import {
  FADE_UP_VARIANTS,
  NOTIFICATION_VARIANTS,
  PAGE_TRANSITION_VARIANTS,
  PROGRESS_BAR_VARIANTS,
} from "@/constants/animation";
import { Variants } from "framer-motion";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export const useMotion = () => {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const disableAnimation = !isMounted;
  const pageTransitionVariants: Variants = disableAnimation
    ? {}
    : PAGE_TRANSITION_VARIANTS;
  const fadeUpVariants: Variants = disableAnimation ? {} : FADE_UP_VARIANTS;
  const notificationVariants: Variants = disableAnimation
    ? {}
    : NOTIFICATION_VARIANTS;
  const progressBarVariants: Variants = disableAnimation
    ? {}
    : PROGRESS_BAR_VARIANTS;

  return {
    isMounted,
    disableAnimation,
    pageTransitionVariants,
    fadeUpVariants,
    notificationVariants,
    progressBarVariants,
  };
};
