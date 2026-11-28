import { Hero } from "@/components/hero";
import { Modalities } from "@/components/modalities";
import { LlmSection } from "@/components/llm-section";
import { SubtitleLab } from "@/components/subtitle-lab";
import { EditorsSection } from "@/components/editors-section";
import { ShiftTimeline } from "@/components/shift-timeline";
import { PipelineSection } from "@/components/pipeline-section";
import { QualitySection } from "@/components/quality-section";
import { Quiz } from "@/components/quiz";
import { Reference } from "@/components/reference";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <hr className="rule" />
      </div>
      <Modalities />
      <div className="wrap">
        <hr className="rule" />
      </div>
      <LlmSection />
      <div className="wrap">
        <hr className="rule" />
      </div>
      <SubtitleLab />
      <div className="wrap">
        <hr className="rule" />
      </div>
      <EditorsSection />
      <ShiftTimeline />
      <PipelineSection />
      <QualitySection />
      <div className="wrap">
        <hr className="rule" />
      </div>
      <Quiz />
      <div className="wrap">
        <hr className="rule" />
      </div>
      <Reference />
      <Footer />
    </>
  );
}
