import { ResearchPaper } from '../../types/portfolio';

/**
 * Details are taken from the project brief. The source PDFs could not be
 * retrieved for review, so paper details will be expanded once the files are
 * provided. Publication status, venue and DOI are intentionally not stated.
 */
export const RESEARCH: ReadonlyArray<ResearchPaper> = [
  {
    slug: 'signal-to-safety',
    title: 'Signal-to-Safety: Predicting Railcar Wheel-set Failures from Noisy Sensor Data',
    category: 'Machine Learning · Predictive Maintenance',
    overview:
      'A machine learning pipeline for predicting railway wheel faults from noisy sensor data, comparing tree-based classifiers on an imbalanced dataset.',
    problem:
      'Wheel-set faults are rare compared with normal operation, and sensor readings are noisy. Predicting them requires handling class imbalance as well as signal quality.',
    methodology: [
      'Built a machine learning pipeline for railway wheel fault prediction.',
      'Applied feature engineering to the sensor data.',
      'Used SMOTE to address class imbalance.',
      'Evaluated Random Forest, XGBoost and LightGBM.',
    ],
    algorithms: ['Random Forest', 'XGBoost', 'LightGBM', 'SMOTE'],
    experimentalSetup: [
      'Classification of wheel-set failures from sensor-derived features.',
      'Performance compared with 5-fold cross-validation.',
    ],
    results: [
      'Random Forest achieved the best performance in the reported 5-fold cross-validation.',
    ],
    findings: [
      'Among the models tested, Random Forest was the strongest in this setting.',
    ],
    topics: ['Predictive Maintenance', 'Machine Learning', 'Classification', 'Imbalanced Data', 'Feature Engineering'],
    readUrl: 'https://drive.google.com/file/d/1sonCOnSnC6_lFUXxEeUe-WEovZ1MVTc8/view?usp=drivesdk',
  },
  {
    slug: 'hybrid-mes-knapsack',
    title: 'Hybrid MES-Knapsack Allocation for Fair and Efficient Participatory Budgeting',
    category: 'Algorithms · Combinatorial Optimization',
    overview:
      'A hybrid allocation algorithm that combines the Method of Equal Shares with knapsack optimization, aiming to use the budget well while keeping allocations fair.',
    problem:
      'Participatory budgeting must spend available funds efficiently without sacrificing fairness across groups of voters.',
    methodology: [
      'Proposed a hybrid of the Method of Equal Shares (MES) and knapsack optimization.',
      'Focused on improving budget utilization while preserving fairness.',
    ],
    algorithms: ['Method of Equal Shares (MES)', 'Knapsack optimization', 'Hybrid MES-Knapsack', 'Greedy baseline'],
    experimentalSetup: [
      'Compared against Greedy, Knapsack and MES approaches.',
    ],
    results: [
      'Quantitative results are to be added from the paper.',
    ],
    findings: [
      'Detailed findings are to be added from the paper.',
    ],
    topics: ['Combinatorial Optimization', 'Fair Allocation', 'Algorithm Design', 'Knapsack Optimization'],
    readUrl: 'https://drive.google.com/file/d/13pJVTwgKCld5_HSxla0K_wz0BR3h6Wj7/view?usp=drivesdk',
  },
];
