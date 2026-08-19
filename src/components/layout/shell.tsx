import { Footer } from "./footer";
import { Header } from "./header";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="shell"
      className="flex scroll-smooth flex-col gap-4 bg-background text-foreground h-screen w-screen transition-colors duration-500 overflow-x-hidden dark"
    >
      <Header />
      <main className="pt-15">{children}</main>
      <Footer />
    </div>
  );
}
