"use client";

import dynamic from "next/dynamic";
import type { MutableRefObject } from "react";
import type { PrintingToolpaths } from "@/lib/printing/generateToolpaths";
import { PrintingFallback } from "./PrintingFallback";

const PrintingScene = dynamic(() => import("./PrintingScene"), {
  ssr: false,
  loading: () => <PrintingFallback />,
});

interface PrintingSceneLoaderProps {
  progressRef: MutableRefObject<number>;
  toolpaths: PrintingToolpaths;
  setInvalidate: (invalidate: () => void) => void;
}

export function PrintingSceneLoader(props: PrintingSceneLoaderProps) {
  return <PrintingScene {...props} />;
}

