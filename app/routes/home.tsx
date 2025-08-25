import type { Route } from "./+types/home";
import HeroSection from "~/components/HeroSection";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-educore-light dark:bg-educore-dark">
      <HeroSection />
    </div>
  );
}
