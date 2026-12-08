# GDT Calculator

GDT Calculator is an educational web app for the course's simplified
fixed-fastener and floating-fastener position-tolerance method. It calculates
the hole limits, available diametral clearance, T1, and T2, then explains the
substitutions and compares supported external fastener designations.

The app is an educational aid, not an approved engineering analysis tool, an
ASME standard, or an official certification exam.

## Run locally

Open [index.html](./index.html) directly in a desktop or phone browser. No
build step, package installation, or server is required.

1. Choose Fixed fastener or Floating fastener.
2. Enter the clearance-hole diameter and deviation magnitudes.
3. Select a supported external designation.
4. Select Calculate to view the results, explanation, diagram, comparison, and
   practice mode.

All displayed dimensions use inches. The course slide 5 highlighted nominal
thread-size diameter is used as the course value `F`. The app labels it as a
course value; its equivalence to fastener MMC and permission to redistribute
standard data have not been independently verified. The internal threaded-hole
lookup remains unavailable pending source verification.

## Stage 6 validation

See [validation.md](./validation.md) for the browser, device, inputs, observed
results, pass/fail status, and known release limitations.

Visual evidence: [practice-validation.png](./practice-validation.png).

## Calculation tests

Open [tests/calculator.test.html](./tests/calculator.test.html) in a browser to
run the standalone calculation tests. The app and test page load the pure
calculation function from [calculator.js](./calculator.js); no package
installation or server is required.

## Project files

- [index.html](./index.html): responsive application.
- [calculator.js](./calculator.js): calculation logic shared with the test page.
- [spec.md](./spec.md): canonical requirements and validation plan.
- [validation.md](./validation.md): Stage 6 validation evidence.
- [prompt-logs/](./prompt-logs/): individual contribution logs.

