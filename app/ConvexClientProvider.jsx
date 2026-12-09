
"use client";

import React, { useMemo } from "react";
import {
  ConvexProvider,
  ConvexReactClient,
} from "convex/react";

function ConvexClientProvider({ children }) {
  const convex = useMemo(() => {
    const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

    if (!convexUrl) {
      throw new Error(
        "Zorqen configuration error: NEXT_PUBLIC_CONVEX_URL is missing. Check your Cloudflare build variables."
      );
    }

    return new ConvexReactClient(convexUrl);
  }, []);

  return (
    <ConvexProvider client={convex}>
      {children}
    </ConvexProvider>
  );
}

export default ConvexClientProvider;
