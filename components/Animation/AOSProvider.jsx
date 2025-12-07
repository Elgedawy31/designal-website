"use client";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSProvider({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Avoid rendering until mounted to prevent AOS DOM mutations from
  // differing between server and client during hydration.
  if (!mounted) return null;

  return <>{children}</>;
}
