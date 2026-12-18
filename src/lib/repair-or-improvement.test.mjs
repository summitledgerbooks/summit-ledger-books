import assert from "node:assert/strict";
import { test } from "node:test";
import { assess, harborLines, smallTaxpayerLimit, smallTaxpayerLine } from "./repair-or-improvement.mjs";

const base = { status: "rental", cost: 800, betterment: "no", restoration: "no", adaptation: "no", recurring: "no" };

test("verdict follows the three tests", () => {
  assert.equal(assess(base).verdict, "repair");
  assert.equal(assess(base).safeHarbors, null);
  assert.equal(assess({ ...base, restoration: "yes" }).verdict, "improvement");
  assert.equal(assess({ ...base, adaptation: "unsure" }).verdict, "unsure");
  assert.equal(assess({ ...base, betterment: "unsure", restoration: "yes" }).verdict, "improvement");
});

test("flips and rentals not yet in service skip the tests and the safe harbors", () => {
  assert.deepEqual(assess({ ...base, status: "flip", restoration: "yes" }), { verdict: "flip", cost: 800, safeHarbors: null });
  assert.equal(assess({ ...base, status: "preservice" }).verdict, "preservice");
  assert.equal(assess({ status: "flip", cost: 800 }).verdict, "flip");
});

test("harbor lines cover all three safe harbors", () => {
  assert.deepEqual(harborLines(null), []);
  const lines = harborLines(assess({ ...base, restoration: "yes", recurring: "yes" }).safeHarbors);
  assert.equal(lines.length, 3);
  assert.match(lines[0], /^De minimis safe harbor: may apply/);
  assert.match(lines[1], /^Routine maintenance safe harbor: may apply/);
  assert.match(lines[2], /^Enter the building's basis/);
});

test("missing answers or cost return null", () => {
  assert.equal(assess({ ...base, cost: "" }), null);
  assert.equal(assess({ ...base, cost: -5 }), null);
  assert.equal(assess({ ...base, betterment: undefined }), null);
  assert.equal(assess(null), null);
});

test("de minimis is $2,500 or less per invoice", () => {
  const at = assess({ ...base, restoration: "yes", cost: "$2,500" });
  assert.equal(at.cost, 2500);
  assert.equal(at.safeHarbors.deMinimis, true);
  assert.equal(assess({ ...base, restoration: "yes", cost: 2500.01 }).safeHarbors.deMinimis, false);
});

test("routine maintenance needs recurring work and no betterment or adaptation", () => {
  assert.equal(assess({ ...base, restoration: "yes", recurring: "yes" }).safeHarbors.routine, true);
  assert.equal(assess({ ...base, restoration: "yes", recurring: "no" }).safeHarbors.routine, false);
  assert.equal(assess({ ...base, betterment: "yes", recurring: "yes" }).safeHarbors.routine, false);
  assert.equal(assess({ ...base, adaptation: "yes", recurring: "yes" }).safeHarbors.routine, false);
});

test("small taxpayer limit is the lesser of $10,000 or 2% of basis", () => {
  assert.equal(smallTaxpayerLimit(300000), 6000);
  assert.equal(smallTaxpayerLimit(800000), 10000);
  const job = { ...base, restoration: "yes", basis: "300,000" };
  assert.equal(assess(job).safeHarbors.smallTaxpayer, null);
  assert.deepEqual(assess({ ...job, yearTotal: 6000 }).safeHarbors.smallTaxpayer, { limit: 6000, basisOk: true, within: true });
  assert.equal(assess({ ...job, yearTotal: 6001 }).safeHarbors.smallTaxpayer.within, false);
  const big = assess({ ...job, basis: 1000001, yearTotal: 100 }).safeHarbors.smallTaxpayer;
  assert.equal(big.basisOk, false);
  assert.equal(big.within, false);
  assert.match(smallTaxpayerLine(big), /over \$1 million/);
  assert.match(smallTaxpayerLine({ limit: 6000, basisOk: true, within: true }), /\$6,000/);
});
