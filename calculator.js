(function (root) {
  "use strict";

  function calculateTolerance({ basic, upper, lower, fastener, method }) {
    for (const [name, value] of Object.entries({ basic, upper, lower, fastener })) {
      if (!Number.isSafeInteger(value)) {
        throw new TypeError(`${name} must be an integer number of 0.0001 in units.`);
      }
    }

    if (basic < 1 || basic > 60000) {
      throw new RangeError("basic must be between 0.0001 in and 6.0000 in.");
    }
    if (upper < 0 || upper > 60000 - basic) {
      throw new RangeError("upper must keep the maximum hole diameter at or below 6.0000 in.");
    }
    if (lower < 0 || lower > basic - 1) {
      throw new RangeError("lower must keep the minimum hole diameter at or above 0.0001 in.");
    }
    if (fastener < 1 || fastener > 60000) {
      throw new RangeError("fastener must be between 0.0001 in and 6.0000 in.");
    }
    if (method !== "fixed" && method !== "floating") {
      throw new RangeError("method must be fixed or floating.");
    }

    const hole = basic - lower;
    const available = hole - fastener;
    const fixed = method === "fixed";
    const t1Percent = fixed ? 40 : 100;
    const t2Percent = fixed ? 60 : 100;

    return {
      hole,
      maximum: basic + upper,
      available,
      t1Percent,
      t2Percent,
      t1: available * t1Percent / 100,
      t2: available * t2Percent / 100
    };
  }

  root.GdtCalculator = Object.freeze({ calculateTolerance });
})(globalThis);
