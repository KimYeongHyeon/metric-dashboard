import type { LearnContent } from "../../types/topic";
import { presetState } from "./scenarioData";

export const synthesisLearn: LearnContent = {
  intro:
    "Image synthesis metrics compare distributions of real and generated images after mapping them into a feature space. FID and KID summarize global distribution separation, while Generative Precision and Generative Recall separate sample fidelity from coverage. The 2D features below make the statistics inspectable; a clinical benchmark must name the actual encoder, preprocessing, sample size, and support rule.",
  sections: [
    {
      id: "fid",
      title: "FID — Fréchet Inception Distance",
      formula:
        "\\begin{aligned}\\mathrm{FID}&=\\lVert\\mu_r-\\mu_g\\rVert_2^2+\\mathrm{Tr}(\\Sigma_r+\\Sigma_g\\\\&\\quad-2(\\Sigma_r\\Sigma_g)^{1/2})\\end{aligned}",
      figure: "synth-fid",
      meaning:
        "FID fits one Gaussian to real features and one to generated features, then compares their means and covariances.",
      features: [
        "Responds to a shift in the feature mean and to a change in covariance.",
        "Compresses each sample cloud into first and second moments, which makes large cohorts easy to summarize.",
      ],
      caveats: [
        "Different multimodal distributions can share similar means and covariances.",
        "The estimate is sample-size dependent, and its scale is tied to the chosen encoder and preprocessing.",
        "The usual Inception encoder was not trained to represent every medical imaging finding.",
      ],
      complements:
        "Pair with KID for an unbiased finite-sample estimator and with Generative Precision/Recall to separate fidelity from coverage.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("bridge-vs-edge"),
        spotlightMetric: "fid",
      },
    },
    {
      id: "kid",
      title: "KID — Kernel Inception Distance",
      formula:
        "\\begin{aligned}\\widehat{\\mathrm{KID}}&=\\frac{1}{m(m-1)}\\sum_{i\\ne j}k(x_i,x_j)\\\\&\\quad+\\frac{1}{n(n-1)}\\sum_{i\\ne j}k(y_i,y_j)\\\\&\\quad-\\frac{2}{mn}\\sum_{i,j}k(x_i,y_j)\\end{aligned}",
      figure: "synth-kid",
      meaning:
        "KID is an unbiased squared maximum mean discrepancy estimate, commonly using a degree-three polynomial kernel on image features.",
      features: [
        "Uses all pairwise within-set and cross-set kernel similarities.",
        "Its unbiased estimator remains interpretable for finite samples and can be slightly negative.",
      ],
      caveats: [
        "A negative estimate is sampling variation, not a negative population distance.",
        "Kernel, encoder, preprocessing, and sample count must be reported together with the value.",
        "A scalar discrepancy still does not reveal which modes or findings are missing.",
      ],
      complements:
        "Pair with FID to compare estimator behavior and with a feature-space plot or Generative Recall to inspect missing modes.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("finite-sample"),
        spotlightMetric: "kid",
      },
    },
    {
      id: "generative-precision",
      title: "Generative Precision",
      formula:
        "\\mathrm{Precision}=\\frac{1}{|G|}\\sum_{g\\in G}\\mathbf{1}[g\\in\\widehat{\\mathcal M}_R]",
      figure: "synth-precision",
      meaning:
        "Generative Precision estimates the fraction of generated features that fall inside a neighborhood-based support of the real features.",
      features: [
        "Makes unsupported generated samples visible as a fidelity-side failure mode.",
        "Can remain high when a generator stays inside only one reference mode.",
      ],
      caveats: [
        "The result changes with the feature representation, neighborhood rule, and k.",
        "High precision alone does not establish coverage of rare reference modes.",
        "Feature-space membership is not a substitute for expert review of anatomy or pathology.",
      ],
      complements:
        "Read with Generative Recall: precision asks where generated samples land; recall asks which reference regions are covered.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("mode-collapse"),
        spotlightMetric: "generativePrecision",
      },
    },
    {
      id: "generative-recall",
      title: "Generative Recall",
      formula:
        "\\mathrm{Recall}=\\frac{1}{|R|}\\sum_{r\\in R}\\mathbf{1}[r\\in\\widehat{\\mathcal M}_G]",
      figure: "synth-recall",
      meaning:
        "Generative Recall estimates the fraction of real features covered by the neighborhood-based support of generated features.",
      features: [
        "Drops when a generated set omits a separated reference mode.",
        "Can increase when generated samples spread across more of the reference support.",
      ],
      caveats: [
        "Spreading samples broadly can raise coverage while also introducing unsupported samples.",
        "Rare modes may be unstable in a small reference set.",
        "The support estimator and k must match when models are compared.",
      ],
      complements:
        "Read with Generative Precision and inspect the feature-space scatter to distinguish coverage from unsupported spread.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("mode-collapse"),
        spotlightMetric: "generativeRecall",
      },
    },
  ],
  complementarity: {
    intro:
      "These metrics answer related but non-identical questions, so the selected prediction can change with the statistic and support definition.",
    pairs: [
      { blindSpot: "First and second moments hide modes", blindMetric: "FID", caughtBy: "Generative Recall" },
      { blindSpot: "Finite-sample estimator behavior", blindMetric: "FID", caughtBy: "KID" },
      { blindSpot: "Fidelity without coverage", blindMetric: "Generative Precision", caughtBy: "Generative Recall" },
      { blindSpot: "Coverage with unsupported samples", blindMetric: "Generative Recall", caughtBy: "Generative Precision" },
    ],
    benchmarks: [
      {
        name: "Synthesis distribution report",
        task: "Compare real and generated medical-image cohorts",
        combination: "FID + KID + Generative Precision + Generative Recall + feature-space plot",
        perspective:
          "Global moment separation, kernel discrepancy, fidelity, and coverage are reviewed together.",
      },
    ],
  },
};
