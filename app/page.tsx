import { Hero } from "@/components/hero";
import { LlmSection } from "@/components/llm-section";
import { SubtitleLab } from "@/components/subtitle-lab";
import { EditorsSection } from "@/components/editors-section";
import { UpdateSection } from "@/components/update-section";
import { QualitySection } from "@/components/quality-section";
import { Takeaways } from "@/components/takeaways";
import { Quiz } from "@/components/quiz";
import { Reference } from "@/components/reference";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <LlmSection />
      <SubtitleLab />
      <EditorsSection />
      <UpdateSection />
      <QualitySection />
      <Takeaways />
      <Quiz />
      <Reference />
      <Footer />
    </>
  );
}
