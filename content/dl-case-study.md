# Case study: A Lightweight Deep Learning-Based Intrusion Detection System for IoT Using Smart Feature Selection

Source of truth: B.Tech major project report, C.V. Raman Global University, March 2026 (declaration dated 30 March 2026).
Team: Omer Kamal Mohammed and Abubakar Yusuf. Supervisor: Dr. Raj Vikram.
All numbers below come from the report. Write the website text fresh; do not reuse the report's figures.

Relation to the paper: this project extends the earlier Logistic Regression work (Springer paper) to a harder dataset with 34 classes and adds lightweight deep learning models.

---

## One-line summary
On CICIoT2023, five feature-selection methods vote 39 traffic features down to 15, and a compact 1D-CNN classifies 34 traffic classes with 90.72% accuracy and 89.42% weighted F1.

## Key numbers
- 39 → 15 features (61.5% smaller input)
- 34 traffic classes (benign + 33 attack types)
- 1D-CNN: accuracy 90.72%, weighted F1 89.42%, macro F1 41.44%
- 1,501,961 flows after rebalancing (70% benign, 30% attack)
- Stratified split 70 / 15 / 15

## 1. The problem
Same goal as the paper: intrusion detection small enough for IoT, but now on a harder, more recent dataset with many more attack types, and testing whether a small neural network can beat a linear model on the same compact features.

## 2. The data: two levels of imbalance
- CICIoT2023, 63 CSV files, 39 numerical features, 34 classes.
- Working window: 712,311 flows. DDoS 72.31%, DoS 17.20%, Mirai 5.57%, benign only 2.33% (16,577 flows). Web-based (320 flows, 0.04%) and brute-force (204 flows, 0.03%) are tiny.
- Imbalance exists between benign and attack (macro level) and inside the attacks, where a few flood types dominate (micro level).

## 3. Rebalancing in two stages (real samples only, no synthetic data)
Stage I, class cap: the full dataset has 45,084,957 flows. Each class was capped at 200,000 samples, giving a planned working set of 4,431,023 without dropping rare classes.
Stage II, 70:30 redistribution: rebuilt so benign traffic is 70% and attacks 30%, keeping the attack families in their original proportions.

Final set, 1,501,961 flows:
| Family | Flows | Share |
|---|---|---|
| Benign | 1,051,373 | 70.00% |
| DDoS | 333,428 | 22.20% |
| DoS | 79,388 | 5.29% |
| Mirai | 25,845 | 1.72% |
| Spoofing | 4,776 | 0.32% |
| Other | 3,665 | 0.24% |
| Recon | 3,112 | 0.21% |
| Web-based | 246 | 0.02% |
| Brute force | 128 | 0.01% |

Benign went from 2.33% to 70%; attacks from 97.67% to 30%.

## 4. Preparation
Cleaning and outlier handling, label encoding of the 34 classes, normalisation of the numeric features, then a stratified 70/15/15 split that keeps class proportions.

## 5. Feature selection in three layers, five methods
1. Filter: Mutual Information and ANOVA F-score, combined in a four-part score (MI + ANOVA − redundancy penalty − sparsity penalty, where sparsity is the share of zero values).
2. Embedded: Random Forest importance and L1-regularised Logistic Regression. Features supported by both filter and embedded rankings form a candidate pool of 22.
3. Metaheuristic search over the 22 candidates: PSO, ACO and GWO, each scoring subsets by validation macro F1 (not accuracy, because accuracy hides weak minority classes).

Final vote across all five paradigms:
- Each method contributes its Top-15.
- Vote count = how many methods chose a feature; weighted Borda score = sum of (15 − rank + 1) across methods, so a feature ranked high counts more.
- Final Top-15 by Borda score.

Most stable features (chosen by all 5 methods): Header Length (Borda 72), Time To Live (51), Max (44), ack flag number (42), UDP (38).
Other key selected features: Tot sum, ack count, Number, Rate, IAT.

What they mean (use this for a "feature map" diagram):
| Feature | Group | What it catches |
|---|---|---|
| Header Length | Structure | crafted, abnormal packets |
| Tot sum | Volume | floods and bursts |
| ack count | TCP behaviour | abnormal acknowledgments |
| Number | Flow dynamics | packet density per flow |
| Rate | Timing | aggressive high-rate traffic |
| ack flag number | TCP flags | abnormal TCP control |
| IAT | Timing | attack pacing and burst timing |
| Time To Live | Protocol field | spoofing, bot-like regularity |
| Max | Packet size | large payloads, amplification |
| UDP | Protocol | connectionless floods |

## 6. Three classifiers on the same 15 features
- Logistic Regression: the baseline carried over from the paper.
- MLP: fully connected network that learns non-linear combinations.
- 1D-CNN: the 15 features are treated as a short sequence; small convolution kernels learn local combinations of neighbouring features, then dense layers classify the 34 classes. Its internal embeddings were also visualised with t-SNE.
- Runtime: Google Colab, GPU when available.

## 7. Results (test set)
| Model | Accuracy | Macro F1 | Weighted F1 | Train time (s) | Inference time (s) |
|---|---|---|---|---|---|
| 1D-CNN | 0.9072 | 0.4144 | 0.8942 | 168.46 | 1.26 |
| MLP | 0.9033 | 0.3901 | 0.8822 | 142.33 | 1.25 |
| Logistic Regression | 0.8867 | 0.3386 | 0.8673 | 229.49 | 0.07 |

Ablation (same table read as steps): LR → MLP → 1D-CNN improves all three scores each step, so the gain comes from the model as well as the features.
Balanced vs original data (1D-CNN): accuracy 0.7730 → 0.9072, weighted F1 0.7490 → 0.8942, but macro F1 0.5132 → 0.4144.
t-SNE: the 15 selected features keep a clearer class structure than all 39, and the CNN's learned embeddings separate classes further. (Qualitative only.)

## 8. Honest reading of the results
- Macro F1 is about 41%: the model is strong on the large classes (benign, big floods) and weak on many small attack types. Accuracy and weighted F1 look good because the large classes dominate.
- Macro F1 fell after rebalancing. The report's reading: the rebalanced test set exposes harder distinctions between attack classes. It also means rebalancing alone does not fix minority classes.
- Logistic Regression is by far the fastest at inference (0.07 s vs 1.26 s on the same test set), so the CNN buys accuracy with speed.

## 9. What I'd do next
- Target the minority classes: class-weighted loss, focal loss, or hierarchical detection (family first, then attack type).
- Report per-class recall and a confusion matrix for the small classes.
- Measure model size and per-flow latency on an edge-class device, not only Colab.
- Cross-dataset check against Bot-IoT from the paper.

## 10. What I learned
- On 34 imbalanced classes, macro F1 is the honest number; accuracy can hide whole attack types.
- Agreement between very different selectors (statistics, models, swarms) gives a stable, explainable feature set.
- A small 1D-CNN can add real accuracy over a linear model on the same 15 features, at a cost in inference time.
