"use client";
import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

// reducedMotion="user": respeita a preferência "reduzir movimento" do sistema do visitante.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}