import { Shell } from "./components/layout/shell";
import { Biography } from "./pages/Biography";
import { Contact } from "./pages/Contact";
import { Introduction } from "./pages/Introduction";
import { Procedures } from "./pages/Procedures";
import { Surgeries } from "./pages/Surgeries";

export default function App() {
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
