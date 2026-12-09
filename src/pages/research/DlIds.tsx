/* /research/dl-ids — the B.Tech major project. Text and numbers: content/dl-case-study.md */
import { dl, fmt } from "../../data/studies";
import { projects } from "../../data/profile";
import {
  BordaDiagram,
  CnnDiagram,
  DlResultsDiagram,
  FeatureMapDiagram,
  ImbalanceDiagram,
  SelectionDiagram,
  SlopeDiagram,
  TwoStageDiagram,
} from "../../diagrams/DlDiagrams";
import { Workflow, type Stage } from "./Workflow";
import { Bullets, Part, Step, StudyBody, StudyContact, StudyHeader, StudyNext, type PartDef, type StepDef } from "./StudyLayout";

const parts: PartDef[] = [
  {
    id: "part-question",
    title: "The question and the data",
    steps: [
      { id: "data", title: "Two levels of imbalance" },
      { id: "rebalance", title: "Rebalancing in two stages" },
    ],
  },
  {
    id: "part-method",
    title: "Method",
    steps: [
      { id: "selection", title: "Selection in three layers" },
      { id: "vote", title: "The final vote" },
      { id: "features", title: "What the features catch" },
      { id: "model", title: "The 1D-CNN" },
    ],
  },
  {
    id: "part-evidence",
    title: "Evidence",
    steps: [
      { id: "results", title: "Results" },
      { id: "honest", title: "What rebalancing did not fix" },
    ],
  },
  {
    id: "part-after",
    title: "Afterwards",
    steps: [
      { id: "next", title: "What I'd do next" },
      { id: "learned", title: "What I learned" },
    ],
  },
];
const steps: StepDef[] = parts.flatMap((p) => p.steps);
const P = Object.fromEntries(parts.map((p) => [p.id, p]));
const flow: Stage[] = [
  { title: "CICIoT2023", detail: "39 features", to: "data" },
  { title: "Two-stage rebalancing", short: "Rebalancing", detail: "200k cap, then 70:30", to: "rebalance", grow: 1.15 },
  { title: "Pre­processing", short: "Preprocessing", detail: "encode, normalise, split", to: "rebalance" },
  { title: "Filter", detail: "MI + ANOVA", to: "selection" },
  { title: "Embedded", detail: "RF + L1-LR", to: "selection" },
  { title: "22 candidates", to: "selection" },
  { title: "Swarm search", short: "PSO · ACO · GWO", lanes: ["PSO", "ACO", "GWO"], to: "selection" },
  { title: "Borda vote", detail: "Top-15", to: "vote", sections: ["vote", "features"] },
  { title: "Classifiers", short: "LR · MLP · 1D-CNN", lanes: ["LR", "MLP", "1D-CNN"], to: "model" },
  { title: "34 classes", detail: "benign + 33 attacks", to: "results", sections: ["results", "honest"], output: true },
];
const sectionIds = steps.map((s) => s.id);
const S = Object.fromEntries(steps.map((s) => [s.id, { step: s }]));
const CNN = dl.results.find((r) => r.short === "1D-CNN")!;
const title = projects.find((p) => p.id === "dl")!.title;

export function DlIds() {
  return (
    <article className="pt-16">
      <StudyHeader
        title={title}
        summary="On CICIoT2023, five feature-selection methods vote 39 traffic features down to 15, and a compact 1D-CNN classifies 34 traffic classes. It extends my Springer paper to a harder dataset, and tests whether a small neural network can beat a linear model on the same compact features."
        byline={
          <>
            <p>B.Tech major project, C.V. Raman Global University, March 2026.</p>
            <p>With Abubakar Yusuf, supervised by Dr. Raj Vikram.</p>
          </>
        }
        facts={[
          { value: `${CNN.macroF1}%`, label: "macro F1" },
          { value: `${CNN.weightedF1}%`, label: "weighted F1" },
          { value: `${CNN.accuracy}%`, label: "accuracy" },
          { value: "39 → 15", label: "features (61.5% smaller input)" },
          { value: "34", label: "classes: benign + 33 attack types" },
        ]}
        workflow={<Workflow stages={flow} sectionIds={sectionIds} label="Workflow of the project" horizontalAt="xl" />}
      />

      <StudyBody parts={parts}>
        <Part part={P["part-question"]}>
        <Step {...S.data} diagram={<ImbalanceDiagram />}>
          <p>
            <a href="https://www.unb.ca/cic/datasets/iotdataset-2023.html" target="_blank" rel="noreferrer" className="link">
              CICIoT2023
              <span className="sr-only"> (opens in new tab)</span>
            </a>{" "}
            comes as {dl.csvFiles} CSV files with {dl.features} numerical features and {dl.classes} classes. In the working window of{" "}
            {fmt(dl.window.flows)} flows, benign traffic is only 2.33%. Imbalance sits at two levels: between benign and attack, and inside the attacks,
            where a few flood types dominate and web-based and brute-force attacks are tiny.
          </p>
        </Step>

        <Step {...S.rebalance} diagram={<TwoStageDiagram />}>
          <p>
            Only real samples, no synthetic data. Stage I caps every class at {fmt(dl.stage1.cap)} samples, so the full {fmt(dl.stage1.full)} flows become a
            planned working set of {fmt(dl.stage1.after)} without dropping rare classes. Stage II rebuilds the set so benign traffic is 70% and attacks 30%,
            keeping the attack families in their original proportions.
          </p>
          <p>
            Then: cleaning and outlier handling, label encoding of the 34 classes, normalisation of the numeric features, and a stratified 70 / 15 / 15
            split that keeps class proportions.
          </p>
        </Step>

        </Part>

        <Part part={P["part-method"]}>
        <Step {...S.selection} diagram={<SelectionDiagram />}>
          <p>
            Three layers, five methods. A filter layer scores features with mutual information and ANOVA, penalising redundancy and sparsity. An embedded
            layer ranks them with Random Forest and L1-regularised Logistic Regression. Features supported by both form a pool of {dl.selection.pool}, which
            PSO, ACO and GWO then search, scoring each subset by validation macro F1 rather than accuracy, because accuracy hides weak minority classes.
          </p>
        </Step>

        <Step {...S.vote} diagram={<BordaDiagram />}>
          <p>
            Each method contributes its top 15. Two numbers decide: how many methods chose a feature, and a weighted Borda score that rewards high ranks. The
            final 15 are the top 15 by Borda score.
          </p>
        </Step>

        <Step {...S.features} diagram={<FeatureMapDiagram />}>
          <p>The selected features are readable: each one points at a kind of attack behaviour, from crafted headers to flood volume and pacing.</p>
        </Step>

        <Step {...S.model} diagram={<CnnDiagram />}>
          <p>
            Three classifiers were trained on the same 15 features: Logistic Regression (the baseline from the paper), an MLP, and a 1D-CNN. The CNN treats the
            15 features as a short sequence: small convolution kernels learn local combinations of neighbouring features, then dense layers classify the 34
            classes. Training ran on Google Colab, with a GPU when available.
          </p>
        </Step>

        </Part>

        <Part part={P["part-evidence"]} tone>
        <Step {...S.results} diagram={<DlResultsDiagram />}>
          <p>
            The 1D-CNN scored {CNN.accuracy}% accuracy and {CNN.weightedF1}% weighted F1, and each step from LR to MLP to CNN improved all three scores, so the gain
            comes from the model as well as the features. But macro F1 is about 41%: the model is strong on the large classes and weak on many small attack
            types. Logistic Regression is by far the fastest at inference, so the CNN buys accuracy with speed.
          </p>
          <p>A t-SNE view (qualitative only) showed the 15 selected features keep a clearer class structure than all 39.</p>
        </Step>

        <Step {...S.honest} diagram={<SlopeDiagram />}>
          <p>
            Rebalancing raised accuracy and weighted F1, but macro F1 went down. Rebalancing alone does not fix minority classes; that is the next problem to
            solve.
          </p>
        </Step>

        </Part>

        <Part part={P["part-after"]}>
        <div className="grid gap-12 md:grid-cols-2">
        <Step {...S.next} compact>
          <Bullets
            items={[
              "Target the minority classes: class-weighted loss, focal loss, or hierarchical detection (family first, then attack type).",
              "Report per-class recall and a confusion matrix for the small classes.",
              "Measure model size and per-flow latency on an edge-class device, not only Colab.",
              "Cross-dataset check against Bot-IoT from the paper.",
            ]}
          />
          <p className="text-sm text-muted">
            The code is not published yet; a clean re-implementation is planned. The write-up is in the{" "}
            <a href={projects.find((p) => p.id === "dl")!.repo} target="_blank" rel="noreferrer" className="link">
              research repository on GitHub
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            .
          </p>
        </Step>

        <Step {...S.learned} compact>
          <Bullets
            items={[
              "On 34 imbalanced classes, macro F1 is the number to watch; accuracy can hide whole attack types.",
              "Agreement between very different selectors (statistics, models, swarms) gives a stable, explainable feature set.",
              "A small 1D-CNN can add real accuracy over a linear model on the same 15 features, at a cost in inference time.",
            ]}
          />
        </Step>
        </div>
        </Part>

        <StudyContact topic="this project" />
      </StudyBody>

      <StudyNext to="/research/iot-ids/" label="Previous: the Springer paper" title="A Lightweight and Adaptive Intrusion Detection Framework for IoT" direction="previous" />
    </article>
  );
}
