# GDT Calculator

## Purpose

Create a responsive web app that teaches users to solve a defined set of
Geometric Dimensioning and Tolerancing (GD&T) fastener-clearance problems.
The app will calculate position-tolerance budgets, show the calculation steps
and an explanatory section view, compare supported thread-size options, and
provide practice problems for users preparing for GD&T certification.

The app is an educational aid. It is not a substitute for the applicable ASME
standard, a qualified engineer, or formal certification training.

## Scope and terminology

- The deliverable is a web app that works on phone and desktop browsers. A
  native desktop application is not in scope.
- The initial supported calculation is a simplified assembly with a clearance
  hole and a threaded fastener, using the fixed-fastener or floating-fastener
  method described below.
- Use â€œGD&Tâ€ consistently in user-facing content. â€œGDT Calculatorâ€ is the
  product name.
- `T1` and `T2` are diametral position-tolerance zone values, in inches. `T1`
  applies to the clearance-hole feature; `T2` applies to the threaded-hole
  feature.
- The model assumes rigid parts, cylindrical features, a common nominal axis,
  and the hole and fastener dimensions entered by the user. It does not model
  bonus tolerance, datum shift, projected tolerance zones, pattern
  interactions, angular misalignment, thread engagement, or other assembly
  effects unless a later specification explicitly adds them.
- The section view is an explanatory diagram, not a manufacturing drawing.

## Governing method and assumptions

Use the answer-sheet method for this project; do not present its split as a
universal ASME rule.

1. `H` is the clearance hole's MMC diameter: the basic hole diameter minus the
   magnitude of its lower deviation.
2. For course examples, `F` is the value shown in the course source and must be labeled as a course value. Do not describe it as verified fastener MMC unless an authorized source confirms that mapping. A course-only result must not claim standard lookup verification or engineering equivalence.
3. `A = H - F` is the available diametral clearance budget.
4. For a floating-fastener problem, `T1 = 100% Ã— A` and `T2 = 100% Ã— A`. Each
   feature gets the full available tolerance under this project's
   floating-fastener method.
5. For a fixed-fastener problem, `T1 = 40% Ã— A` and `T2 = 60% Ã— A`. This
   fixed split reproduces the supplied answer sheet and is not user-editable
   in the initial release.
6. Reject a case when either hole limit is nonpositive or `A < 0`. If `A = 0`,
   show zero tolerance and clearly warn that no clearance budget remains.

Before release, document the assembly constraint represented by â€œfixedâ€ and
â€œfloatingâ€ and confirm that the illustrated feature relationships match the
answer-sheet method. Keep the assumptions visible in the explanation view so
users do not mistake this simplified model for a complete GD&T analysis.
Until the answer sheet defines the physical assembly constraints, treat
â€œfixedâ€ and â€œfloatingâ€ as names for the two calculation methods above; do not
claim that the diagrams establish a universal engineering definition.

## Thread data and fastener MMC

- For course-only examples, use the highlighted values in the **Nominal
  Thread Size, D (in)** column on slide 5, “Thread Size Standardization,” as
  `F`. Label this value as course-provided, not as verified fastener MMC.
  Selecting an external designation fills the read-only field in inches. The
  two external classes listed for each size and series share this course value.
- The reference cases use ASME B1.1-2003 data to match the supplied
  answer-sheet examples. Before release, document why this edition is used
  rather than a later edition and identify the exact source, edition, table,
  and data fields used.
- Verify that the team has permission to use and redistribute any standard
  data bundled with the app. Do not copy or publish data without authorization.
  If redistribution is not permitted, use an authorized runtime source or
  provide a source reference without bundling restricted tables.
- Maintain a documented supported-combination list. A thread designation must
  include the complete class, not only the A/B role; represent supported
  designations such as `2A` and `2B` where the source provides them. Do not
  silently map every external thread to one class and every internal thread to
  another.
- The lookup must distinguish external fastener threads from internal threaded
  holes. For each supported row, display the full designation, nominal major
  diameter, major-diameter limits, pitch-diameter limits, minor-diameter value
  or range, tensile-stress area when supplied, and the standard name and
  edition. Label major and pitch diameters separately.
- For a standards-based lookup, populate `F` only from a verified fastener MMC value in the authorized dataset. Show the exact source row and diameter definition. Do not substitute nominal major diameter for `F` unless the verified mapping explicitly defines them as the same. Course-only results must visibly identify the slide 5 value as unverified for MMC.
- If a designation has no verified `F` mapping, mark it unavailable for calculation. Thread-size comparisons may use only candidates with verified `F` values defined on the same basis as the selected calculation.

The slide establishes the course values for the rows it shows, but does not
establish that those values are standard MMC limits or that standard data may
be redistributed. Additional designations require a documented source and
mapping before they become available. Complete the engineering verification
checklist before presenting the lookup as standards-based.

### Engineering verification before release

- Record the authorized source, standard edition, table, and data fields for every thread value. Document permission to bundle or access the data.
- Check the implemented slide 5 lookup against the highlighted column and the answer-sheet reference cases.
- Publish and verify the supported size/TPI/series/class combinations and their lookup values against the selected source.
- Confirm what physical assembly constraints the project means by fixed and floating. Check that the diagrams represent those constraints and the answer-sheet method.

## Inputs

All dimensions use inches. Every numeric value shown to the user must include
its unit. Reject non-finite, missing, or invalid values with a message that
explains how to correct them; do not silently clamp or substitute values.

| Input | Control | Allowed range or rule |
| --- | --- | --- |
| Calculation method | Dropdown | Required: fixed fastener or floating fastener. |
| Threaded component | Dropdown | Required: external fastener and/or internal threaded hole as applicable to the selected assembly. A fixed-fastener setup must identify both the clearance-hole feature and the threaded-hole feature; one role selector must not hide either component. |
| Thread designation | Dropdown | Only combinations present in the published supported-combination list. Include size, TPI, series, and complete class designation. TPI is a positive whole number. |
| Drawing nominal major diameter | Read-only lookup | Display the selected row's value. Custom thread designations are not supported in the initial release. Do not use nominal major diameter as `F` unless the verified source mapping says they are the same. |
| Clearance-hole basic diameter | Number input, step `0.0001 in` | `0.0001 in` through `6.0000 in`. This is the app's input limit, not a claim about the full standard range. |
| Upper hole deviation magnitude | Number input, step `0.0001 in` | `0 in` through `6.0000 in`, subject to the maximum hole limit being no greater than `6.0000 in`. |
| Lower hole deviation magnitude | Number input, step `0.0001 in` | `0 in` through basic diameter minus `0.0001 in`, so minimum hole limit remains at least `0.0001 in`. |
| Course fastener value, `F` | Read-only course lookup from the selected external designation; show the exact course source and state that MMC equivalence is unverified | Must be positive and no greater than `H`. Do not present a course-only value as an authorized standards-based MMC lookup. |
| Fixed-fastener split | Read-only display | Fixed at 40% for `T1` and 60% for `T2` in the initial release. |
| Practice answer | Number input, step `0.0001 in` | `0 in` through `6.0000 in`; use the unit and precision shown with the question. |

For each numeric input, display its minimum, maximum, and step in the UI.
Thread-designation limits come from the published supported-combination list.
Reject non-finite values and values outside the limits above. The upper hole
deviation determines the maximum hole limit and must be displayed, even though
the current `H` and `A` equations use the lower deviation only.

## Calculations

### Thread lookup

Use the selected external or internal thread row from the authorized,
versioned dataset. Show its full designation and available lookup values.
Explain that nominal major diameter and pitch diameter are different values,
and show the source and edition for every lookup.

1. Fastener value: for course examples, read `F` from the selected course
   designation and show its slide 5 source. Do not call it verified MMC.
   Standards-based calculations require an authorized source row and a
   verified diameter definition before they may be offered.
2. Minimum hole limit / hole MMC: `H = basic hole diameter - lower deviation magnitude`.
3. Maximum hole limit: `basic hole diameter + upper deviation magnitude`.
4. Available diametral budget: `A = H - F`.
5. Floating-fastener method: `T1 = 100% × A`; `T2 = 100% × A`.
6. Fixed-fastener method: `T1 = 40% × A`; `T2 = 60% × A`.
Show substitutions using the selected input values. Keep full precision in the
calculation logic; round only for display. Do not treat the unused upper
deviation as if it changes `H` or `A`.

## Thread-size comparison

- For standards-based results, compare only designations in the published
  supported-combination list with verified `F` values using the same diameter
  definition as the active case. Course-only results may compare only the
  slide 5 course values and must identify those values as unverified for MMC.
- For each candidate, calculate `A`, `T1`, and `T2` with the selected fixed or
  floating method. Exclude candidates with `A < 0`; identify `A = 0` as having
  no remaining clearance budget.
- Display the complete thread designation, thread role, `F` and its source,
  `A`, `T1`, and `T2`. Sort by nominal major diameter in ascending order.
- If no verified `F` exists for a candidate, identify it as unavailable for
  calculation rather than estimating or silently omitting the reason.

## Outputs and visualization

Show the selected thread designation and lookup values, then show `H`, the
maximum hole limit, `F`, `A`, `T1`, and `T2`, each with inch units. Include
the equations, substitutions, and a plain-language explanation of which part
receives each tolerance.

The section view must label the clearance hole, threaded hole, fastener,
nominal axis, hole limits, and position-tolerance zones. It must distinguish
the fixed and floating conditions and visually indicate the 40%/60% split or
the full-budget allocation as applicable. Provide text labels or equivalent
accessible descriptions so the diagram is not the only source of information.

For displayed calculation results, show enough decimal places to reproduce
the validation values below, using at least four decimal places when needed.
Clearly distinguish rounded display values from full-precision values.

## User experience and practice mode

1. Home: choose the supported calculation method.
2. Setup: enter the required dimensions, identify both relevant features,
   select supported thread data, and review units and valid ranges.
3. Results: see the calculation, thread lookup, candidate comparison, and
   section view.
4. Explanation: open detailed equations and assumptions. Define MMC, TPI, `H`, `F`, `A`, `T1`, and `T2` in plain language. Explain why the selected fixed- or floating-fastener method uses its equations, and connect each result to its input or lookup source. Address common GD&T confusion: distinguish nominal major diameter from pitch diameter and identify the course `F` as unverified for MMC; explain basic, minimum, and maximum hole diameters; and clarify that `T1` and `T2` are diametral tolerance-zone values, with radial offset equal to half the diametral value when discussing feature-center displacement. Keep the explanation within this project's simplified answer-sheet assumptions.
5. Practice: generate or select a valid problem, accept an answer, and show
   the worked solution after submission.

Practice problems must be generated only from valid supported inputs and
documented ranges. Accept an answer when it rounds to the same value as the
expected answer at the number of decimal places displayed in the question,
using decimal round-half-up behavior.
Allow one submission per question, then show the expected value and full
worked solution. Display the score as correct answers over attempted
questions. The app must not describe a practice question as an official ASME
exam question.

The responsive layout must work on phone and desktop browsers. Controls,
errors, results, and diagrams must have clear labels, keyboard access, and
accessible contrast. The calculation logic must be separated from the UI so
that it can be tested independently.

## Validation

Keep one canonical validation section. Automated or repeatable checks must
cover the hand-worked cases, thread lookup, comparison behavior, invalid
inputs, rounding, and both calculation methods.

### Fixed-fastener reference cases

For each row, use a `+0.003 in` upper hole deviation, a `-0.002 in` lower hole
deviation, and the fixed `40%/60%` split. The displayed intermediate values
and outputs must match:

| Basic hole diameter (in) | F (in) | H (in) | A = H - F (in) | T1, clearance hole (in) | T2, threaded hole (in) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0.120 | 0.086 | 0.118 | 0.032 | 0.0128 | 0.0192 |
| 0.140 | 0.112 | 0.138 | 0.026 | 0.0104 | 0.0156 |
| 0.161 | 0.138 | 0.159 | 0.021 | 0.0084 | 0.0126 |
| 0.203 | 0.164 | 0.201 | 0.037 | 0.0148 | 0.0222 |

All table values are inches and reproduce the supplied answer sheet. These
fixtures validate the equations and display only; they do not prove that `F`
is derived correctly from any thread designation.

### Floating-fastener reference case

Use the first fixed-fastener row's dimensions and select the course designation whose slide 5 value supplies `F = 0.086 in`. Verify `H = 0.118 in`, `A = 0.032 in`, `T1 = 0.032 in`, and `T2 = 0.032 in`.

### Additional required checks

- Invalid dimensions: zero or negative basic diameter; negative deviations;
  lower deviation equal to or greater than the basic diameter; nonpositive
  resulting hole limits; non-finite input; and a fastener value that makes
  `A < 0`. Verify each produces a corrective error and no result.
- Thread data: verify supported and unsupported size/TPI/series/class
  combinations against the authorized source; verify complete external and
  internal designations and all displayed values against selected source rows.
- `F` provenance: verify the source label and diameter definition are visible.
  Verify that nominal major diameter is not silently substituted for `F`.
- Comparison: verify candidate filtering, calculation, source display, and
  ascending nominal-major-diameter ordering, including candidates with `A = 0`
  and `A < 0`.
- Rounding: verify full-precision arithmetic and enough displayed places to
  reproduce every reference result.
- Practice and visualization: verify generated problems are valid, answers
  are checked at the documented display precision, the score is correct, and
  the section view labels and text description match the selected method.

### Validation plan

Run these checks on the completed app. For each check, record the build or revision, browser and device, exact inputs and steps, expected result, observed result, pass/fail, and evidence (such as a screenshot or calculation capture). A check passes only when the observed result matches the expected result and no unrelated value or state changes.

| Check | How to test | Expected result and pass evidence |
| --- | --- | --- |
| Fixed-fastener reference calculations | Enter each of the four reference cases above with the stated hole deviations and fixed split. | `H`, `A`, `T1`, and `T2` match the table exactly at the displayed precision; retain a result capture for every case. |
| Floating-fastener calculation | Use the floating reference case above. | `T1 = T2 = A = 0.032 in`; the explanation says each feature gets the full available tolerance. |
| Budget boundaries | Enter cases where `A > 0`, `A = 0`, and `A < 0`. | Positive `A` calculates normally; zero shows zero tolerance and a no-clearance warning; negative `A` is rejected with a corrective message and no result. |
| Hole deviation independence | Change only the upper hole deviation while keeping all other inputs fixed, then change only the lower deviation. | The upper deviation changes the maximum hole limit but not H or A; the lower deviation changes the minimum hole limit, H, and A as specified. |
| Input boundary and break tests | Try blank fields, zero and negative diameters, negative deviations, lower deviation equal to or greater than the basic diameter, values just inside and outside each documented limit or step, extremely large values, nonnumeric text, `NaN`, and positive or negative infinity. Inspect the visible range guidance for every numeric field. | Valid boundary values are handled as specified. Invalid values show a corrective error, do not calculate, and never display `NaN`, infinity, or stale results. Each numeric field visibly shows its current minimum, maximum, and step, including dynamic deviation limits. |
| Lookup and `F` provenance | Select supported external course designations, then try unsupported size/TPI/series/class combinations and inspect the internal lookup and source explanation. | Course values display their source and are explicitly marked unverified as MMC. Unsupported and internal values remain unavailable. A standards-based lookup is not enabled until its authorized source, permission, and complete required fields are verified. |
| Stale-selection and locked-field tests | Select a fastener, note `F`, change designation repeatedly, switch calculation method, and try to edit read-only `F` and the fixed split. | The displayed `F` and results always match the current selection; old values never persist. The split remains 40%/60% and cannot be changed. |
| Thread-size comparison | Use a case with candidates producing positive, zero, and negative `A`; inspect ordering and source labels. | Positive candidates calculate and sort by nominal major diameter; zero-budget candidates are identified; negative-budget or unverified candidates are excluded with a reason. |
| Units, precision, and rounding | Review every input and output, then use values that exercise the documented display precision and exact rounding ties. | Every displayed dimension and tolerance has inch units; arithmetic keeps full precision and display rounding follows the documented rule. Results reproduce the answer-sheet values. |
| Diagram and explanation | Review both methods and compare all labels and allocations with the selected calculation. | The diagram and text identify the same features, limits, method, and tolerance allocation; the explanation distinguishes the diameter concepts and diametral tolerance from radial offset. |
| Practice and accessibility | Generate valid and invalid practice candidates; submit correct and incorrect answers; navigate by keyboard and inspect phone and desktop layouts and text contrast. | Only valid problems appear; answer checking, one-submission behavior, worked solution, and score follow the spec. Controls and results remain labeled, usable by keyboard, and readable at both screen sizes. Normal text meets at least 4.5:1 contrast against its background. |

If any check fails, capture the inputs and observed output, investigate and fix the cause, then rerun that check and any affected checks. Record the fix and retest result; do not report a failed check as passing.
Before the final presentation, run and record this plan, document failures and
fixes, and include the validation evidence in the project deliverables.

## Out of scope

- Native desktop applications and 3D models.
- Designing parts for construction or treating the calculator as an approved
  engineering analysis tool.
- Claiming to replace an ASME standard, a qualified engineer, formal
  certification training, or official exam questions.

## Team workflow

| Stage | Owner | Features and deliverables |
| --- | --- | --- |
| 1. Page mockup | Kinsey | Mock up the phone and desktop layouts. Walk through an answer-sheet example from setup to results and show where students open the explanation and practice views. |
| 2. Inputs and thread lookup | Kinsey | Build the method selector, hole-dimension fields, and thread selector. Document the authorized thread data and populate the read-only fastener MMC value `F` from its verified source row. |
| 3. Calculator | Colin | Calculate the hole limits, clearance budget, and tolerances for both methods. Apply the locked 40%/60% split for fixed fasteners. Handle invalid inputs and zero clearance, and check the results against the reference cases. |
| 4. Explanation, diagram, and comparison | Colin | Show the worked equations and explain which feature receives each tolerance. Label the section view for each method and compare supported thread sizes using the same calculation. |
| 5. Practice mode | Jared | Generate valid problems, grade one submission per question at the stated precision, show the worked solution, and track correct answers over attempted questions. |
| 6. Validation and demo | Jared | Run the validation plan, record results, and coordinate fixes and retests with the feature owners. Prepare the README, screenshots, validation evidence, and final presentation and demo. |

Each team member maintains their own prompt log and records their work for the contribution report.

## Project deliverables

- A working web app that performs the supported calculations with useful
  engineering substance beyond a mockup.
- This specification, including verified assumptions, data provenance,
  supported ranges, and exact hand-worked cases.
- Validation evidence showing the plan was run, failures investigated, and
  fixes documented.
- A README with the project description, usage instructions, screenshots, and
  run instructions.
- One complete prompt log in `prompt-logs/` for each team member.
- Commit history and prompt logs showing contributions, plus a report
  describing each team member's contribution.
- A presentation and demonstration showing the working app, validation
  results, and engineering calculations.
- At least one thoughtful quality improvement, such as a clear visualization,
  practice mode, accessibility improvement, or robust error guidance.
