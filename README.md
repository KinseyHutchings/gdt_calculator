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

All displayed dimensions use inches. The supported fastener lookup is the
course slide 5 highlighted nominal thread-size diameter, cited in the app as
ASME B1.1-2003. The current release visibly marks the internal threaded-hole
lookup as unavailable pending source verification.

## Stage 6 validation

See [validation.md](./validation.md) for the browser, device, inputs, observed
results, pass/fail status, and known release limitations.

Visual evidence: [practice-validation.png](./practice-validation.png).

## Project files

- [index.html](./index.html): responsive application and calculation logic.
- [spec.md](./spec.md): canonical requirements and validation plan.
- [validation.md](./validation.md): Stage 6 validation evidence.
- [prompt-logs/](./prompt-logs/): individual contribution logs.

