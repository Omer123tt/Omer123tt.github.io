/* =====================================================================
   NUMBERS FOR THE TWO CASE STUDIES — copied from the source-of-truth files:
     content/paper-case-study.md  (Springer paper, camera-ready)
     content/dl-case-study.md     (B.Tech major project report)
   Diagrams and text read from here. Do not add numbers that are not in
   those files.
   ===================================================================== */

export const paper = {
  slug: "iot-ids",
  dataset: { name: "UNSW IoT Botnet 2018 (Bot-IoT)", sizeGB: 17.5, flowsLabel: "more than 72 million" },
  benignInWindow: 7550,
  originalRatio: "1:400",
  raw: { accuracy: "99.9%", rocAuc: "50%" },
  rebalance: {
    benignTo: 400000,
    jitter: "N(0, 0.01)",
    attacksTo: 4000,
    attacks: [
      { name: "DoS", n: 2745 },
      { name: "DDoS", n: 1213 },
      { name: "Reconnaissance", n: 42 },
    ],
    total: 404000,
    split: [
      { name: "Train", pct: 70 },
      { name: "Validation", pct: 10 },
      { name: "Test", pct: 20 },
    ],
    testFlows: 80800,
  },
  prep: {
    chunk: "200k–300k rows",
    ramGB: 12,
    encoded: ["proto", "flgs", "state", "subcategory"],
    scaled: ["bytes", "pkts", "dur", "rate"],
    engineered: ["payload_ratio", "byte_rate", "sum", "min"],
  },
  funnel: [
    { stage: "All features", n: 35, how: "" },
    { stage: "Filter", n: 13, how: "Chi-square, mutual information, ANOVA F-test" },
    { stage: "Embedded", n: 12, how: "L1 Logistic Regression, Random Forest importance" },
    { stage: "Consensus", n: 10, how: "Kept if at least 2 of RF, ACO, GWO choose it" },
  ],
  top10: ["dpkts", "spkts", "proto", "dur", "byte_rate", "flgs", "dbytes", "sbytes", "sum", "min"],
  /** Chosen by every method tested (the file names these four). */
  unanimous: ["dpkts", "spkts", "proto", "sum"],
  results: [
    { model: "Logistic Regression (SAGA-L2)", short: "LR", accuracy: 99.89, macroF1: 93.45, precision: 100.0, recall: 76.92, rocAuc: 99.93, prAuc: 99.56, trainS: 10.0, sizeMB: 0.5, inferMs: 0.087 },
    { model: "LightGBM", short: "LightGBM", accuracy: 99.41, macroF1: 90.32, precision: 99.81, recall: 81.24, rocAuc: 99.78, prAuc: 98.93, trainS: 3.14, sizeMB: 30.46, inferMs: 0.124 },
    { model: "Random Forest", short: "RF", accuracy: 99.28, macroF1: 89.55, precision: 99.7, recall: 78.4, rocAuc: 99.69, prAuc: 98.7, trainS: 48.1, sizeMB: 9.84, inferMs: 0.327 },
  ],
};

export const dl = {
  slug: "dl-ids",
  csvFiles: 63,
  features: 39,
  classes: 34,
  window: {
    flows: 712311,
    shares: [
      { name: "DDoS", pct: 72.31 },
      { name: "DoS", pct: 17.2 },
      { name: "Mirai", pct: 5.57 },
      { name: "Benign", pct: 2.33, n: 16577 },
    ],
    tiny: [
      { name: "Web-based", pct: 0.04, n: 320 },
      { name: "Brute force", pct: 0.03, n: 204 },
    ],
  },
  stage1: { full: 45084957, cap: 200000, after: 4431023 },
  stage2: { benignBefore: 2.33, benignAfter: 70, attackBefore: 97.67, attackAfter: 30 },
  final: {
    total: 1501961,
    families: [
      { name: "Benign", n: 1051373, pct: 70.0 },
      { name: "DDoS", n: 333428, pct: 22.2 },
      { name: "DoS", n: 79388, pct: 5.29 },
      { name: "Mirai", n: 25845, pct: 1.72 },
      { name: "Spoofing", n: 4776, pct: 0.32 },
      { name: "Other", n: 3665, pct: 0.24 },
      { name: "Recon", n: 3112, pct: 0.21 },
      { name: "Web-based", n: 246, pct: 0.02 },
      { name: "Brute force", n: 128, pct: 0.01 },
    ],
  },
  split: [
    { name: "Train", pct: 70 },
    { name: "Validation", pct: 15 },
    { name: "Test", pct: 15 },
  ],
  selection: { pool: 22, final: 15, perMethod: 15, methods: 5 },
  /** Chosen by all five methods, with their weighted Borda scores. */
  stable: [
    { name: "Header Length", borda: 72 },
    { name: "Time To Live", borda: 51 },
    { name: "Max", borda: 44 },
    { name: "ack flag number", borda: 42 },
    { name: "UDP", borda: 38 },
  ],
  /** Other key selected features (vote counts and scores not given in the source file). */
  otherSelected: ["Tot sum", "ack count", "Number", "Rate", "IAT"],
  featureMap: [
    { name: "Header Length", group: "Structure", catches: "crafted, abnormal packets", cluster: "Structure" },
    { name: "Tot sum", group: "Volume", catches: "floods and bursts", cluster: "Volume" },
    { name: "Number", group: "Flow dynamics", catches: "packet density per flow", cluster: "Volume" },
    { name: "Rate", group: "Timing", catches: "aggressive high-rate traffic", cluster: "Timing" },
    { name: "IAT", group: "Timing", catches: "attack pacing and burst timing", cluster: "Timing" },
    { name: "ack count", group: "TCP behaviour", catches: "abnormal acknowledgments", cluster: "TCP" },
    { name: "ack flag number", group: "TCP flags", catches: "abnormal TCP control", cluster: "TCP" },
    { name: "Time To Live", group: "Protocol field", catches: "spoofing, bot-like regularity", cluster: "Protocol" },
    { name: "UDP", group: "Protocol", catches: "connectionless floods", cluster: "Protocol" },
    { name: "Max", group: "Packet size", catches: "large payloads, amplification", cluster: "Packet size" },
  ],
  results: [
    { model: "Logistic Regression", short: "LR", accuracy: 88.67, macroF1: 33.86, weightedF1: 86.73, trainS: 229.49, inferS: 0.07 },
    { model: "MLP", short: "MLP", accuracy: 90.33, macroF1: 39.01, weightedF1: 88.22, trainS: 142.33, inferS: 1.25 },
    { model: "1D-CNN", short: "1D-CNN", accuracy: 90.72, macroF1: 41.44, weightedF1: 89.42, trainS: 168.46, inferS: 1.26 },
  ],
  /** 1D-CNN on the original vs the rebalanced data. */
  slope: [
    { metric: "Accuracy", before: 77.3, after: 90.72 },
    { metric: "Weighted F1", before: 74.9, after: 89.42 },
    { metric: "Macro F1", before: 51.32, after: 41.44 },
  ],
};

export const fmt = (n: number) => n.toLocaleString("en-US");
