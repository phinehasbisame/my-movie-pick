import { useQuery } from "@tanstack/react-query";

function useFetch<T>(queryKey: string, queryFn: () => Promise<T | null>) {
  const { data, isPending, error } = useQuery({
    queryKey: [queryKey],
    queryFn: () => queryFn(),
  });
  return { data, isPending, error };
}

export default useFetch;
