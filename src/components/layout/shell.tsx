import { useAppStore } from "@/lib/appStore";
import { Footer } from "./footer";
import { Header } from "./header";
import { cn } from "@/lib/utils";

export function Shell({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((s) => s.theme);
  return (
    <div
      id="shell"
      className={cn(
        "flex scroll-smooth flex-col gap-4 bg-background text-foreground h-screen w-screen transition-colors duration-300 overflow-x-hidden",
        theme,
      )}
    >
      <Header />
      <main className="pt-15">{children}</main>
      <Footer />
    </div>
  );
}
