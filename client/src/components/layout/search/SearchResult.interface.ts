export interface SearchResult {
  id: string;
  title: string;
  description: string;
  link: string;
  type: "employee" | "order" | "reservation" | "table" | "dish" | "category";
}

export interface SearchResultsProps {
  results: SearchResult[];
  onSelect: (result: SearchResult) => void;
}
