export type DateFilterState = {
  fromDate: string;
  toDate: string;
};

export interface KpiItem {
  label: string;
  value: string | number;
}
