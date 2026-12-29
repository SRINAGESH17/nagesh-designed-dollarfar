export interface ComparisonItem {
  name: string;
  a: number;
  b: number;
  diff: number;
  isRate?: boolean;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  retiree: boolean;
  items: ComparisonItem[];
}

export interface IndexMetric {
  label: string;
  cityBdiff: number;
}

export interface ComparisonData {
  cityA: string;
  cityB: string;
  lastUpdateA: string;
  lastUpdateB: string;
  contributorsA: number;
  contributorsB: number;
  indices: IndexMetric[];
  categories: Category[];
}