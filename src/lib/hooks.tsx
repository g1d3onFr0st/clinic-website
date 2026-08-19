import { useEffect, useState } from "react";

export function useBreakpoint() {
  const getBreakpoint = () => {
    const width = window.innerWidth;

    if (width >= 1024) return "lg";
    if (width >= 768) return "md";
    return "sm";
  };

  const [breakpoint, setBreakpoint] = useState<"sm" | "md" | "lg">(
    getBreakpoint,
  );

  useEffect(() => {
    const handleResize = () => {
      setBreakpoint(getBreakpoint());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return breakpoint;
}
