# Reading methods and sources

Read the relevant section on November 8, 2026. The lines below are test conditions, not a guarantee of a valid design.

| Design | Check what |
| --- | --- |
| Random (RCT/A-B) | Random unit and analysis unit, data loss, wrong group reception, propagation, uniform measurement. Prioritize ITT reporting. If cluster random, use appropriate error. |
| Difference in Difference (DiD) | Reasonable control behavior if no intervention, avoid group shock, check anticipation/sample composition. The previous trend is similar to support but has not established an assumption. If applied in multiple batches, check the method to handle inconsistent timing and effects. |
| Regression Discontinuity (RD) | Clear threshold rules, no variable manipulation, constant context around threshold, sensitivity check according to bandwidth. Local effects around threshold. |
| Tool variable (IV) | Reception modifier, with facility for independence and direct line exclusion. LATE interpretation requires monotonicity and shows the group compliance with that tool. |
| Regression/matching or before–after comparison | State the confounding factors and overlap. Observational regression requires identification assumptions. Single-group before–after comparisons do not create self-controls. |

- [Angrist and Pischke, Mastering ’Metrics — sample chapter Randomized Trials](https://assets.press.princeton.edu/chapters/s10363.pdf). Use the comparison group section, sampling bias, and assignment to determine the outcome being estimated.
- [Esther Duflo, Field Experiments and the Practice of Policy (2019)](https://www.nobelprize.org/uploads/2019/10/duflo-lecture.pdf). Use the sections on experimentation, policy design, and scaling to separate impact questions from implementation questions.
- [Economic Sciences Prize Council 2021 — Scientific Background](https://www.nobelprize.org/uploads/2021/10/advanced-economicsciencesprize2021.pdf). Use the Card, Angrist and Imbens sections to connect the nature/institution of variation with the causal assumption and the object receiving the impact.
- [Banerjee, Karlan and Zinman, Six Randomized Evaluations of Microcredit](https://www.povertyactionlab.org/sites/default/files/research-paper/AEJ%20Banerjee%20Intro.pdf). Use design and context to examine differences in populations, interventions, and outcomes across settings.
- [J-PAL, Adapting and Scaling Evidence-Based Programs](https://www.povertyactionlab.org/blog/10-26-20/devils-details-adapting-and-scaling-evidence-based-programs). Use local conditions and implementation capabilities to create a checklist for implementation in a new location.

Self-generated example. The purchase rate of the trial group increased from 10% to 15%, the comparison group from 9% to 13%. The DiD calculation is 1 percentage point. Need convincing reasons about the assumed evolution and error before calling a point an impact. If you have to gain at least 3 points to break even, compare the uncertainty to the threshold of 3, not just to zero.
