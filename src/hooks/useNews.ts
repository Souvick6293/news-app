import { useQuery } from "@tanstack/react-query";
import { fetchNews } from "../api/newsApi";

export const useNews = (category: string) => {
  return useQuery({
    queryKey: ["news", category],
    queryFn: () => fetchNews(category),
  });
};
