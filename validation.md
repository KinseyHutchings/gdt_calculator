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

## Follow-up validation run

Run date: 2026-12-08

Source revision: `95dc364`

Browser: VS Code integrated Chromium, opened from the local `index.html`

Responsive checks: phone viewport 390 x 844 px; desktop viewport 1280 x 900 px

The checks below were repeated against the current app. PASS means the
validation-plan behavior was observed; FAIL means at least one stated
requirement remains unmet. This browser run does not verify engineering
equivalence to ASME or close the source and assembly-definition release gates.

| Check | Inputs or steps | Observed result and reason | Status |
| --- | --- | --- | --- |
| Fixed-fastener reference calculations | Enter the four reference rows from `spec.md`, with +0.0030 in upper and 0.0020 in lower-deviation magnitude. | All four H, A, T1, and T2 outputs matched the specification to four decimal places. | PASS |
| Floating-fastener calculation | Use the first reference row with #2-56 UNC-2A and floating method. | H = 0.1180 in, A = 0.0320 in, and both tolerances = 0.0320 in; the explanation says both features receive the full budget. | PASS |
| Budget boundaries | Test positive budget, zero budget using 0.1180 in basic diameter and 0.0320 in lower deviation, and negative budget using 0.0879 in basic diameter. | Positive budget calculated; zero displayed 0.0000 in tolerances and a no-clearance warning; negative budget showed a corrective message and hid results. | PASS |
| Hole deviation independence | Use 0.1200 in basic diameter, 0.0860 in F, and 0.0020 in lower deviation; change upper deviation to 0.0050 in, then lower deviation to 0.0030 in. | Upper change affected only the maximum limit (0.1250 in); H and A stayed 0.1180 in and 0.0320 in. Lower change produced H = 0.1170 in and A = 0.0310 in. | PASS |
| Input boundary and break tests | Try blank, zero, negative, off-step, excessive basic diameter and deviations; lower deviation equal to and greater than basic diameter; non-finite text; 0.0001 in and 6.0000 in limits; and maximum hole exactly 6.0000 in. | Invalid entries were rejected with feedback and no result; NaN and infinities were sanitized to blank and rejected. Valid boundary inputs were accepted, with negative clearance still rejected. However, upper/lower field hints do not visibly show their dynamic maximum and step, contrary to the input requirements. | FAIL |
| Lookup and `F` provenance | Select both external classes for all listed size groups; inspect F, source text, read-only state, unsupported options, and internal designation control. | The 22 external options updated F consistently, including both classes for each group. F is read-only and the course slide is cited. Internal data is disabled; the app does not show the full required major/pitch/minor/tensile-area lookup fields, nor evidence of authorized source/reuse verification. | FAIL |
| Stale-selection and locked-field tests | Calculate, change designation, recalculate, switch methods, inspect F and fixed split. | Changing designation cleared stale results and updated F; recalculation used the new F. F is read-only; the fixed allocation remains 40%/60% and has no editable control. | PASS |
| Thread-size comparison | Use 0.1180 in basic diameter, 0.0320 in lower deviation, and 0.0860 in F to produce positive, zero, and negative candidate budgets. | Positive candidates appeared in ascending nominal-diameter order; zero-budget #2 candidates were labeled “No clearance”; 18 larger designations were excluded with a reason. | PASS |
| Units, precision, and rounding | Inspect results and run the fixed reference cases; submit 0.01285 in for the 0.0128 in practice answer. | Displayed result values included inch units and matched the references. The half-up tie rounded to 0.0129 in and was correctly rejected against 0.0128 in. | PASS |
| Diagram and explanation | Calculate fixed and floating reference cases; inspect accessible labels, text, hole limits, zones, and allocations. | Both methods showed the clearance hole, fastener, threaded hole, nominal axis, hole limits, and T1/T2 allocations; descriptions and equations matched the selected method. Physical assembly equivalence to the source remains an open release gate. | PASS |
| Practice and accessibility | Submit blank, tie, and correct answers; cycle all five built-in problems; inspect score, one-submission lock, worked solutions, keyboard focus, and phone/desktop layout. | Invalid blank did not count; the tie was rejected; correct answers produced a score of 4 correct / 5 attempted and locked each question. Keyboard navigation and responsive overflow checks passed. A sampled field-hint contrast was 3.73:1 against white, below the common 4.5:1 target for normal text. | FAIL |

This run used browser interaction checks; there is no automated application
test suite. Calculation logic is still embedded in `index.html`, so the
specification's requirement to separate it for independent testing remains
unmet.

## Post-fix validation

Run date: 2026-12-08
Source revision: working tree based on `d185cf4`
Browser: VS Code integrated Chromium, local `index.html` and calculation test page
Viewports: desktop 1280 x 900 px; phone 390 x 844 px

This retest follows the fixes for dynamic input guidance, text contrast, course
data labeling, and calculation separation. It supersedes the corresponding
failures in the prior run; it does not certify the underlying thread values or
the course assembly model.

| Check | Retest evidence | Status |
| --- | --- | --- |
| Fixed-fastener reference calculations | All four specification cases matched H, A, T1, and T2 at four decimal places; displayed dimensions included inches. | PASS |
| Floating-fastener calculation | The first reference case produced H = 0.1180 in, A = 0.0320 in, T1 = 0.0320 in, and T2 = 0.0320 in; the explanation assigns the full budget to both features. | PASS |
| Budget boundaries | Positive, zero, and negative budgets were checked. Zero showed 0.0000 in tolerances and a no-clearance warning; negative clearance produced corrective feedback and hid the result. | PASS |
| Hole-deviation independence | Changing only the upper deviation changed the maximum hole limit to 0.1250 in while H and A stayed 0.1180 in and 0.0320 in. Changing only the lower deviation produced H = 0.1170 in and A = 0.0310 in. | PASS |
| Input boundary and range guidance | Blank input was rejected without retaining results. Current upper and lower deviation hints visibly included their dynamic maximum and 0.0001 in step. Calculation tests also rejected zero/invalid dimensions, excessive lower deviation, non-finite values, and an invalid method. | PASS |
| Lookup and `F` provenance | All 22 supported external options populated read-only course `F`; source and caveat text were visible, while internal lookup remained disabled. This confirms guarded course-only behavior, not standards-based lookup: source authorization and MMC equivalence remain unverified. | PASS — guarded behavior |
| Stale selection and locked values | Changing from #2-56 UNC-2A to #4-40 UNC-2A updated F from 0.0860 in to 0.1120 in and hid stale results until recalculation. The fixed split remains non-editable at 40%/60%. | PASS |
| Thread-size comparison | Positive candidates appeared in nominal-major-diameter order; zero-budget #2 candidates were labeled “No clearance”; oversized candidates were excluded with a reason. | PASS |
| Units, precision, and rounding | Result dimensions carried inch units. A 0.01285 in practice answer was rounded half-up and rejected against the expected 0.0128 in answer. | PASS |
| Diagram and explanation | Fixed and floating diagrams and text matched their selected course method and tolerance allocations. The UI continues to state that physical assembly constraints are not independently engineering-verified. | PASS — course model only |
| Practice and accessibility | All five built-in problems cycled; the tie answer was rejected; correct submission locked the answer and updated the score and worked solution; keyboard navigation passed. The visible-text contrast audit found no normal-text contrast below 4.5:1. | PASS |
| Responsive layout | No horizontal overflow at 390 x 844 px; desktop check used 1280 x 900 px. | PASS |
| Independent calculation tests | The standalone browser test page reported 5 passed and 0 failed for reference cases, budgets, deviation effects, and invalid inputs. | PASS |

### Remaining release limitations

- The course slide values are not independently verified as external-thread
  MMC values, and permission to redistribute standard data is unverified.
- Internal threaded-hole lookup remains unavailable pending an authorized,
  complete source.
- The fixed/floating physical assembly constraints have not been independently
  engineering-verified. The application remains an educational course aid,
  not an approved engineering tool.

## Remaining-check retest

Run date: 2026-12-08 10:33 local time
Source revision: `f26a742`
Browser: VS Code integrated Chromium
Viewports: desktop 1280 x 900 px; phone 390 x 844 px

| Check | Inputs or steps | Observed result | Status |
| --- | --- | --- | --- |
| Numeric input boundaries and break tests | Checked basic diameter 0.0001 in and 6.0000 in; zero, negative, over-maximum, off-step, and 1e300 in values. With basic diameter 0.1200 in, checked upper deviation 0.0000 in and 5.8800 in, plus negative, over-maximum, off-step, and 1e300 in values; checked lower deviation 0.0000 in and 0.1199 in, plus negative, equal-to-basic, greater-than-basic, off-step, and 1e300 in values. Also passed NaN, infinities, and nonnumeric strings to the number-field value setter. | Every in-range boundary passed validity; invalid values failed it. The browser sanitized non-finite/nonnumeric values to blank, and invalid input cleared previous results without displaying NaN or infinity. All numeric controls visibly showed their minimum, maximum, and step, including the dynamic deviation limits. | PASS |
| Lookup options and `F` provenance | Iterated all listed external designations, checked class suffix, four-decimal course value, read-only state, and matching `F` across both classes for each size. Inspected the source and MMC/permission caveat and internal control. | All 22 options across 11 size groups were consistent; internal lookup remained disabled. This verifies guarded course behavior only; it cannot verify the values against an authorized standard source or prove MMC equivalence. | PASS — guarded behavior |
| Fixed references and selection changes | Re-entered the four fixed reference cases with +0.0030 in upper and 0.0020 in lower-deviation magnitude; changed #2-56 UNC-2A to #4-40 UNC-2A after calculation. | All four H, A, T1, and T2 sets matched the specification. The selection change updated F from 0.0860 in to 0.1120 in and cleared stale results; recalculation used the new designation. | PASS |
| Floating reference, diagram, and explanation | Used 0.1200 in basic diameter, 0.0030 in upper deviation, 0.0020 in lower-deviation magnitude, and #2-56 UNC-2A; switched from fixed to floating. | H = 0.1180 in, A = 0.0320 in, and both tolerances = 0.0320 in. The floating diagram and text named the separate nut and full-budget allocations; accessible feature labels and term definitions were present. | PASS — course model only |
| Comparison filtering and ordering | Used 0.1180 in basic diameter and 0.0320 in lower-deviation magnitude with #2-56 UNC-2A, giving H = 0.0860 in. | Positive #0 candidates appeared before zero-budget #2 candidates in nominal-major-diameter order; zero rows said “No clearance”; larger negative-budget candidates were excluded with a reason. | PASS |
| Practice inputs, scoring, and rounding | Tried blank and incorrect answers; submitted the 0.01285 in tie for the 0.0128 in answer; cycled and answered all five built-in problems. | Blank input did not count; incorrect and tie submissions were rejected and locked after one attempt; the tie rounded half-up. All five problems accepted their expected answers and the score reached 5 correct / 5 attempted with worked solutions. | PASS |
| Accessibility and responsive layout | Audited visible text contrast and checked overflow with populated results and practice states at both viewports. | No sampled normal text fell below 4.5:1; no horizontal overflow appeared at either viewport. | PASS |
| Independent calculation tests | Opened `tests/calculator.test.html`. | 5 passed and 0 failed. | PASS |

The remaining unverified items are engineering/source release gates, not
calculator-behavior checks: authorized thread-data provenance and MMC mapping,
redistribution permission, and independent verification of the physical
assembly model.

## Post-layout retest

Run date: 2026-12-08 10:50 local time
Source revision: `9675084` plus the uncommitted layout change
Browser: VS Code integrated Chromium
Viewports: desktop 1280 × 900 px; phone 390 × 844 px

| Check | Retest evidence | Status |
| --- | --- | --- |
| Setup, results, and assembly-section order | At both viewports, the setup panel is followed vertically by “Calculation results,” then the fixed-fastener section. The results navigation anchor resolves to the moved section. | PASS |
| Calculation and lookup regression | Rechecked fixed reference cases, floating reference, zero/negative budgets, stale-result clearing, supported lookup options, and comparison behavior after moving the section. | PASS — guarded course behavior; source/MMC limitations remain |
| Practice and keyboard interaction | Blank answers did not count; incorrect and rounding-tie submissions were rejected and locked with worked solutions; keyboard focus moved from answer to Check; all five valid problems reached 5 correct / 5 attempted. | PASS |
| Contrast and responsive layout | With results and practice populated, no sampled normal text fell below 4.5:1 at either viewport; phone layout had no horizontal overflow. | PASS |
| Independent calculation tests | `tests/calculator.test.html` reported 5 passed and 0 failed. | PASS |

This layout retest does not change the remaining release limitations: authorized
thread-data provenance and MMC mapping, redistribution permission, and
independent verification of the physical assembly model remain unverified.

## Practice answer field readability retest

Run date: 2026-12-08 11:04 local time
Source revision: `b6943ba` plus the uncommitted answer-field change
Browser: VS Code integrated Chromium
Viewports: desktop 1280 × 900 px; phone 390 × 844 px

| Check | Retest evidence | Status |
| --- | --- | --- |
| Answer field readability | Placeholder now reads “Enter value.” The field measured 280 px wide on desktop and 300 px on phone; the placeholder fits within the available text area at both sizes. | PASS |
| Calculation and comparison regression | All four fixed reference cases and the floating reference matched; positive, zero, and negative budgets, deviation independence, all 22 supported lookup rows, stale-selection clearing, and comparison filtering/order were checked. | PASS — guarded course behavior; source/MMC limitations remain |
| Input boundaries | Basic diameter minimum/maximum and invalid values, dynamic deviation ranges and step, equal-to-basic lower deviation, and practice-answer limits were checked. | PASS |
| Diagram and practice behavior | Fixed and floating diagrams and results matched their method. Blank and tie answers were rejected correctly; all five valid practice answers locked after one submission and reached 5 correct / 5 attempted. | PASS |
| Keyboard, contrast, and responsive layout | Keyboard focus moved from the answer field to Check. No sampled normal text fell below 4.5:1; no horizontal overflow appeared at either viewport. | PASS |
| Independent calculation tests | `tests/calculator.test.html` reported 5 passed and 0 failed. | PASS |

Two initial browser assertions expected different wording for the negative-budget
message and comparison exclusions. Follow-up checks confirmed the app displayed
the corrective “fastener is larger than the minimum hole” message, hid stale
results, and identified 18 designations exceeding the minimum hole diameter.
This did not indicate an application failure.

The existing release limitations remain: authorized thread-data provenance and
MMC mapping, redistribution permission, and independent verification of the
physical assembly model are unverified.

