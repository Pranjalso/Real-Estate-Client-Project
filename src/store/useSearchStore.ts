import { create } from "zustand";

export type SortOption =
  | "recommended"
  | "recent"
  | "price-asc"
  | "price-desc"
  | "area-asc"
  | "area-desc";

interface SearchState {
  purpose: string;
  propertyType: string;
  location: string;
  minArea: string;
  maxArea: string;
  bhk: string;
  constructionStatus: string;
  postedBy: string;
  budget: string;
  sortBy: SortOption;
  setFilter: <K extends keyof SearchState>(key: K, value: SearchState[K]) => void;
  resetFilters: () => void;
}

const initialState = {
  purpose: "",
  propertyType: "",
  location: "",
  minArea: "",
  maxArea: "",
  bhk: "",
  constructionStatus: "",
  postedBy: "",
  budget: "",
  sortBy: "recommended" as SortOption,
};

export const useSearchStore = create<SearchState>((set) => ({
  ...initialState,
  setFilter: (key, value) => set((state) => ({ ...state, [key]: value })),
  resetFilters: () => set(initialState),
}));
