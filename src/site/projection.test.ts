import { incomeSummary, project, START } from "./projection";

/** Checked against retirehow.com/retirement-projection-tool on 31 December 2026. */
const round = (n: number) => Math.round(n);
test("starting example matches RetireHow", () => {
  const p = project(START);
  expect(p.years.length).toBe(32);
  expect({ runsOut: p.runsOut && +p.runsOut.toFixed(3), left: round(p.left), atStart: round(p.atStart) }).toMatchInlineSnapshot(`
    {
      "atStart": 800177,
      "left": 1480467,
      "runsOut": null,
    }
  `);
  expect(round(incomeSummary(START).full)).toBe(3304);
});
test("a yearly saving never shortens the plan", () => {
  const a = project(START), b = project(START, 6000);
  expect(b.runsOut ?? 999).toBeGreaterThanOrEqual(a.runsOut ?? 999);
});
