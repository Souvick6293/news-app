import { useState } from "react";
import { useNews } from "../hooks/useNews";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";

const categories = [
  "general",
  "technology",
  "sports",
  "business",
  "health",
  "science",
];

interface Article {
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
  source: { id: string | null; name: string };
}

export default function NewsPages() {
  const [category, setCategory] = useState("general");
  const { data: news, isLoading, isError } = useNews(category);

  
  if (isLoading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, idx) => (
            <div
              key={idx}
              className="border rounded-xl bg-[#d3daf7] overflow-hidden shadow-sm p-0"
            >
              <Skeleton className="w-full h-48" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError)
    return <p className="text-center mt-10">Error fetching news.</p>;

  return (
    <section>
      <div className="p-6 max-w-6xl mx-auto">
       
        <div className="flex gap-2 flex-wrap mb-6 justify-center">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={cat === category ? "default" : "outline"}
              onClick={() => setCategory(cat)}
            >
              {cat.toUpperCase()}
            </Button>
          ))}
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news?.map((article: Article, idx: number) => (
            <Card
              key={idx}
              className="hover:shadow-lg transition pt-0 bg-[#d3daf7]"
            >
              {article.urlToImage && (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
              )}
              <CardContent className="p-4 space-y-2">
                <h2 className="font-semibold text-lg">{article.title}</h2>

                {article.author && (
                  <p className="text-xs text-gray-700">
                    By <span className="font-medium">{article.author}</span> •{" "}
                    {new Date(article.publishedAt).toLocaleDateString()}
                  </p>
                )}

                <p className="text-sm text-gray-600">
                  {article.description || "No description available."}
                </p>

                <p className="text-xs text-gray-500 italic">
                  Source: {article.source.name}
                </p>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-2 text-blue-500 bg-hover:underline"
                >
                  Read Full Article →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
