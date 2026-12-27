"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Keep bookmarks to the tools that used to live on the homepage working.
export default function HomeAnchors() {
  const router = useRouter();
  useEffect(() => {
    function followBookmark() {
      if (location.hash === "#studio") router.replace("/work#studio");
      if (location.hash === "#plan") router.replace("/services#plan");
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, [router]);
  return null;
}
