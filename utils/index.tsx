import { Launch } from "@/types";

export function getLaunchesPerYear(data: Launch[]) {
  const map: Record<string, number> = {};

  data.forEach((launch :Launch) => {
    const year = new Date(launch.date_utc).getFullYear();
    map[year] = (map[year] || 0) + 1;
  });

  return Object.entries(map)
    .map(([year, count]) => ({
      year,
      count,
    }))
    .sort((a, b) => Number(a.year) - Number(b.year));
}