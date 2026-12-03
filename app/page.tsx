import { Hero } from "@/components/hero";
import { LlmSection } from "@/components/llm-section";
import { LimitsSection } from "@/components/limits-section";
import { EditorsSection } from "@/components/editors-section";
import { UpdateSection } from "@/components/update-section";
import { QualitySection } from "@/components/quality-section";
import { Takeaways } from "@/components/takeaways";
import { Quiz } from "@/components/quiz";
import { Reference } from "@/components/reference";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="ink">
      <div className="ink-shell">
        <SiteHeader />
        <main id="main" className="ink-main">
          <Hero />
          <LlmSection />
          <LimitsSection />
          <EditorsSection />
          <UpdateSection />
          <QualitySection />
          <Takeaways />
          <Quiz />
          <Reference />
        </main>
        <Footer />
      </div>
    </div>
  );
}
