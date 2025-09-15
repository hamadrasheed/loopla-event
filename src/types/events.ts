export interface EventItemI {
  id: string;
  title: string;
  description: string;
  date: string;      // ISO 8601 preferred
  location: string;  // stored UPPERCASE
}

export type SortBy = "date" | "title";
