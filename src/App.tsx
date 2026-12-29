import { useEffect } from "react";
import { Shell } from "./components/layout/shell";
import { Biography } from "./pages/Biography";
import { Contact } from "./pages/Contact";
import { Introduction } from "./pages/Introduction";
import { Procedures } from "./pages/Procedures";
import { Surgeries } from "./pages/Surgeries";
import { useAppStore } from "./lib/appStore";

export default function App() {
  const hydrate = useAppStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Shell>
      <Introduction />
      <Biography />
      <Surgeries />
      <Procedures />
      <Contact />
    </Shell>
  );
}
