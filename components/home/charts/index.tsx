"use client";

import { getLaunches } from "@/apicalls/lunches";
import ErrorMessage from "@/components/UI/errorMessage";
import { useFetch } from "@/hooks/useFetch";
import { getLaunchesPerYear } from "@/utils";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Props = {
  data: { year: string; count: number }[];
};

export default function LaunchesChart() {
  const { data, isLoading, error } = useFetch({
    queryKey: ["launches"],
    fetchFn: getLaunches,
  });

  const chartData =getLaunchesPerYear(data ?? [])

  return (
    <div className="w-full h-72 bg-white rounded-xl p-4 shadow mb-6">
      <h2 className="text-lg font-semibold mb-1">
       Analytics overview
      </h2>
      <p className="text-gray-300  text-xs mb-1 ">Number of lunches per years</p>

      {isLoading ? (
  <div className="h-full flex border-gray-800 items-center justify-center">
    <div className="h-6 w-6 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
  </div>
) :error? <ErrorMessage error={error}/> : (
  <ResponsiveContainer width="100%" height="90%">
    <BarChart data={chartData}>
      <XAxis dataKey="year" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="count" fill="#3b82f6" />
    </BarChart>
  </ResponsiveContainer>
)}  
    </div>
  );
}