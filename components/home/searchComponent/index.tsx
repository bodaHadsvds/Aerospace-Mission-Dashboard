"use client";

import { useDebounce } from "@/hooks/useDebounce";
import { useMissionStore } from "@/store/useMissionStore";
import { useEffect, useState } from "react";

const SearchComponent = () => {
  const { setSearch } = useMissionStore();
   const [value, setValue] = useState("");

  const debouncedValue = useDebounce(value, 300);

  useEffect(() => {
    setSearch(debouncedValue);
  }, [debouncedValue]);


  return (
    <input
      type="text"
      placeholder="Search mission..."
      className="border-2 border-gray-200 bg-gray-100 focus:outline-none p-2 mb-4 w-100 rounded"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

export default SearchComponent;