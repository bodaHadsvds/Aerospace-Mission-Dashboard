import { useQuery } from "@tanstack/react-query";

type FetchOptions<T> = {
  fetchFn: () => Promise<T>;
  queryKey: string[];
};

export const useFetch = <T,>({
  fetchFn,
  queryKey,
}:  FetchOptions<T>) => {
  return useQuery<T>({
    queryKey,
    queryFn: ()=>fetchFn()
  });
};