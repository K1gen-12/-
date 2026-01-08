import { Hero } from "@/components/features/Hero";
import { Concept } from "@/components/features/Concept";
import { Menu } from "@/components/features/Menu";
import { Interior } from "@/components/features/Interior";
import { Access } from "@/components/features/Access";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <Hero />
      <Concept />
      <Menu />
      <Interior />
      <Access />
    </div>
  );
}
