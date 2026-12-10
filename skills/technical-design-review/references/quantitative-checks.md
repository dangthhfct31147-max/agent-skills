# Quantitative testing for engineering design

Read when load, latency, capacity, or cost metrics may change. Select relevant quantities; don't make every item a requirement for every project.

## Checkable calculation records

For each decision number, keep: location used in the plan → input and source → unit/period/range → formula → command actually run and result → assumption/limitation. You can use a small table or JSON/CSV with script in scratch. Numbers in prose and tables must have the same basis of calculation.

Input can be actual measurements, user-supplied facts, documented limits, or assumptions. Corresponding labeling; unknown values ​​kept as variables or ranges. The accuracy of the result matches the certainty of the input. For tools that require a separate environment, use the configured project environment.

Check units, convert units, sign, denominator, time period and range before calculating. Distinguish between average/peak, logical/physical, request/job/message, byte/bit, decimal/binary, and client/server as they affect the results. Each alternative comparison table uses the same definition.

## Select decision calculation

| Problem | Useful test | Point to clarify |
| --- | --- | --- |
| Request and job load | Number of agents × frequency × number of operations; baseline, peak and retry amplification | Active users vs subscriptions; burst/synchronization; At what level does the request arise? |
| Concurrency/queue | Service capacity, resource occupancy time, queue growth and backlog recovery | `L = λW` only describes the average under steady state conditions, with the same boundaries and units; Does not demonstrate p95 or burst tolerance |
| Latency | Critical path and budget for network, queue, process, provider; measure end-to-end flow when possible | Sequential versus parallel steps; warm/cold/cache; The sum of the nonself p95 components is the terminal p95 |
| Archive | Data generation rate × retention, then consider metadata/index/replica/backup and growth | Data before/after compression, copy hold, TTL/actual clear, temporary migration |
| Bandwidth | Payload × frequency × number of recipients, in correct transmission direction and period | Fan-out, retransmit, overhead, upload/download; Limit and charge at what boundaries |
| CPU | Throughput × CPU-time per job for average core demand; divide the target usage level when estimating headroom | Use measured CPU-time, separate I/O wait time and elapsed time; Measure burst, contention and parallel limits |
| Memory and connections | Resources per job × number of concurrent jobs, plus background and shared resources | Extreme payload, buffer/cache, per-process compared to the whole machine; avoid double counting of common caches; quota has not proven real capacity |
| Cost | Usage has units × unit price/tiers per period, plus fixed component and applicable operating component | By region/date/currency; free quota, minimum, egress, storage, request, tax/funding when within scope |

The calculation shows the consequences of the selected model. Compare the model with the actual flow: batching/cache changes the number of turns; fan-out/retry can be amplified; The queue only moves if the sustained traffic exceeds the service capacity.

## Scenarios and thresholds for changing options

Choose a base scenario and a reasonable bad state based on the mechanism. Consider the combined shock when the variables are related; do not assign probability from the number of scenarios. If no price or measurable coefficient is available, provide the formula/range and specify the data to be obtained.

Recalculate the constraint violation threshold or do another better solution. State the variable that changes, the variable that remains the same and the basis for calculation; Distinguish relative percentages from percentage points. Check the solution near the threshold using input or independent calculations when errors can reverse the decision.

## Independently tested and interpreted

Independently make at least one decision calculation from the requirements and original data, then compare the author's model. Choose the appropriate boundary/counterexample: zero load, quota limit, burst, timeout/retry or extreme retention. Use another formula, in small cases calculate directly or check constraints from the output; import with helper does not create independent tests.

Holds command output and execution scope. `exit 0` confirms that the program runs successfully according to its check; Numerical evaluation and modeling still need to be done. The numbers calculated from assumptions are conditional forecasts, not benchmarks. Specify which coefficients need to be measured on the target provider or device before committing the dependency.
