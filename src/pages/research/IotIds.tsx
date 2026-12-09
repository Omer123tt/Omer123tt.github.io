/* /research/iot-ids — the Springer paper. Text and numbers: content/paper-case-study.md */
import { ExternalLink } from "lucide-react";
import { paper, fmt } from "../../data/studies";
import { projects, publication } from "../../data/profile";
import { bibtex, citation } from "../../publication";
import { CopyButton } from "../../components/CopyButton";
import {
  ConsensusVoteDiagram,
  DataTrapDiagram,
  FunnelDiagram,
  ModelDiagram,
  PrepDiagram,
  ProblemDiagram,
  RebalanceDiagram,
  RecallDiagram,
  ResultsDiagram,
  SwarmDiagram,
} from "../../diagrams/PaperDiagrams";
import { Workflow, type Stage } from "./Workflow";
import { Bullets, Part, Step, StudyBody, StudyContact, StudyHeader, StudyNext, type PartDef, type StepDef } from "./StudyLayout";

const parts: PartDef[] = [
  {
    id: "part-question",
    title: "The question and the data",
    steps: [
      { id: "problem", title: "The problem" },
      { id: "data", title: "The data and its trap" },
      { id: "rebalance", title: "A realistic test" },
    ],
  },
  {
    id: "part-method",
    title: "Method",
    steps: [
      { id: "prep", title: "Preparing the data" },
      { id: "funnel", title: "Picking the features" },
      { id: "swarm", title: "How the swarms search" },
      { id: "vote", title: "The consensus vote" },
      { id: "model", title: "The model" },
    ],
  },
  {
    id: "part-evidence",
    title: "Evidence",
    steps: [
      { id: "results", title: "Results" },
      { id: "limits", title: "Limits" },
    ],
  },
  {
    id: "part-after",
    title: "Afterwards",
    steps: [
      { id: "publication", title: "Publication" },
      { id: "next", title: "What I'd do differently" },
      { id: "learned", title: "What I learned" },
    ],
  },
];
const steps: StepDef[] = parts.flatMap((p) => p.steps);
const P = Object.fromEntries(parts.map((p) => [p.id, p]));
const flow: Stage[] = [
  { title: "Bot-IoT dataset", short: "Bot-IoT", detail: "rebuilt at 1:100", to: "data", sections: ["data", "rebalance"] },
  { title: "Preprocessing", detail: "ordinal encoding, z‑score", to: "prep" },
  { title: "Feature selection", short: "RF · ACO · GWO", lanes: ["Random Forest", "ACO", "GWO"], to: "funnel", sections: ["funnel", "swarm"], grow: 1.25 },
  { title: "Consensus vote", short: "Vote: ≥2 of 3", detail: "kept by ≥2 of 3 · Top-10", to: "vote" },
  { title: "Logistic Regression", detail: "SAGA-L2", to: "model" },
  { title: "Normal / Attack", detail: "99.89% accuracy", to: "results", sections: ["results", "limits"], output: true },
];
const sectionIds = steps.map((s) => s.id);
const S = Object.fromEntries(steps.map((s) => [s.id, { step: s }]));
const LR = paper.results[0];

export function IotIds() {
  return (
    <article className="pt-16">
      <StudyHeader
        title={publication.title}
        summary="A Logistic Regression detector that reads only 10 traffic features, picked by agreement between Random Forest, Ant Colony Optimization and Grey Wolf Optimizer, and classifies IoT traffic at 0.087 ms per 1,000 flows."
        byline={
          <>
            <p>First-author paper, Springer Lecture Notes in Networks and Systems, IC2NS² 2026 (in press).</p>
            <p>With Raj Vikram, Mhamad Bakro and Hussein Dawod.</p>
          </>
        }
        facts={[
          { value: `${LR.accuracy}%`, label: "accuracy (1:100 test set)" },
          { value: `${LR.macroF1}%`, label: "macro F1" },
          { value: `${LR.recall}%`, label: "attack recall" },
          { value: "10 of 35", label: "features kept" },
          { value: `${LR.inferMs} ms`, label: "per 1,000 flows, CPU only" },
          { value: `${LR.sizeMB.toFixed(2)} MB`, label: "model size" },
        ]}
        workflow={<Workflow stages={flow} sectionIds={sectionIds} label="Workflow of the paper" />}
      />

      <StudyBody parts={parts}>
        <Part part={P["part-question"]}>
        <Step {...S.problem} diagram={<ProblemDiagram />}>
          <p>
            Cameras, sensors and smart meters multiply the ways into a network, but most of them cannot run heavy security software. Many published
            intrusion detectors rely on large feature sets and deep models that need a GPU.
          </p>
          <p>
            The question I set out to answer: <span className="text-text">how few traffic features does a detector really need, and can a simple, explainable model still catch attacks?</span>
          </p>
        </Step>

        <Step {...S.data} diagram={<DataTrapDiagram />}>
          <p>
            The dataset is{" "}
            <a href="https://research.unsw.edu.au/projects/bot-iot-dataset" target="_blank" rel="noreferrer" className="link">
              UNSW IoT Botnet 2018 (Bot-IoT)
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            : about {paper.dataset.sizeGB} GB and {paper.dataset.flowsLabel} flow records. Its trap is that it is
            almost all attacks. Normal traffic is rare: only {fmt(paper.benignInWindow)} benign flows in the window we used.
          </p>
          <p>
            On the original 1:400 data, the model simply labels everything as an attack. Accuracy looks high, but ROC-AUC is 50%: it learned nothing useful.
          </p>
        </Step>

        <Step {...S.rebalance} diagram={<RebalanceDiagram />}>
          <p>
            So we rebuilt a realistic 1:100 set, the way real networks look: mostly normal traffic. Benign flows were expanded to {fmt(paper.rebalance.benignTo)} with
            bootstrap resampling plus a small Gaussian jitter on scaled features. Attacks were downsampled to {fmt(paper.rebalance.attacksTo)}, keeping their original
            proportions. Total: {fmt(paper.rebalance.total)} flows, split 70 / 10 / 20 with the 1:100 ratio kept in every part.
          </p>
        </Step>

        </Part>

        <Part part={P["part-method"]}>
        <Step {...S.prep} diagram={<PrepDiagram />}>
          <p>
            Incomplete, illogical and duplicated flows (invalid timestamps, negative durations) were removed, and outliers filtered with the IQR rule. The data
            was processed in chunks so it fits in 12 GB of RAM on Colab. Categorical fields got ordinal rather than one-hot encoding, to keep the search space small
            for the swarm algorithms, and four features were engineered.
          </p>
        </Step>

        <Step {...S.funnel} diagram={<FunnelDiagram />}>
          <p>
            This is the core idea: three stages, each searching a smaller space than the last. Filter statistics cut 35 features to 13, embedded model rankings
            cut 13 to 12, and a consensus between three selectors keeps 10.
          </p>
        </Step>

        <Step {...S.swarm} diagram={<SwarmDiagram />}>
          <p>
            In ACO, ants build feature subsets, guided by pheromone left on good choices and by how useful each feature looks on its own. In GWO, candidate
            solutions follow the three best "wolves" (alpha, beta, delta) toward a compact subset. PSO was tried too, but it was unstable on the ordinal-encoded
            space.
          </p>
        </Step>

        <Step {...S.vote} diagram={<ConsensusVoteDiagram />}>
          <p>
            Random Forest, ACO and GWO each propose features, and a feature is kept if at least two of the three choose it. No single selector is reliable on
            its own; requiring two votes filters out features that only one method happened to like.
          </p>
        </Step>

        <Step {...S.model} diagram={<ModelDiagram />}>
          <p>
            Logistic Regression with the SAGA solver and an L2 penalty, on the 10 features. It was compared on the same features with LightGBM and Random
            Forest, on CPU only, to match edge constraints.
          </p>
        </Step>

        </Part>

        <Part part={P["part-evidence"]} tone>
        <Step {...S.results} diagram={<ResultsDiagram />}>
          <p>
            On the 1:100 test set of {fmt(paper.rebalance.testFlows)} flows, Logistic Regression reached {LR.accuracy}% accuracy and {LR.macroF1}% macro F1. Its real
            win is efficiency: {LR.sizeMB.toFixed(2)} MB and the fastest inference of the three.
          </p>
          <p>
            The paper also reports a multi-class test (normal, DoS, DDoS, reconnaissance) on a balanced 7K subset with near-perfect separation, and an ablation
            with 3, 5, 7 and 10 features: 7 and 10 give the same accuracy, and 10 trains fastest.
          </p>
        </Step>

        <Step {...S.limits} diagram={<RecallDiagram />}>
          <Bullets
            items={[
              "Bot-IoT has very little normal traffic and only three attack families, so the benign class had to be rebuilt with bootstrap resampling. That limits how far the results generalise.",
              "One testbed only: no cross-device or cross-time validation yet.",
              "Hyperparameters were set by hand, not by a systematic search.",
              `Attack recall is ${LR.recall}%. Precision is perfect (no false alarms), but about one in four attacks in the test set was missed.`,
            ]}
          />
        </Step>

        </Part>

        <Part part={P["part-after"]}>
        <Step {...S.publication} compact>
          <div>
            <p className="text-sm text-muted">
              {publication.publisher}, {publication.series}, {publication.venue}.{" "}
              <span className="font-medium text-text">{publication.doi ? "Published" : publication.status}</span>
            </p>
            <p className="mt-4 leading-relaxed">{citation()}</p>
            {publication.abstract && (
              <details className="mt-4 text-sm text-muted">
                <summary className="cursor-pointer text-text">Abstract</summary>
                <p className="mt-2 leading-relaxed">{publication.abstract}</p>
              </details>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyButton text={bibtex()} label="Copy BibTeX" done="BibTeX copied" />
              <CopyButton text={citation()} label="Copy citation" done="Citation copied" />
              {publication.doi && (
                <a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-sm font-medium text-signal-ink">
                  Read on Springer <ExternalLink className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </div>
            {!publication.doi && <p className="mt-4 text-sm text-muted">The Springer link will be added once the volume is published.</p>}
            <p className="mt-2 text-sm text-muted">
              The original code was lost; a clean re-implementation is planned. The write-up and code status live in the{" "}
              <a href={projects.find((p) => p.id === "paper")!.repo} target="_blank" rel="noreferrer" className="link">
                research repository on GitHub
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              .
            </p>
          </div>
        </Step>

        <div className="grid gap-12 md:grid-cols-2">
        <Step {...S.next} compact>
          <Bullets
            items={[
              "Split the original normal flows into train and test before bootstrapping, so no resampled copy of a test flow is seen in training.",
              "Tune the decision threshold for attack recall, and report per-class recall next to accuracy.",
              "Validate on a second dataset (for example CICIoT2023, used in my B.Tech project) and on traffic from a different time window.",
            ]}
          />
        </Step>

        <Step {...S.learned} compact>
          <Bullets
            items={[
              "On imbalanced security data, accuracy alone can hide a useless model; ROC-AUC, macro F1 and per-class recall tell the real story.",
              "A small, explainable model with the right features can match heavier models and is small enough for an edge device (0.50 MB).",
              "Peer review made the paper better: the multi-class test, the imbalance experiment, the latency table and the ablation were all added in response to reviewers.",
            ]}
          />
        </Step>
        </div>
        </Part>

        <StudyContact topic="the paper" />
      </StudyBody>

      <StudyNext to="/research/dl-ids/" label="Next: the deep learning extension" title="A Lightweight Deep Learning-Based Intrusion Detection System for IoT" direction="next" />
    </article>
  );
}
