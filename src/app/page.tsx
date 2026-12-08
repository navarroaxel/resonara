import { HomeView } from "@/components/home/HomeView";
import { UNITS } from "@/content/apuntes";
import { EXAMS } from "@/content/exams";
import { SOLVED } from "@/content/solved";

export default function Home() {
  return (
    <HomeView
      unitCount={UNITS.length}
      examCount={EXAMS.length}
      solvedCount={SOLVED.length}
    />
  );
}
