"use client";

import dynamic from "next/dynamic";
import { LibIuhBox } from "@/shared/primitives";
import styles from "./landing.module.css";
import LandingOverlay from "@/app/_components/landing/LandingOverlay";

// Lazy-load canvas animation — splits it from the initial JS bundle
// and prevents it from blocking first paint.
const TechLibraryBackground = dynamic(
  () => import("@/app/_components/landing/TechLibraryBackground"),
  {
    ssr: false,
    loading: () => <LibIuhBox aria-hidden className={styles.backgroundFallback} />,
  }
);

export default function HomePage() {
  return (
    <LibIuhBox className="relative min-h-screen bg-transparent overflow-hidden">
      <TechLibraryBackground />
      <LandingOverlay />
    </LibIuhBox>
  );
}

