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
- Use “GD&T” consistently in user-facing content. “GDT Calculator” is the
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
2. `F` is the fastener MMC diameter used by the answer-sheet method. It is an
   independently sourced value; do not infer it from nominal major diameter.
3. `A = H - F` is the available diametral clearance budget.
4. For a floating-fastener problem, `T1 = 100% × A` and `T2 = 100% × A`. Each
   feature gets the full available tolerance under this project's
   floating-fastener method.
5. For a fixed-fastener problem, `T1 = 40% × A` and `T2 = 60% × A`. This
   fixed split reproduces the supplied answer sheet and is not user-editable
   in the initial release.
6. Reject a case when either hole limit is nonpositive or `A < 0`. If `A = 0`,
   show zero tolerance and clearly warn that no clearance budget remains.

Before release, document the assembly constraint represented by “fixed” and
“floating” and confirm that the illustrated feature relationships match the
answer-sheet method. Keep the assumptions visible in the explanation view so
users do not mistake this simplified model for a complete GD&T analysis.
Until the answer sheet defines the physical assembly constraints, treat
“fixed” and “floating” as names for the two calculation methods above; do not
claim that the diagrams establish a universal engineering definition.

## Thread data and fastener MMC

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
- `F` must be shown with its source and definition. The current reference
  values (`0.086 in`, `0.112 in`, `0.138 in`, and `0.164 in`) match the answer
  sheet, but must not be assumed to be MMC merely because they match nominal
  major diameters. Before deriving `F` from a thread designation, verify the
  exact diameter/limit used by the answer sheet against an authorized source.
- Until that mapping is verified, accept `F` as an explicit positive input
  with a required source label. Do not auto-substitute nominal major diameter
  for `F` or claim that a thread lookup derived it.
- If an authorized dataset provides a verified `F` for a designation, the UI
  may offer it as a selectable value and must show the exact source row and
  diameter definition. Thread-size comparisons may use only candidates with
  verified `F` values defined on the same basis as the selected calculation.

The following are release gates: document an authorized data source and reuse
permission; verify how the answer sheet defines `F`; publish the supported
thread-combination list and its exact values; and confirm the physical
fixed/floating feature relationships with the answer-sheet source. Until these
gates are met, keep manual `F` entry available, label thread-derived results
as unavailable, and do not claim engineering equivalence to the standard.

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
| Fastener MMC diameter, `F` | Verified lookup or number input with source | `0.0001 in` through `6.0000 in`, subject to the explicitly documented MMC definition and `F <= H`. |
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

### Position-tolerance budget

Calculate at full precision:

1. Minimum hole limit / hole MMC: `H = basic hole diameter - lower deviation magnitude`.
2. Maximum hole limit: `basic hole diameter + upper deviation magnitude`.
3. Available diametral budget: `A = H - F`.
4. Floating-fastener method: `T1 = 100% × A`; `T2 = 100% × A`.
5. Fixed-fastener method: `T1 = 40% × A`; `T2 = 60% × A`.

Show substitutions using the selected input values. Keep full precision in the
calculation logic; round only for display. Do not treat the unused upper
deviation as if it changes `H` or `A`.

## Thread-size comparison

- Compare only designations in the published supported-combination list with
  verified `F` values using the same diameter definition as the active case.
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
4. Explanation: open detailed equations and assumptions.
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

Use the first fixed-fastener row's dimensions and `F` as an explicit
source-labeled input. Verify `H = 0.118 in`, `A = 0.032 in`, `T1 = 0.032 in`,
and `T2 = 0.032 in`.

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

Before the final presentation, run and record this plan, document failures and
fixes, and include the validation evidence in the project deliverables.

## Out of scope

- Native desktop applications and 3D models.
- Designing parts for construction or treating the calculator as an approved
  engineering analysis tool.
- Claiming to replace an ASME standard, a qualified engineer, formal
  certification training, or official exam questions.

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
