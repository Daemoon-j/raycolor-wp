import HeroSection from "@/src/components/home/HeroSection";
import HomeSections from "@/src/components/home/HomeSections";

export default function Home() {
  return (
    <main className="pt-[90px]">
      <HeroSection />
      <HomeSections />
    </main>
  );
}