

import { useMissionStore } from "@/store/useMissionStore";
import { MissionFilter } from "@/types";



const FilterComponent = () => {
  const { filter,  setFilter } = useMissionStore();
const filters :MissionFilter[] =["all", "upcoming", "past", "success"]
  return (
      <div className="flex gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
           className={`px-4 py-2 rounded  transition ${
            filter === f
              ? "bg-gray-700 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
          >
            {f}
          </button>
        ))}
      </div>
  );
};

export default FilterComponent;