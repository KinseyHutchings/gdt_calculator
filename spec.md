# Your App's Name

# GDT Calculator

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
The app will accept the dimensions and fastener information needed by each
supported GDT problem. Every numeric value will use US customary units and
will be labeled with its unit. The final specification must list each input's
reasonable range and control type (number box, slider, dropdown, or button).
Invalid, missing, or out-of-range inputs must produce a clear explanation of
how to correct them.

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
The app will show calculated tolerance values with units, the selected thread
size options for fixed and floating fasteners, and a table comparing the
available options. It will also show the governing equations, substituted
values, and a step-by-step explanation of the calculation. A section view will
illustrate the relevant fit or clearance. Every displayed number must include
its unit; diagrams must include labels and a legend when needed.

## Look and feel
The first screen will present choices for the type of calculation the user
wants to perform. After a choice, the app will collect the more specific
problem inputs, calculate the result, and offer a detailed step-by-step view.
The layout will be readable on a phone and desktop, with a calculation table
available in the web app. Controls, errors, results, and diagrams will have
clear labels and accessible contrast.

## Users
The target users are engineering students and professional engineers who want
to learn more about GDT certification, share ideas for problems encountered in
industry or on the ASME exam, and prepare for the GDT certification exam.

## Screens and workflow
1. Home screen: choose a supported GDT calculation.
2. Problem setup: enter dimensions, select the fastener/problem options, and
   review units and valid ranges.
3. Results: view the calculated tolerance, thread-size options, and comparison
   table.
4. Explanation: optionally open the equations and step-by-step work in more
   detail, including the section view.
5. Practice mode: generate or select a practice problem when the calculation
   type supports it, then show the solution after the user submits an answer.

## Platforms and structure
The deliverable will be a web app containing the calculation table and the
workflow above. The calculation logic should be separated from the interface
so that the same governing equations can be tested independently.

## Validation
The team will maintain at least one exact, hand-worked test case for every
implemented calculation type. Each case will record the US customary inputs,
the equation and substitutions, and the expected output with units. Automated
or repeatable checks will compare the app's results to those hand-worked
values, including invalid-input behavior and the fixed-versus-floating
fastener options. Before the final presentation, the team will run the plan,
record failures in the prompt logs, and document the fixes.

## Out of scope
The app will not generate 3D models of the calculation. It will not design
parts that could be used in the construction of a structure. It will not claim
to replace the ASME standard, a qualified engineer, or formal certification
training.

## Rubric-aligned project deliverables
The final project must include evidence for the following:

- A working app that performs the supported calculations as described here
  without known bugs, with useful engineering substance beyond a mockup.
- This final specification, including the validation plan and exact
  hand-worked cases.
- Validation evidence showing that the team ran the plan, investigated failed
  cases, and fixed what failed.
- A README with the project description, usage instructions, screenshots, and
  run instructions.
- One complete prompt log in `prompt-logs/` for each team member, using the
  required date/time, verbatim prompt, response summary, and files-changed
  format.
- Commit history and prompt logs showing contributions throughout the project,
  plus a report describing each team member's contribution.
- A presentation and demonstration of the working app, including the
  validation results and a clear explanation of the engineering calculations.
- At least one thoughtful quality improvement beyond the minimum workflow,
  such as an especially clear visualization, practice mode, accessibility
  improvement, or robust error guidance.
