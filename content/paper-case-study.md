# Case study: A Lightweight and Adaptive Intrusion Detection Framework for IoT Using Smart Feature Selection

Source of truth: the accepted camera-ready paper (IC2NS² 2026, Paper ID 154, Springer LNNS, in press).
Authors: Omer Kamal, Raj Vikram, Mhamad Bakro (corresponding), Hussein Dawod.
All numbers below come from the paper. Text is written fresh for the website; do not copy paper text or paper figures (Springer copyright). Redraw any diagram in the site's own style.

---

## One-line summary
A Logistic Regression detector that uses only 10 traffic features, picked by agreement between Random Forest, Ant Colony Optimization and Grey Wolf Optimizer, and classifies IoT traffic at 0.087 ms per 1,000 flows.

## Key numbers (show as a row of facts, not a "stat card" gimmick)
- 99.89% accuracy, 93.45% macro F1 on the 1:100 test set (Logistic Regression, SAGA-L2)
- 10 features kept out of 35
- 0.087 ms per 1,000 flows inference (8.7 × 10⁻⁸ s per flow), CPU only
- 0.50 MB model size
- Trains 3.2× faster and uses about 70% less memory than LightGBM and Random Forest

## 1. The problem
IoT devices (cameras, sensors, smart meters) multiply the ways into a network, but most of them cannot run heavy security software. Many published intrusion detectors rely on large feature sets and deep models that need a GPU. The question I set out to answer: how few traffic features does a detector really need, and can a simple, explainable model still catch attacks?

## 2. The data and its trap
- Dataset: UNSW IoT Botnet 2018 (Bot-IoT), about 17.5 GB and more than 72 million flow records.
- The trap: it is almost all attacks (DDoS, DoS, reconnaissance). Normal traffic is rare: only 7,550 benign flows in the window we used.
- On the original 1:400 data, the model simply labels everything as an attack. Accuracy looks high (99.9%) but ROC-AUC is 50%, which means it learned nothing useful. This is shown in the paper as a warning, not a result.
- What we did: rebuilt a realistic 1:100 set, the way real networks look (mostly normal traffic). Benign flows were expanded to 400,000 with bootstrap resampling plus a small Gaussian jitter N(0, 0.01) on scaled features; attacks were downsampled to 4,000 in their original proportions (DoS 2,745, DDoS 1,213, reconnaissance 42). Total 404,000 flows.
- Split: stratified 70 / 10 / 20 (train / validation / test), keeping the 1:100 ratio in every split.

## 3. Preparing the data
- Removed incomplete, illogical and duplicated flows (invalid timestamps, negative durations); filtered outliers with the IQR rule.
- Processed in chunks of 200k–300k rows so it fits in 12 GB of RAM on Colab.
- Ordinal encoding for categorical fields (proto, flgs, state, subcategory) instead of one-hot, to keep the search space small for the swarm algorithms.
- Z-score and robust scaling for wide-range numbers (bytes, pkts, dur, rate).
- Four engineered features: payload_ratio, byte_rate, sum, min.

## 4. Picking the features (the core idea)
Three stages, each cheaper search space than the last:
1. Filter: Chi-square, mutual information, ANOVA F-test → 35 to 13 features.
2. Embedded: L1-regularised Logistic Regression and Random Forest importance → 13 to 12.
3. Nature-inspired search: PSO, ACO and GWO were all tried. PSO was unstable on the ordinal-encoded space, so the final method uses ACO and GWO.
   - ACO: ants build feature subsets, guided by pheromone left on good choices plus how useful each feature looks on its own.
   - GWO: candidate solutions follow the three best "wolves" (alpha, beta, delta) towards a compact subset.
4. Consensus vote: Random Forest, ACO and GWO each propose features; a feature is kept if at least two of the three choose it. Result: the Top-10.

Final Top-10 features: dpkts, spkts, proto, dur, byte_rate, flgs, dbytes, sbytes, sum, min.
(dpkts, spkts, proto and sum were chosen by every method tested.)

Why agreement: no single selector is reliable on its own; requiring two votes filters out features that only one method happened to like.

## 5. The model
- Logistic Regression with SAGA solver and L2 penalty, on the 10 features.
- Compared on the same features with LightGBM and Random Forest.
- Hardware: Google Colab Pro, CPU only, 12 GB RAM, no GPU, to match edge constraints.

## 6. Results (1:100 test set, 80,800 flows)
| Model | Accuracy | Macro F1 | Precision | Recall | ROC-AUC | PR-AUC |
|---|---|---|---|---|---|---|
| Logistic Regression (SAGA-L2) | 99.89 | 93.45 | 100.00 | 76.92 | 99.93 | 99.56 |
| LightGBM | 99.41 | 90.32 | 99.81 | 81.24 | 99.78 | 98.93 |
| Random Forest | 99.28 | 89.55 | 99.70 | 78.40 | 99.69 | 98.70 |

Efficiency:
| Model | Train (s) | Size (MB) | Inference (ms per 1k flows) |
|---|---|---|---|
| Logistic Regression | 10.0 | 0.50 | 0.087 |
| LightGBM | 3.14 | 30.46 | 0.124 |
| Random Forest | 48.10 | 9.84 | 0.327 |

Also in the paper: multi-class test (Normal, DoS, DDoS, reconnaissance) on a balanced 7K subset with near-perfect separation, and an ablation with 3, 5, 7 and 10 features (7 and 10 features give the same accuracy; 10 trains fastest).

Note: the efficiency claim "3.2× faster, 70% less memory" is stated in the paper's text; in the table LightGBM trains faster (3.14 s vs 10.0 s). Do not repeat the 3.2× claim on the site; show the table instead, which makes LR's real win clear: 0.5 MB and the fastest inference.

## 7. Limitations (from the paper, stated honestly)
- Bot-IoT has very little normal traffic and only three attack families, so the benign class had to be rebuilt with bootstrap resampling. That limits how far the results generalise.
- One testbed only: no cross-device or cross-time validation yet.
- Hyperparameters were set by hand, not by a systematic search.
- Attack recall is 76.92%: precision is perfect (no false alarms), but about one in four attacks in the test set was missed. Accuracy is high mainly because 99% of the test traffic is normal.

## 8. What I would do differently next time
- Split the original normal flows into train and test before bootstrapping, so no resampled copy of a test flow is seen in training.
- Tune the decision threshold for attack recall, and report per-class recall next to accuracy.
- Validate on a second dataset (for example CICIoT2023, used in my B.Tech project) and on traffic from a different time window.

## 9. What I learned
- On imbalanced security data, accuracy alone can hide a useless model; ROC-AUC, macro F1 and per-class recall tell the real story.
- A small, explainable model with the right features can match heavier models and fits on an edge device.
- Peer review made the paper better: the multi-class test, the imbalance experiment, the latency table and the ablation were all added in response to reviewers.

## Links (fill in when available)
- Springer DOI: (add once published)
- Code: (lost; a clean re-implementation is planned)
