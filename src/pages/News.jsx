import React, { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";

const GNEWS_KEY = import.meta.env.VITE_GNEWS_API_KEY;

export default function News() {
  const [topic, setTopic] = useState("technology");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1); // for load more

  const fetchNews = async (reset = false) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://gnews.io/api/v4/top-headlines?topic=${topic}&lang=en&max=10&page=${reset ? 1 : page}&token=${GNEWS_KEY}`
      );
      if (!res.ok) throw new Error(`Failed: ${res.statusText}`);
      const data = await res.json();

      setArticles((prev) =>
        reset ? data.articles || [] : [...prev, ...(data.articles || [])]
      );
      if (reset) setPage(2);
      else setPage((prev) => prev + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-8">
      {/* Header & Topic Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-semibold text-blue-700">Latest News</h2>
        <div className="flex flex-wrap gap-2 items-center">
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            {[
              "technology",
              "business",
              "sports",
              "world",
              "science",
              "health",
              "entertainment",
            ].map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
          <button
            onClick={() => fetchNews(true)}
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Loading & Error */}
      {loading && <Loader message="Fetching latest articles..." />}
      {error && (
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-2 rounded">
          Error: {error}
        </div>
      )}

      {/* Articles Grid */}
      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <NewsCard key={article.url || index} article={article} />
            ))}
          </div>

          {/* Load More Button */}
          {articles.length > 0 && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => fetchNews()}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
