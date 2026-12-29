/**
 * The home page's quick look. It is a simple picture of savings being spent,
 * separate from the retirement simulator, whose formulas are not used here.
 */
export const GROWTH = 0.05;
export const INFLATION = 0.025;
export const LAST_AGE = 100;

export type Point = { age: number; balance: number };

/** Balance at each birthday, and the age at which money runs out (null if it lasts to 100). */
export function quickLook(savings: number, yearly: number, startAge: number) {
  const points: Point[] = [{ age: startAge, balance: savings }];
  let balance = savings;
  let spend = yearly;
  let runsOut: number | null = null;
  for (let age = startAge; age < LAST_AGE; age++) {
    if (balance < spend) {
      // The last amount covers only part of the year.
      runsOut = age;
      points.push({ age: age + (spend ? balance / spend : 0), balance: 0 });
      break;
    }
    balance = (balance - spend) * (1 + GROWTH);
    spend *= 1 + INFLATION;
    points.push({ age: age + 1, balance });
  }
  return { points, runsOut };
}

/** The yearly amount, to the nearest $500, that makes savings last to about the given age. */
export function yearlyToReach(savings: number, startAge: number, target: number, min: number, max: number) {
  let low = min;
  let high = max;
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2;
    const { points, runsOut } = quickLook(savings, middle, startAge);
    const reached = runsOut === null ? LAST_AGE : points[points.length - 1].age;
    if (reached >= target) low = middle;
    else high = middle;
  }
  return Math.min(max, Math.max(min, Math.round(low / 500) * 500));
}
