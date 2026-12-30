/**
 * Cost Escape™ portfolio calculation, the same as retirehow.com/cost-escape-portfolio:
 * same countries, ranges, starting values and formulas. This file only does the sums.
 */
type Range = { min: number; max: number; step: number; val: number };
type Set = Record<"monthly" | "port" | "living" | "travel" | "pension" | "homecost", Range>;
export type Country = "CA" | "US" | "GB";
export type Party = "couple" | "solo";
const r = (min: number, max: number, step: number, val: number): Range => ({ min, max, step, val });

export const COUNTRIES: Record<Country, { name: string; sym: string; pension: string; help: string; couple: Set; solo: Set }> = {
  CA: {
    name: "Canada", sym: "$", pension: "Monthly pension and other steady income",
    help: "Add up CPP, OAS, employer pensions, annuities and any other income you can count on, for everyone in your household.",
    couple: { monthly: r(7500, 15000, 100, 7500), port: r(400000, 3000000, 50000, 1300000), living: r(1000, 8000, 100, 4200), travel: r(1000, 5000, 100, 4000), pension: r(0, 8000, 100, 2500), homecost: r(0, 2000, 50, 800) },
    solo: { monthly: r(4500, 9000, 100, 4500), port: r(200000, 2000000, 50000, 900000), living: r(500, 5000, 100, 2500), travel: r(500, 2500, 100, 2000), pension: r(0, 5000, 100, 1500), homecost: r(0, 2000, 50, 700) },
  },
  US: {
    name: "United States", sym: "US$", pension: "Social Security and employer pension each month",
    help: "Add up Social Security, employer pensions, annuities and any other income you can count on, for everyone in your household.",
    couple: { monthly: r(6500, 12000, 100, 6500), port: r(300000, 2500000, 50000, 1115000), living: r(800, 6500, 100, 3150), travel: r(800, 4100, 100, 3000), pension: r(0, 7000, 100, 2200), homecost: r(0, 1800, 50, 650) },
    solo: { monthly: r(3500, 7000, 100, 3500), port: r(150000, 1800000, 50000, 750000), living: r(400, 4000, 100, 1900), travel: r(400, 2000, 100, 1600), pension: r(0, 4000, 100, 1400), homecost: r(0, 1800, 50, 550) },
  },
  GB: {
    name: "United Kingdom", sym: "£", pension: "State Pension and employer pension each month",
    help: "Add up the State Pension, employer pensions, annuities and any other income you can count on, for everyone in your household.",
    couple: { monthly: r(4500, 9000, 100, 4500), port: r(200000, 2000000, 50000, 760000), living: r(500, 5000, 100, 2550), travel: r(500, 3100, 100, 2500), pension: r(0, 5000, 50, 1920), homecost: r(0, 1200, 25, 280) },
    solo: { monthly: r(2500, 5000, 100, 2500), port: r(100000, 1200000, 50000, 500000), living: r(300, 3000, 100, 1500), travel: r(300, 1600, 100, 1400), pension: r(0, 3000, 50, 960), homecost: r(0, 1200, 25, 230) },
  },
};

export type Inputs = { monthly: number; port: number; age: number; until: number; rate: number; pension: number; months: number; living: number; travel: number; homecost: number };

export const startWith = (c: Country, p: Party): Inputs => {
  const s = COUNTRIES[c][p];
  return { monthly: s.monthly.val, port: s.port.val, age: 65, until: 95, rate: 5, pension: s.pension.val, months: 3, living: s.living.val, travel: s.travel.val, homecost: s.homecost.val };
};

/** Below this the saving is too small to plan around. */
export const MEANINGFUL = 1000;

export function costEscape(i: Inputs) {
  const home = i.monthly * 12;
  const away = i.living * i.months + i.travel;
  const split = i.monthly * (12 - i.months) + away + i.homecost * i.months;
  const saving = home - split;
  const years = i.until - i.age;
  const path = (spending: number) => {
    const draw = Math.max(0, spending - i.pension * 12);
    const grow = i.rate / 100;
    const points: number[] = [];
    let end = i.port; // for the balance: money comes out at the end of each year
    let line = i.port; // for the chart and the age it runs out: money comes out during the year
    let runsOut: number | null = null;
    for (let y = 0; y <= years; y++) {
      points.push(Math.max(0, line));
      const next = line * (1 + grow) - draw * (1 + grow / 2);
      if (line > 0 && next <= 0 && runsOut === null) runsOut = Math.min(i.age + y + 1, i.until);
      line = next;
      end = end * (1 + grow) - draw;
    }
    if (end <= 0 && runsOut === null) runsOut = i.until;
    // If the chart reaches zero, never show money left over.
    return { points, runsOut, end: runsOut === null ? end : 0 };
  };
  return { home, away, split, saving, years, equals: saving / 0.045, atHome: path(home), escape: path(split) };
}
