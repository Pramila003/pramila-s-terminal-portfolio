import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircleAlert,
  CircleCheck,
  FileText,
  GitBranch,
  Image,
  ListOrdered,
  RefreshCw,
  ScanText,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Tag } from "@/components/portfolio/Terminal";
import { handwrittenOcrCaseStudy, projects } from "@/data/portfolio";

const titles = [
  "Project Overview",
  "Motivation Behind the Project",
  "Problem Statement",
  "Project Objectives",
  "Technology Stack",
  "Dataset Description",
  "Image Preprocessing Pipeline",
  "Character Segmentation",
  "HOG Feature Extraction",
  "Support Vector Machine Classification",
  "Model Training Pipeline",
  "Prediction and Inference Pipeline",
  "Complete System Architecture",
  "Model Evaluation",
  "Interactive CER and WER Demonstration",
  "Sample Recognition Demonstration",
  "Technical Challenges and Design Solutions",
  "Engineering Design Decisions",
  "Application and Experiment Screenshots",
  "Current Limitations",
  "Future Enhancements",
  "Key Learnings",
  "Project Summary",
] as const;
const sid = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}
function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section
      id={sid(title)}
      className="scroll-mt-24 border-b border-border py-9 first:pt-0 last:border-b-0 sm:py-11"
    >
      <h2 className="font-mono text-xl font-bold leading-8 text-foreground sm:text-2xl">
        <span className="mr-2 text-primary">{n}.</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
function Navigation() {
  const [active, setActive] = useState(sid(titles[0]));
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sid(titles[0]);
      for (const title of titles)
        if (document.getElementById(sid(title))?.getBoundingClientRect().top <= 150)
          current = sid(title);
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const links = (
    <ul className="space-y-1">
      {titles.map((title, index) => {
        const id = sid(title);
        return (
          <li key={title}>
            <a
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}
              className={`block rounded-md border-l-2 px-3 py-2 text-xs leading-5 transition-colors ${active === id ? "border-primary bg-primary/10 text-primary" : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-primary"}`}
            >
              <span className="mr-1.5 font-mono">{String(index + 1).padStart(2, "0")}.</span>
              {title}
            </a>
          </li>
        );
      })}
    </ul>
  );
  return (
    <>
      <div className="mb-7 rounded-lg border border-border bg-card lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex min-h-12 w-full items-center justify-between px-4 py-3 text-left font-mono text-sm"
        >
          <span className="flex items-center gap-2">
            <ListOrdered className="h-4 w-4 text-primary" aria-hidden />
            Project sections
          </span>
          <span className="text-primary">{open ? "−" : "+"}</span>
        </button>
        {open && <nav className="border-t border-border p-2">{links}</nav>}
      </div>
      <aside className="hidden self-start lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:rounded-xl lg:border lg:border-border lg:bg-card lg:p-3">
        <p className="px-3 pb-3 pt-1 font-mono text-xs font-semibold uppercase tracking-wider">
          On this page
        </p>
        <nav>{links}</nav>
      </aside>
    </>
  );
}
function Arrow() {
  return (
    <div className="flex justify-center py-2 text-primary" aria-hidden>
      <ArrowDown className="h-5 w-5" />
    </div>
  );
}
function Node({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "primary" | "warning";
}) {
  return (
    <div
      className={`rounded-lg border ${tone === "primary" ? "border-primary/60" : tone === "warning" ? "border-warning/60" : "border-border"} bg-card px-4 py-3 text-center font-mono text-sm font-semibold text-foreground`}
    >
      {children}
    </div>
  );
}
function Flow({
  title,
  items,
  icon: Icon = GitBranch,
}: {
  title: string;
  items: readonly string[];
  icon?: LucideIcon;
}) {
  return (
    <Card className="bg-background/45">
      <div className="mb-5 flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" aria-hidden />
        <h3 className="font-mono text-sm font-semibold">{title}</h3>
      </div>
      <div className="mx-auto max-w-xl">
        {items.map((item, index) => (
          <div key={item}>
            <Node tone={index === items.length - 1 ? "primary" : "default"}>
              {String(index + 1).padStart(2, "0")}. {item}
            </Node>
            {index < items.length - 1 && <Arrow />}
          </div>
        ))}
      </div>
    </Card>
  );
}
function EditDistance(a: string, b: string) {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++)
      row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    for (let j = 0; j < prev.length; j++) prev[j] = row[j];
  }
  return prev[b.length];
}
function EvaluationSimulator() {
  const [reference, setReference] = useState("HELLO WORLD");
  const [prediction, setPrediction] = useState("HELLO W0RLD");
  const charDistance = EditDistance(reference, prediction);
  const wordReference = reference.trim() ? reference.trim().split(/\s+/) : [];
  const wordPrediction = prediction.trim() ? prediction.trim().split(/\s+/) : [];
  const wordDistance = EditDistance(wordReference.join("\u0000"), wordPrediction.join("\u0000"));
  const cer = reference.length ? (charDistance / reference.length) * 100 : 0;
  const wer = wordReference.length ? (wordDistance / wordReference.length) * 100 : 0;
  const reset = () => {
    setReference("HELLO WORLD");
    setPrediction("HELLO W0RLD");
  };
  return (
    <Card className="border-primary/45 bg-background/45">
      <div className="flex items-center gap-2">
        <RefreshCw className="h-5 w-5 text-primary" aria-hidden />
        <div>
          <h3 className="font-mono text-base font-semibold">ocr_evaluation_simulator.log</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Interactive simulator only — not a live OCR model. Calculations are case-sensitive.
          </p>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="text-sm text-muted-foreground">
          Reference Text
          <textarea
            aria-label="Reference Text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="mt-2 min-h-24 w-full rounded border border-border bg-card p-3 font-mono text-foreground"
          />
        </label>
        <label className="text-sm text-muted-foreground">
          Predicted Text
          <textarea
            aria-label="Predicted Text"
            value={prediction}
            onChange={(e) => setPrediction(e.target.value)}
            className="mt-2 min-h-24 w-full rounded border border-border bg-card p-3 font-mono text-foreground"
          />
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        <Metric label="Character distance" value={String(charDistance)} />
        <Metric label="Word distance" value={String(wordDistance)} />
        <Metric label="CER" value={`${cer.toFixed(2)}%`} />
        <Metric label="WER" value={`${wer.toFixed(2)}%`} />
      </div>
      <div className="mt-5 rounded border border-border p-4 text-sm leading-6 text-muted-foreground">
        Reference characters: {reference.length || 0} · Reference words: {wordReference.length || 0}
        . Empty reference text returns 0% CER to avoid division by zero; error rates are not capped
        at 100%.
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={reset}
        className="mt-5 min-h-11 border-primary text-primary hover:bg-primary/10"
      >
        Reset Demonstration
      </Button>
    </Card>
  );
}
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-primary/30 bg-primary/5 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-xl text-primary">{value}</p>
    </div>
  );
}
function Demo() {
  return (
    <Card className="bg-background/45">
      <h3 className="font-mono text-sm font-semibold">handwritten_ocr_demo.log</h3>
      <p className="mt-4 rounded border border-warning/40 bg-warning/10 p-3 text-sm text-warning">
        Illustrative example, not actual model execution or benchmark output.
      </p>
      <ol className="mt-5 space-y-2 font-mono text-sm text-muted-foreground">
        {[
          "Handwritten image received.",
          "Image preprocessing completed.",
          "Character regions identified.",
          "Character images resized to 28 × 28.",
          "HOG feature vectors generated.",
          "Trained SVM model loaded.",
          "Character classification performed.",
          "Predicted character sequence generated.",
        ].map((item, i) => (
          <li key={item}>
            <span className="mr-3 text-primary">[{String(i + 1).padStart(2, "0")}]</span>
            {item}
          </li>
        ))}
      </ol>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Metric label="Expected Text" value="HELLO WORLD" />
        <Metric label="Predicted Text" value="HELLO W0RLD" />
        <Metric label="Illustrative CER / WER" value="9.09% / 50%" />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        The example demonstrates how a visually similar O/0 confusion can create a character error
        and a comparatively higher word-level error.
      </p>
    </Card>
  );
}

export function HandwrittenOcrCaseStudy() {
  const project = projects.find((p) => p.slug === "handwritten-ocr");
  if (!project) return null;
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          to="/"
          hash="projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Projects
        </Link>
        <header className="mt-7 rounded-xl border border-primary/25 bg-card p-5 sm:p-8">
          <p className="font-mono text-sm text-primary">Professional Internship Project</p>
          <h1 className="mt-4 font-mono text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Handwritten OCR Using HOG + SVM
          </h1>
          <p className="mt-3 text-lg leading-7 text-muted-foreground sm:text-xl">
            {project.subtitle}
          </p>
        </header>
        <div className="mt-9 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-10">
          <Navigation />
          <div className="min-w-0">
            <Section n="01" title="Project Overview">
              <Card>
                <div className="space-y-4 leading-7 text-muted-foreground">
                  {handwrittenOcrCaseStudy.overview.map((x) => (
                    <p key={x}>{x}</p>
                  ))}
                </div>
              </Card>
            </Section>
            <Section n="02" title="Motivation Behind the Project">
              <Card>
                <div className="space-y-4 leading-7 text-muted-foreground">
                  {handwrittenOcrCaseStudy.motivation.map((x) => (
                    <p key={x}>{x}</p>
                  ))}
                </div>
              </Card>
            </Section>
            <Section n="03" title="Problem Statement">
              <Card>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {handwrittenOcrCaseStudy.problem.map((x) => (
                    <li key={x} className="flex gap-3 text-sm text-muted-foreground">
                      <CircleAlert className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </Card>
            </Section>
            <Section n="04" title="Project Objectives">
              <ul className="grid gap-3 sm:grid-cols-2">
                {handwrittenOcrCaseStudy.objectives.map((x) => (
                  <li
                    key={x}
                    className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </Section>
            <Section n="05" title="Technology Stack">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {handwrittenOcrCaseStudy.technologies.map((g) => (
                  <Card key={g.title} className="h-full border-primary/20">
                    <h3 className="font-mono text-sm font-semibold">{g.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {g.items.map((x) => (
                        <li key={x}>
                          <Tag>{x}</Tag>
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Supporting libraries and exact feature shapes should be verified against the
                separate project source, which is not present in this portfolio repository.
              </p>
            </Section>
            <Section n="06" title="Dataset Description">
              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <h3 className="font-mono text-sm font-semibold">EMNIST ByClass</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {[
                      "28 × 28 grayscale images",
                      "CSV-based dataset used in the project",
                      "62 available character classes",
                      "10 digits, 26 uppercase and 26 lowercase classes",
                    ].map((x) => (
                      <li key={x} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 text-primary" aria-hidden />
                        {x}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card>
                  <h3 className="font-mono text-sm font-semibold">Training Subset</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Approximately 20,000 samples were selected for the experiment to manage
                    computational requirements. The selected class distribution and train/test split
                    are not claimed.
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    EMNIST is used instead of digits-only MNIST because it includes alphabet
                    characters.
                  </p>
                </Card>
              </div>
            </Section>
            <Section n="07" title="Image Preprocessing Pipeline">
              <Flow
                title="preprocessing_pipeline.txt"
                items={handwrittenOcrCaseStudy.preprocessing}
                icon={ScanText}
              />
              <p className="mt-4 text-sm text-muted-foreground">
                Exact preprocessing order and normalization should be verified against source. No
                deskewing, dilation, erosion, Gaussian filtering or advanced noise removal is
                claimed.
              </p>
            </Section>
            <Section n="08" title="Character Segmentation">
              <Card>
                <div className="mx-auto max-w-xl">
                  <Node>Handwritten Input Image</Node>
                  <Arrow />
                  <Node>Grayscale → Otsu Thresholding</Node>
                  <Arrow />
                  <Node>Contour Detection → Bounding Boxes</Node>
                  <Arrow />
                  <Node tone="primary">Individual Character Images → Resize to 28 × 28</Node>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  Touching characters, broken characters, inconsistent spacing, noise and cursive
                  handwriting remain challenging. Contour segmentation is most suitable for
                  relatively separated characters.
                </p>
              </Card>
            </Section>
            <Section n="09" title="HOG Feature Extraction">
              <Card className="border-primary/45">
                <h3 className="font-mono text-lg font-semibold text-primary">
                  Histogram of Oriented Gradients
                </h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  HOG describes image shape using local gradient orientations. It calculates
                  gradients, divides the image into cells, builds orientation histograms, normalizes
                  blocks and combines them into a feature vector for SVM.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Card>
                    <p className="font-mono text-sm text-foreground">hog_feature_extraction.txt</p>
                    <p className="mt-3 font-mono text-sm leading-7 text-primary">
                      Handwritten Character → 28 × 28 Image → Gradient Orientation → Cell Histograms
                      → Block Normalization → HOG Feature Vector
                    </p>
                  </Card>
                  <Card>
                    <p className="font-mono text-sm text-foreground">HOG configuration</p>
                    <pre className="mt-3 overflow-x-auto rounded bg-background p-3 font-mono text-xs leading-6 text-muted-foreground">
                      orientations = 9{`\n`}pixels_per_cell = (4, 4){`\n`}cells_per_block = (2, 2)
                    </pre>
                  </Card>
                </div>
                <p className="mt-5 text-sm text-muted-foreground">
                  For 28 × 28 images and this standard configuration, the conceptual flattened
                  length is 1,296. The actual extracted shape is not independently verified.
                </p>
              </Card>
            </Section>
            <Section n="10" title="Support Vector Machine Classification">
              <Card>
                <h3 className="font-mono text-lg font-semibold">SVM with RBF kernel</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  The classifier receives HOG vectors and predicts character classes. The RBF kernel
                  models nonlinear relationships, and C=10 controls the trade-off between training
                  errors and margin width. Optimality through tuning is not claimed.
                </p>
                <pre className="mt-5 overflow-x-auto rounded bg-background p-4 font-mono text-sm leading-6 text-primary">{`from sklearn.svm import SVC\nmodel = SVC(\n    kernel="rbf",\n    C=10\n)`}</pre>
              </Card>
            </Section>
            <Section n="11" title="Model Training Pipeline">
              <Flow
                title="model_training_pipeline.txt"
                items={handwrittenOcrCaseStudy.training}
                icon={Target}
              />
            </Section>
            <Section n="12" title="Prediction and Inference Pipeline">
              <Flow
                title="ocr_inference_pipeline.txt"
                items={handwrittenOcrCaseStudy.inference}
                icon={ScanText}
              />
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                <strong className="text-foreground">Training:</strong> learns patterns from labeled
                EMNIST features. <strong className="text-foreground">Inference:</strong> loads the
                trained model and predicts new images without retraining for every input. Both
                workflows must use compatible preprocessing and HOG configurations.
              </p>
            </Section>
            <Section n="13" title="Complete System Architecture">
              <Card className="bg-background/45">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-primary">
                      Training Branch
                    </h3>
                    <div className="mt-3 space-y-2">
                      {handwrittenOcrCaseStudy.training.map((x) => (
                        <Node key={x}>{x}</Node>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-warning">
                      Inference Branch
                    </h3>
                    <div className="mt-3 space-y-2">
                      {handwrittenOcrCaseStudy.inference.map((x) => (
                        <Node key={x}>{x}</Node>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-center text-sm text-muted-foreground">
                  Serialized SVM model connects training output to the trained-model component in
                  inference. Conceptual architecture; no neural networks, transformers or pretrained
                  OCR engines are introduced.
                </p>
              </Card>
            </Section>
            <Section n="14" title="Model Evaluation">
              <Card>
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <h3 className="font-mono text-sm font-semibold">
                      Character Classification Accuracy
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Accuracy = Correct Predictions / Total Predictions. No accuracy percentage is
                      displayed because no saved result is available here.
                    </p>
                  </Card>
                  <Card>
                    <h3 className="font-mono text-sm font-semibold">CER / WER</h3>
                    <p className="mt-3 font-mono text-sm leading-7 text-primary">
                      CER = (S + D + I) / N{`\n`}WER = (S + D + I) / N
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      CER measures character edits; WER measures word edits. Both may exceed 100%
                      with enough insertions.
                    </p>
                  </Card>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  IAM line samples are described as exploratory text-level evaluation, separate from
                  EMNIST character training. Comprehensive IAM benchmarking is not claimed.
                </p>
              </Card>
            </Section>
            <Section n="15" title="Interactive CER and WER Demonstration">
              <EvaluationSimulator />
            </Section>
            <Section n="16" title="Sample Recognition Demonstration">
              <Demo />
            </Section>
            <Section n="17" title="Technical Challenges and Design Solutions">
              <div className="space-y-5">
                {handwrittenOcrCaseStudy.challenges.map((c, i) => (
                  <Card key={c.title}>
                    <h3 className="font-mono text-base font-semibold">
                      <span className="mr-2 text-primary">
                        Challenge {String(i + 1).padStart(2, "0")}
                      </span>
                      — {c.title}
                    </h3>
                    <div className="mt-5">
                      <div className="flex items-center gap-2">
                        <CircleAlert className="h-4 w-4 text-warning" aria-hidden />
                        <h4 className="font-mono text-sm text-warning">Problem</h4>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{c.problem}</p>
                    </div>
                    <div className="my-5 border-t border-border" />
                    <div className="flex items-center gap-2">
                      <CircleCheck className="h-4 w-4 text-primary" aria-hidden />
                      <h4 className="font-mono text-sm text-primary">Design Solution</h4>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{c.solution}</p>
                  </Card>
                ))}
              </div>
            </Section>
            <Section n="18" title="Engineering Design Decisions">
              <div className="grid gap-4 sm:grid-cols-2">
                {handwrittenOcrCaseStudy.decisions.map((d) => (
                  <Card key={d.title} className="h-full">
                    <h3 className="font-mono text-sm font-semibold">{d.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{d.description}</p>
                  </Card>
                ))}
              </div>
            </Section>
            <Section n="19" title="Application and Experiment Screenshots">
              <Card className="bg-background/45">
                <div className="flex items-center gap-2">
                  <Image className="h-5 w-5 text-primary" aria-hidden />
                  <p className="font-mono text-sm">Experiment gallery</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  No verified project assets are available, so this gallery is hidden rather than
                  showing fake results or broken placeholders.
                </p>
              </Card>
            </Section>
            <Section n="20" title="Current Limitations">
              <Card className="border-warning/40 bg-warning/5">
                <div className="flex items-center gap-3">
                  <CircleAlert className="h-5 w-5 text-warning" aria-hidden />
                  <h3 className="font-mono text-sm text-warning">Classical OCR limitations</h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {handwrittenOcrCaseStudy.limitations.map((x) => (
                    <li key={x} className="flex gap-3 text-sm text-muted-foreground">
                      <CircleAlert className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-warning">
                  This is not presented as a production-ready general-purpose OCR engine.
                </p>
              </Card>
            </Section>
            <Section n="21" title="Future Enhancements">
              <ul className="grid gap-3 sm:grid-cols-2">
                {handwrittenOcrCaseStudy.future.map((x) => (
                  <li
                    key={x}
                    className="flex gap-3 rounded border border-warning/25 bg-card p-4 text-sm text-muted-foreground"
                  >
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </Section>
            <Section n="22" title="Key Learnings">
              <Card>
                <BookOpen className="h-6 w-6 text-primary" aria-hidden />
                <p className="mt-4 leading-7 text-muted-foreground">
                  {handwrittenOcrCaseStudy.learnings}
                </p>
              </Card>
            </Section>
            <Section n="23" title="Project Summary">
              <Card>
                <FileText className="h-6 w-6 text-primary" aria-hidden />
                <p className="mt-4 leading-7 text-muted-foreground">
                  {handwrittenOcrCaseStudy.summary}
                </p>
              </Card>
            </Section>
            <div className="pt-8">
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-11 border-primary font-mono text-primary hover:bg-primary/10"
              >
                <Link to="/" hash="projects">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Projects
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
