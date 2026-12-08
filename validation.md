# Stage 6 Validation Evidence

Validation run date: 2026-12-07  
Source revision: working tree based on d185cf4 (Log Stage 5 review recommendations)  
Browser: VS Code integrated Chromium browser  
Viewport checks: desktop 1280 x 900 px; phone 390 x 844 px

The exact reference inputs use +0.0030 in upper deviation and 0.0020 in
lower-deviation magnitude. Browser captures and accessibility snapshots were
inspected from the shared GDT Calculator page. Numeric outputs below are
recorded exactly as displayed by the app.

The practice-mode browser capture is saved as
[practice-validation.png](./practice-validation.png).

## Results

| Check | Inputs or steps | Observed result | Status |
| --- | --- | --- | --- |
| Fixed reference calculations | 0.1200 in / #2-56 UNC-2A, 0.1400 in / #4-40 UNC-2A, 0.1610 in / #6-32 UNC-2A, and 0.2030 in / #8-32 UNC-2A; fixed method | Outputs matched all four specification rows: (H, A, T1, T2) = (0.1180, 0.0320, 0.0128, 0.0192) in, (0.1380, 0.0260, 0.0104, 0.0156) in, (0.1590, 0.0210, 0.0084, 0.0126) in, and (0.2010, 0.0370, 0.0148, 0.0222) in | PASS |
| Floating reference | 0.1200 in, 0.0030 in, 0.0020 in, #2-56 UNC-2A; floating method | H = 0.1180 in, A = 0.0320 in, T1 = 0.0320 in, T2 = 0.0320 in; explanation states both features receive the full budget | PASS |
| Budget boundaries | Positive case; 0.1180 in basic, 0.0320 in lower, #2-56 UNC-2A for zero budget; smaller-hole negative-budget case | Positive budget calculated; zero showed T1 = T2 = 0.0000 in and “No clearance budget remains”; negative budget showed a corrective message and no stale result | PASS |
| Hole-deviation independence | Changed only upper deviation from 0.0030 in to 0.0050 in, then lower magnitude to 0.0030 in | Upper change produced maximum 0.1250 in while H and A stayed 0.1180 in and 0.0320 in; lower change produced H = 0.1170 in, A = 0.0310 in | PASS |
| Invalid input handling | Blank/zero basic diameter, negative deviations, excessive lower deviation, and negative budget | Browser validation or corrective application feedback appeared; stale results were hidden for the negative-budget case | PASS for tested cases |
| Fastener provenance | Selected #2-56 UNC-2A and inspected status, read-only field, and source hint | Status showed F = 0.0860 in; the field was read-only; source hint identified the highlighted slide 5 diameter | PASS for supported external rows |
| Internal/unsupported lookup | Inspected internal designation and attempted to use only published external options | Internal control is disabled and explicitly says source verification is pending; unsupported combinations cannot be selected | PARTIAL — internal source verification remains a release limitation |
| Stale selection and locked values | Calculated, changed external designation, switched methods, inspected F and split controls | Selection changes cleared results and updated the lookup; F remained read-only; fixed allocation remained locked at 40%/60% | PASS |
| Comparison | Calculated supported external candidates and inspected ascending rows and exclusions | Candidates sorted by nominal diameter; positive candidates calculated; oversized candidates were excluded with a reason | PASS for tested positive/negative cases; zero-budget comparison should receive an additional dedicated capture |
| Units, precision, and rounding | Reviewed inputs/results; tested 0.01285 against the 0.0128 in expected answer | Dimensions and tolerances displayed with in; midpoint answer rounded half-up and was correctly rejected as 0.0129 in, not accepted as 0.0128 in | PASS |
| Diagram and explanation | Reviewed fixed and floating modes | Accessible section description named the clearance hole, threaded hole, fastener, and nominal axis; text matched fixed 40%/60% and floating 100%/100% allocations | PASS |
| Practice mode | Correct and incorrect submissions, new problem cycling, floating T2, keyboard tabbing | One submission locked the answer and Check button; full worked solution and score appeared; floating T2 problem worked; Tab moved from answer to Check | PASS |
| Responsive layout | Phone viewport 390 x 844 px; desktop viewport 1280 x 900 px | Practice section remained present; no horizontal overflow at phone width | PASS |

## Known limitations and follow-up

- Internal threaded-hole data is intentionally unavailable until the authorized
  source, edition, table, fields, and redistribution permission are verified.
- The current browser evidence is a validation capture, not a certification
  against the full ASME standard. The app follows the course answer-sheet
  method and states that limitation in the interface.
- A future release should add a dedicated comparison capture containing positive,
  zero, and negative candidate budgets together.

