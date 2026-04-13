"use client";
import { getLaunches } from "@/apicalls/lunches";
import EmptyList from "@/components/UI/emptylist";
import ErrorMessage from "@/components/UI/errorMessage";
import SectionTitle from "@/components/UI/sectionTitle";
import SkeletonCard from "@/components/UI/SkeletonCard";
import { useFetch } from "@/hooks/useFetch";
import { useMissionStore } from "@/store/useMissionStore";
import { Launch } from "@/types";
import { useEffect, useMemo, useRef, useState } from "react";
import FilterComponent from "../filterCompoent";
import SearchComponent from "../searchComponent";
import MissionCard from "../singleMissionCard";

const LIMIT = 20;

const MissionCards = () => {
  const { data, isLoading, error } = useFetch({
    queryKey: ["launches"],
    fetchFn: getLaunches,
  });

  const { filter, search } = useMissionStore();

  const [visibleCount, setVisibleCount] = useState<number>(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  setVisibleCount(LIMIT);
}, [filter, search]);

  const filteredData = useMemo(() => {
    if (!data) return [];

    return data
      .filter((launch: Launch) => {
        switch (filter) {
          case "upcoming":
            return launch.upcoming;
          case "past":
            return !launch.upcoming;
          case "success":
            return launch.success;
          default:
            return true;
        }
      })
      .filter((launch: Launch) =>
        launch.name.toLowerCase().includes(search.toLowerCase()),
      );
  }, [data, filter, search]);
  console.log("filteredData", filteredData);


  const visibleData = useMemo(() => {
    return filteredData.slice(0, visibleCount);
  }, [filteredData, visibleCount]);
  const hasMore = visibleData.length < filteredData.length;
 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsLoadingMore(true);

          setTimeout(() => {
            setVisibleCount((prev) => prev + LIMIT);
            setIsLoadingMore(false);
          }, 300);
        }
      },
      { threshold: 1 },
    );

    const el = loaderRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore]);

 
 
  return (
    <section>
      <SectionTitle text="Aerospace Mission " />
      <div className="flex justify-between align-center flex-wrap">
        <SearchComponent />
        <FilterComponent />
      </div>

      {isLoading  ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage error={error} />
      ) : filteredData.length === 0 ? (
        <EmptyList />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visibleData?.map((launch: Launch) => (
            <MissionCard key={launch.id} launch={launch} />
          ))}
        </div>
      )}
      {hasMore && (
        <div ref={loaderRef} className="h-16 flex justify-center items-center">
          {isLoadingMore && (
            <>
              <div className="w-6 h-6 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
              <span className="text-gray-400 text-sm">Loading more...</span>
            </>
          )}
        </div>
      )}

      {!hasMore && filteredData.length > 0 && (
        <p className="text-center text-gray-400 text-sm py-4">
          No more missions
        </p>
      )}
    </section>
  );
};

export default MissionCards;
