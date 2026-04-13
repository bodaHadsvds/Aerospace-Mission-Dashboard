import { create } from "zustand";

type FilterType = "all" | "upcoming" | "past" | "success";

type MissionState = {
  filter: FilterType;
  search: string;

  setFilter: (filter: FilterType) => void;
  setSearch: (search: string) => void;
  reset: () => void;
};

export const useMissionStore = create<MissionState>((set) => ({
  filter: "all",
  search: "",

  setFilter: (filter) => set({ filter }),
  setSearch: (search) => set({ search }),

  reset: () => set({ filter: "all", search: "" }),
}));