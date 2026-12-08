(function () {
  "use strict";

  const results = document.querySelector("#test-results");
  const summary = document.querySelector("#test-summary");
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (!condition) throw new Error(message);
  }

  function close(actual, expected) {
    return Math.abs(actual - expected) < 1e-8;
  }

  function test(name, callback) {
    const item = document.createElement("li");
    try {
      callback();
      passed++;
      item.textContent = `PASS — ${name}`;
    } catch (error) {
      failed++;
      item.textContent = `FAIL — ${name}: ${error.message}`;
    }
    results.append(item);
  }

  const cases = [
    { basic: 1200, fastener: 860, hole: 1180, available: 320, t1: 128, t2: 192 },
    { basic: 1400, fastener: 1120, hole: 1380, available: 260, t1: 104, t2: 156 },
    { basic: 1610, fastener: 1380, hole: 1590, available: 210, t1: 84, t2: 126 },
    { basic: 2030, fastener: 1640, hole: 2010, available: 370, t1: 148, t2: 222 }
  ];

  test("fixed-fastener reference cases", () => {
    for (const fixture of cases) {
      const result = GdtCalculator.calculateTolerance({
        ...fixture,
        upper: 30,
        lower: 20,
        method: "fixed"
      });
      assert(result.hole === fixture.hole, "minimum hole did not match");
      assert(result.maximum === fixture.basic + 30, "maximum hole did not match");
      assert(result.available === fixture.available, "available budget did not match");
      assert(close(result.t1, fixture.t1), "T1 did not match");
      assert(close(result.t2, fixture.t2), "T2 did not match");
    }
  });

  test("floating-fastener reference case", () => {
    const result = GdtCalculator.calculateTolerance({
      basic: 1200,
      upper: 30,
      lower: 20,
      fastener: 860,
      method: "floating"
    });
    assert(result.hole === 1180 && result.available === 320, "hole or budget did not match");
    assert(result.t1 === 320 && result.t2 === 320, "both tolerances must use the full budget");
  });

  test("zero and negative clearance budgets", () => {
    const zero = GdtCalculator.calculateTolerance({
      basic: 1180, upper: 30, lower: 320, fastener: 860, method: "fixed"
    });
    const negative = GdtCalculator.calculateTolerance({
      basic: 879, upper: 30, lower: 20, fastener: 860, method: "fixed"
    });
    assert(zero.available === 0 && zero.t1 === 0 && zero.t2 === 0, "zero budget was not preserved");
    assert(negative.available === -1, "negative budget was not preserved for UI rejection");
  });

  test("upper and lower deviations affect their specified limits", () => {
    const upperChanged = GdtCalculator.calculateTolerance({
      basic: 1200, upper: 50, lower: 20, fastener: 860, method: "fixed"
    });
    const lowerChanged = GdtCalculator.calculateTolerance({
      basic: 1200, upper: 30, lower: 30, fastener: 860, method: "fixed"
    });
    assert(upperChanged.maximum === 1250 && upperChanged.hole === 1180, "upper deviation changed the wrong limit");
    assert(lowerChanged.hole === 1170 && lowerChanged.available === 310, "lower deviation did not update H and budget");
  });

  test("invalid dimensions and methods are rejected", () => {
    const invalid = [
      { basic: 0, upper: 0, lower: 0, fastener: 1, method: "fixed" },
      { basic: 1200, upper: -1, lower: 0, fastener: 1, method: "fixed" },
      { basic: 1200, upper: 0, lower: 1200, fastener: 1, method: "fixed" },
      { basic: 1200, upper: 0, lower: 0, fastener: 1, method: "unknown" },
      { basic: Infinity, upper: 0, lower: 0, fastener: 1, method: "fixed" }
    ];
    for (const input of invalid) {
      let threw = false;
      try {
        GdtCalculator.calculateTolerance(input);
      } catch {
        threw = true;
      }
      assert(threw, "invalid input did not throw");
    }
  });

  summary.textContent = `${passed} passed; ${failed} failed.`;
  document.documentElement.dataset.testStatus = failed === 0 ? "passed" : "failed";
})();
