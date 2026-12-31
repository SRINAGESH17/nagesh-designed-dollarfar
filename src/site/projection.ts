/**
 * Retirement projection sums, the same as retirehow.com/retirement-projection-tool:
 * same starting values, rates and formulas. This file only does the sums.
 * Government amounts are the July 2026 figures used there. Update them here when they change.
 */
export type Country = "CA" | "US" | "GB";
export type Area = "majorCity" | "smallerCity" | "smallTown";
export type Rise = "full" | "cap25" | "cap5" | "none";
export type Person = {
  /** CPP, Social Security or State Pension each month, at the standard age. */
  benefit: number; benefitAge: number;
  oas: number; oasYears: number; oasAge: number;
  other: number; rise: Rise;
};
export type Entries = {
  country: Country; status: "planning" | "retired"; area: Area; household: "solo" | "couple";
  age: number; retireAge: number; partnerAge: number;
  later: boolean; laterWho: "you" | "partner"; laterAge: number; laterIncome: number; laterAdds: number;
  savings: number; savingsSplit: boolean; registered: number; taxFree: number; otherSavings: number;
  adds: number; addsSplit: boolean; addsRegistered: number; addsTaxFree: number; addsEmployer: number;
  incomeMode: "estimate" | "known"; you: Person; partner: Person;
  knownRising: number; knownLevel: number; knownAge: number;
  growthBefore: number; growthAfter: number; inflation: number; tax: number;
  spendNow: number; keepShare: number; spend: number;
  endingCost: number; endingAge: number;
  homeEquity: boolean; equityAmount: number; equityAge: number;
  partTime: boolean; partTimeIncome: number; partTimeYears: number;
  until: number;
};

type Rules = {
  name: string; sym: string; benefit: string; benefitAt: string; average: number; averageName: string;
  base: number; min: number | null; max: number | null; otherPension: string;
  link: [string, string]; accounts: [string, string, string];
  tax: { couple: number; solo: number }; inflation: number; spend: { couple: number; solo: number }; lifeTo: number;
  away: { couple: number; solo: number; fareCouple: number; fareSolo: number }; topUp: string;
};

export const RULES: Record<Country, Rules> = {
  CA: {
    name: "Canada", sym: "$", benefit: "CPP", benefitAt: "CPP each month at age 65", average: 900, averageName: "Canadian average",
    base: 65, min: 60, max: 70, otherPension: "Employer pension, annuity or other steady income each month",
    link: ["Find your own CPP estimate on Canada.ca", "https://www.canada.ca/en/employment-social-development/services/my-account.html"],
    accounts: ["RRSP", "TFSA", "Non-registered"],
    tax: { couple: 13, solo: 17 }, inflation: 2, spend: { couple: 4600, solo: 3200 }, lifeTo: 86,
    away: { couple: 2333, solo: 1900, fareCouple: 4500, fareSolo: 2250 }, topUp: "GIS",
  },
  US: {
    name: "United States", sym: "$", benefit: "Social Security", benefitAt: "Social Security each month at age 67", average: 2015, averageName: "U.S. average",
    base: 67, min: 62, max: 70, otherPension: "Employer pension, annuity or other steady income each month",
    link: ["Find your own estimate at my Social Security", "https://www.ssa.gov/myaccount/"],
    accounts: ["401(k), Traditional IRA and other tax-deferred", "Roth IRA and Roth 401(k)", "Taxable brokerage"],
    tax: { couple: 10, solo: 13 }, inflation: 2.5, spend: { couple: 4300, solo: 3000 }, lifeTo: 85,
    away: { couple: 1703, solo: 1387, fareCouple: 3285, fareSolo: 1643 }, topUp: "",
  },
  GB: {
    name: "United Kingdom", sym: "£", benefit: "State Pension", benefitAt: "State Pension each month", average: 1046, averageName: "full new State Pension",
    base: 67, min: null, max: null, otherPension: "Defined-benefit pension, annuity or other steady income each month",
    link: ["Check your State Pension forecast on GOV.UK", "https://www.gov.uk/check-state-pension"],
    accounts: ["Workplace pension, personal pension and SIPP", "ISA", "Other savings and investments"],
    tax: { couple: 10, solo: 14 }, inflation: 2, spend: { couple: 2800, solo: 1900 }, lifeTo: 85,
    away: { couple: 1330, solo: 1083, fareCouple: 2565, fareSolo: 1283 }, topUp: "Pension Credit",
  },
};
export const OAS_FULL = 751.97;
const AREA: Record<Area, number> = { majorCity: 1.12, smallerCity: 1, smallTown: 0.9 };
/** Share of home spending that carries on while away. */
export const HOME_SHARE = 0.23;
/** Below this a yearly saving is too small to plan around. */
export const MEANINGFUL = 1000;

const CPP_START: Record<number, number> = { 60: .64, 61: .712, 62: .784, 63: .856, 64: .928, 65: 1, 66: 1.084, 67: 1.168, 68: 1.252, 69: 1.336, 70: 1.42 };
const SS_START: Record<number, number> = { 62: .7, 63: .75, 64: .8, 65: .867, 66: .933, 67: 1, 68: 1.08, 69: 1.16, 70: 1.24 };
const OAS_START: Record<number, number> = { 65: 1, 66: 1.072, 67: 1.144, 68: 1.216, 69: 1.288, 70: 1.36 };
const RISE_CAP: Record<Rise, number | null> = { full: null, cap25: .025, cap5: .05, none: null };
/** GIS maximums and income cut-offs, OAS recovery tax, Pension Credit and U.S. benefit-tax thresholds. */
const GIS = { single: 1123.17, coupleEach: 676.09, cutSingle: 22800, cutCouple: 30096, cutOneOas: 54624 };
const RECOVERY = { from: 95323, rate: .15 };
const CREDIT = { soloWeek: 238, coupleWeek: 363.25, ignore: 10000, per: 500 };
const SS_TAX = { solo: [25000, 34000], couple: [32000, 44000] };

export const startFactor = (c: Country, age: number) => (c === "CA" ? CPP_START[age] : c === "US" ? SS_START[age] : 1) ?? 1;
export const oasFactor = (years: number, age: number) => (years < 10 ? 0 : Math.min(40, years) / 40) * (OAS_START[age] ?? 1);

export const newPerson = (c: Country): Person => ({
  benefit: RULES[c].average, benefitAge: RULES[c].base, oas: c === "CA" ? OAS_FULL : 0, oasYears: 40, oasAge: 65, other: 0, rise: "none",
});

export const START: Entries = {
  country: "CA", status: "planning", area: "smallerCity", household: "couple",
  age: 58, retireAge: 65, partnerAge: 57,
  later: false, laterWho: "partner", laterAge: 67, laterIncome: 3500, laterAdds: 500,
  savings: 480000, savingsSplit: false, registered: 350000, taxFree: 90000, otherSavings: 40000,
  adds: 1000, addsSplit: false, addsRegistered: 500, addsTaxFree: 250, addsEmployer: 250,
  incomeMode: "estimate", you: newPerson("CA"), partner: newPerson("CA"),
  knownRising: 0, knownLevel: 3270, knownAge: 65,
  growthBefore: 5.5, growthAfter: 4.5, inflation: 2, tax: 13,
  spendNow: 0, keepShare: 80, spend: 4600, endingCost: 0, endingAge: 0,
  homeEquity: false, equityAmount: 200000, equityAge: 75,
  partTime: false, partTimeIncome: 1000, partTimeYears: 5, until: 95,
};

/** A starting figure for monthly spending: from what they spend now, or the national middle figure. */
export function suggestedSpend(e: Entries) {
  const amount = e.spendNow > 0 ? (e.spendNow * e.keepShare) / 100 : RULES[e.country].spend[e.household] * AREA[e.area];
  return Math.round(amount / 50) * 50;
}

/** The age the projection starts from: retirement, or today if already retired. */
export const beginAge = (e: Entries) => (e.status === "planning" ? e.retireAge : e.age);

type Income = { owner: 0 | 1; from: number; monthly: number; rises: boolean; cap: number | null; type: "oas" | "benefit" | "other" };

function incomes(e: Entries): Income[] {
  const planning = e.status === "planning";
  if (e.incomeMode === "known") {
    const from = planning ? e.knownAge : e.age;
    return [
      { owner: 0 as const, from, monthly: e.knownRising, rises: true, cap: null, type: "other" as const },
      { owner: 0 as const, from, monthly: e.knownLevel, rises: false, cap: null, type: "other" as const },
    ].filter((i) => i.monthly > 0);
  }
  const { min, base } = RULES[e.country];
  const list: Income[] = [];
  (e.household === "couple" ? [e.you, e.partner] : [e.you]).forEach((p, n) => {
    const owner = n as 0 | 1;
    const now = owner ? e.partnerAge : e.age;
    const claim = min === null ? base : p.benefitAge;
    list.push({ owner, from: planning ? claim : now, monthly: planning ? p.benefit * startFactor(e.country, min === null ? now : claim) : p.benefit, rises: true, cap: null, type: "benefit" });
    if (e.country === "CA") list.push({ owner, from: planning ? p.oasAge : now, monthly: planning ? p.oas * oasFactor(p.oasYears, p.oasAge) : p.oas, rises: true, cap: null, type: "oas" });
    list.push({ owner, from: planning ? now + (e.retireAge - e.age) : now, monthly: p.other, rises: p.rise !== "none", cap: RISE_CAP[p.rise], type: "other" });
  });
  return list.filter((i) => i.monthly > 0);
}

/** Guaranteed income before tax: when retirement begins, and once all of it has started. */
export function incomeSummary(e: Entries) {
  const list = incomes(e);
  const from = beginAge(e);
  const gap = e.household === "couple" ? e.partnerAge - e.age : 0;
  const yourAge = (i: Income) => (i.owner ? i.from - gap : i.from);
  const sum = (l: Income[]) => l.reduce((t, i) => t + i.monthly, 0);
  return { atStart: sum(list.filter((i) => yourAge(i) <= from)), full: sum(list), fullAge: Math.ceil(Math.max(from, ...list.map(yourAge))) };
}

export type Year = {
  age: number; spend: number; gov: number; pension: number; topUp: number; work: number; partTime: number; fromSavings: number;
  recovery: number; surplus: number; shortfall: number; left: number;
  /** After tax, government benefits, pensions and top-up together. */
  guaranteed: number; grossGuaranteed: number; grossWork: number; grossPartTime: number; grossSavings: number; tax: number;
};
export type Projection = { years: Year[]; runsOut: number | null; left: number; atStart: number };

/** `kept` is a yearly saving in today's money, used for the seasonal-living comparison. */
export function project(e: Entries, kept = 0, withHome = e.homeEquity): Projection {
  const planning = e.status === "planning";
  const couple = e.household === "couple";
  const ca = e.country === "CA";
  const begin = beginAge(e);
  const wait = Math.max(0, begin - e.age);
  const gap = couple ? e.partnerAge - e.age : 0;
  const last = e.until + Math.max(0, -gap);
  const infl = e.inflation / 100, tax = e.tax / 100, before = e.growthBefore / 100, growth = e.growthAfter / 100;
  const mid = Math.sqrt(1 + growth);
  const list = incomes(e);

  let [reg, free, non] = e.savingsSplit ? [e.registered, e.taxFree, e.otherSavings] : [e.savings * .7, e.savings * .2, e.savings * .1];
  const addReg = !planning ? 0 : e.addsSplit ? (e.addsRegistered + e.addsEmployer) * 12 : e.adds * 12 * .8;
  const addFree = !planning ? 0 : e.addsSplit ? e.addsTaxFree * 12 : e.adds * 12 * .2;
  for (let y = 0; y < wait; y++) {
    reg = reg * (1 + before) + addReg * (1 + before / 2);
    free = free * (1 + before) + addFree * (1 + before / 2);
    non *= 1 + before;
  }
  const atStart = reg + free + non;
  const years: Year[] = [];
  let runsOut: number | null = null;
  let homeAdded = false;

  for (let y = 0; begin + y <= last; y++) {
    const age = begin + y;
    const t = wait + y;
    const prices = Math.pow(1 + infl, t);
    if (withHome && !homeAdded && age >= e.equityAge) { non += e.equityAmount * prices; homeAdded = true; }

    const working = planning && couple && e.later && (e.laterWho === "you" ? age : age + gap) < e.laterAge;
    const work = working ? e.laterIncome * 12 : 0;
    if (working && e.laterAdds > 0) reg += e.laterAdds * 12 * (1 + growth / 2);
    const partTime = e.partTime && y < e.partTimeYears ? e.partTimeIncome * 12 : 0;
    const earned = work + partTime;
    const ended = e.endingCost > 0 && e.endingAge > 0 && age >= e.endingAge ? e.endingCost * 12 : 0;
    const spend = Math.max(0, e.spend * 12 - ended - kept) * prices;

    // Income that has started, by person
    const got = { benefit: 0, oas: 0, other: 0 };
    const each = [{ oas: 0, total: 0 }, { oas: 0, total: 0 }];
    let known = false;
    for (const i of list) {
      const theirs = age + (i.owner ? gap : 0);
      if (theirs < i.from) continue;
      let amount = i.monthly * 12;
      const rate = i.rises ? (i.cap === null ? infl : Math.min(infl, i.cap)) : 0;
      if (rate > 0) amount *= Math.pow(1 + rate, t);
      if (i.type === "oas" && theirs >= 75) amount *= 1.1;
      got[i.type] += amount;
      if (i.type === "oas") each[i.owner].oas += amount;
      if (i.type === "benefit") known = true;
      each[i.owner].total += amount;
    }
    const all = got.benefit + got.oas + got.other;

    const start = [reg, free, non];
    let recovery = 0, gross = 0, taxable = 0, taxedPension = 0, topUp = 0, net = 0, need = 0, surplus = 0, taken = 0, takenTax = 0, oas = 0;
    // The OAS recovery tax depends on withdrawals, so Canada takes a second pass.
    const passes = ca && got.oas > 0 ? 2 : 1;
    for (let pass = 0; pass < passes; pass++) {
      [reg, free, non] = start;
      oas = Math.max(0, got.oas - recovery);
      gross = got.benefit + oas + got.other;
      if (e.country === "US") {
        const rest = got.other + earned;
        const [a, b] = SS_TAX[e.household];
        const half = .5 * got.benefit;
        const test = half + rest;
        const part = test <= a ? 0 : test <= b ? Math.min(half, .5 * (test - a)) : Math.min(.85 * got.benefit, .85 * (test - b) + Math.min(half, .5 * (b - a)));
        taxable = rest + part;
        taxedPension = got.other + part;
      } else {
        taxable = gross + earned;
        taxedPension = gross;
      }

      // Income top-up: GIS in Canada, Pension Credit in the UK. Only when estimating.
      topUp = 0;
      if (e.incomeMode === "estimate" && ca && got.oas > 0) {
        const both = each.filter((p) => p.oas > 0).length >= 2;
        const most = (couple && both ? GIS.coupleEach * 2 : GIS.single) * 12 * prices;
        const cut = (couple ? (both ? GIS.cutCouple : GIS.cutOneOas) : GIS.cutSingle) * prices;
        topUp = Math.max(0, most - (most / cut) * (got.benefit + got.other + earned));
      } else if (e.incomeMode === "estimate" && e.country === "GB" && known) {
        const floor = (couple ? CREDIT.coupleWeek : CREDIT.soloWeek) * 52 * prices;
        const assumed = Math.floor(Math.max(0, free + non - CREDIT.ignore) / CREDIT.per) * 52;
        topUp = Math.max(0, floor - (all + earned) - assumed);
      }

      net = gross + earned - taxable * tax + topUp;
      const over = spend - net;
      need = over > 1 ? over : 0;
      surplus = over < -1 ? -over : 0;
      taken = 0; takenTax = 0;
      const pot = reg + free + non;
      const share = pot > 0 ? reg / pot : 0;
      if (need > 0 && pot > 0) {
        const wanted = need / (share * (1 - tax) + (1 - share));
        const top = pot * mid;
        if (wanted >= top) {
          taken = top;
          reg = free = non = 0;
        } else {
          taken = wanted;
          const rest = (top - taken) * mid;
          const freeShare = free / pot, nonShare = non / pot;
          reg = rest * share; free = rest * freeShare; non = rest * nonShare;
        }
        takenTax = taken * share * tax;
      } else {
        reg *= 1 + growth; free *= 1 + growth; non *= 1 + growth;
        if (surplus > 0) non += surplus * (1 + growth / 2);
      }
      if (pass === 0 && passes > 1) {
        const limit = RECOVERY.from * Math.pow(1 + infl, t);
        const people = couple ? 2 : 1;
        recovery = each.slice(0, people).reduce((sum, p) => {
          if (p.oas <= 0) return sum;
          const above = p.total + (earned + taken * share) / people - limit;
          return above > 0 ? sum + Math.min(p.oas, above * RECOVERY.rate) : sum;
        }, 0);
      }
    }

    const fromSavings = taken - takenTax;
    let shortfall = spend - (net + fromSavings);
    if (shortfall < 1) shortfall = 0;
    if (shortfall > 0 && runsOut === null) runsOut = age + Math.min(.95, Math.max(.05, Math.max(0, fromSavings) / Math.max(1, need)));
    const afterTax = gross - taxedPension * tax;
    years.push({
      age, spend, topUp, recovery, surplus, shortfall, fromSavings, left: reg + free + non,
      gov: gross > 0 ? afterTax * ((got.benefit + oas) / gross) : 0,
      pension: gross > 0 ? afterTax * (got.other / gross) : 0,
      work: work * (1 - tax), partTime: partTime * (1 - tax),
      guaranteed: afterTax + topUp, grossGuaranteed: gross, grossWork: work, grossPartTime: partTime, grossSavings: taken,
      tax: taxable * tax + takenTax,
    });
  }
  return { years, runsOut, left: reg + free + non, atStart };
}

/** Turns an amount in year `i` of the projection into today's money. */
export const today = (n: number, e: Entries, i: number) => n / Math.pow(1 + e.inflation / 100, Math.max(0, beginAge(e) - e.age) + i);

export type Away = { months: number; living: number; home: number; fare: number };
/** Starting costs for time away. They are Vijayawada, India figures, the same as RetireHow uses. */
export const startAway = (e: Entries): Away => {
  const a = RULES[e.country].away;
  return e.household === "couple"
    ? { months: 3, living: a.couple, home: Math.round(e.spend * HOME_SHARE), fare: a.fareCouple }
    : { months: 3, living: a.solo, home: Math.round(e.spend * HOME_SHARE), fare: a.fareSolo };
};
export const awaySaving = (e: Entries, a: Away) => (e.spend - a.home - a.living) * a.months - a.fare;
