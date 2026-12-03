# Your App's Name

**Purpose:**

Create a web/desktop app that calculates simple Geometric Dimension & Tolerance (GD&T) problems using governing equations. Teach users how to solve fixed- and floating-fastener problems, show the steps and a section view, and support ASME exam practice.

## Inputs

Use inches throughout. The user selects or enters:

| Input | Requirement |
| --- | --- |
| Calculation condition | Required: floating fastener or fixed fastener. |
| Thread role | Required: external fastener or internal threaded hole. Use it to choose the correct thread table. |
| Thread designation | Select a supported size, threads per inch (TPI), series, and class from the ASME B1.1-2003 data. The size/TPI/series combination must exist; TPI must be a positive whole number. Use class A for external threads and B for internal threads. |
| Drawing nominal major diameter | Use the selected designation's nominal major diameter or allow entry in inches. Keep it distinct from pitch diameter; for example, size #2 has a nominal major diameter of 0.086 in. |
| Clearance-hole basic diameter | Enter a positive diameter in inches, such as 0.120 in. |
| Clearance-hole deviations | Enter the upper and lower deviation magnitudes separately. Both must be nonnegative, and the resulting hole limits must be positive. Example: +0.003 in and -0.002 in. |
| Fastener MMC, F | Use the entered or selected fastener's MMC diameter in inches. Identify its source. The answer-sheet examples use 0.086 in, 0.112 in, 0.138 in, and 0.164 in. |
| Fixed-fastener split | Use 40% for the clearance hole (T1) and 60% for the threaded hole (T2). If editable, require percentages totaling 100% and keep each part association visible. |

## Calculations

### Thread lookup

Use the selected external or internal row in the supported ASME B1.1-2003 data. Show its designation and the available major-diameter limits, pitch-diameter limits, minor-diameter value or range, tensile-stress area (when supplied), and standard name and edition. Label major and pitch diameters separately. Explain that drawing callouts use major diameter while the thread tolerance reference applies to pitch diameter.

### Position tolerance

Calculate at full precision:

1. Hole MMC: `H = clearance-hole basic diameter - lower deviation magnitude`.
2. Total available tolerance: `A = H - F`.
3. Floating fastener: `T1 = A` and `T2 = A`; each part receives the full allowed tolerance.
4. Fixed fastener: `T1 = 0.40 × A` for the clearance hole and `T2 = 0.60 × A` for the threaded hole. Their sum equals `A`.

Reject inputs that produce a nonpositive hole limit or a negative available tolerance.

## Outputs

Show the selected thread designation and lookup values, then show `H`, `F`, `A`, `T1`, and `T2` with inch units. Include the calculation steps and a plain-language statement identifying the part assigned each tolerance. For floating fasteners, state that each part gets the full available tolerance. For fixed fasteners, state that the clearance hole gets 40% and the threaded hole gets 60% of the available tolerance.

Keep full precision for calculations and round only for display. Show enough decimal places to reproduce the validation values below, including at least four decimal places when needed.

## Look and feel

How the app looks and is laid out, what it shows when it first opens,
and how it works on a phone.

## Validation

For each case, use a fixed fastener, a +0.003 in upper hole deviation, a -0.002 in lower hole deviation, and a 40%/60% split. The displayed intermediate values and outputs must match:

| Basic hole diameter (in) | F (in) | H (in) | A = H - F (in) | T1, clearance hole (in) | T2, threaded hole (in) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0.120 | 0.086 | 0.118 | 0.032 | 0.0128 | 0.0192 |
| 0.140 | 0.112 | 0.138 | 0.026 | 0.0104 | 0.0156 |
| 0.161 | 0.138 | 0.159 | 0.021 | 0.0084 | 0.0126 |
| 0.203 | 0.164 | 0.201 | 0.037 | 0.0148 | 0.0222 |

All values in this table are inches. These cases reproduce the PowerPoint answer sheet. Also verify a floating-fastener case produces `T1 = T2 = H - F`.

## Out of scope

Things the app will NOT do, so the agent doesn't add them.
