import Link from "next/link";
import { getNews } from "services/news.service";
import { NewsItem } from "models/types";

// Listing page
export default async function NewsListingPage() {
  const { items: newsItems } = await getNews();

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Latest News</h1>

      {newsItems.length === 0 ? (
        <p className="text-gray-500">No news available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((news: NewsItem) => (
            <Link
              key={news.slug}
              href={`/news/${news.slug}`}
              className="block p-4 bg-gray-50 rounded shadow hover:shadow-md transition"
            >
              {news.image && (
                <div className="relative w-full h-40 mb-4">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              )}
              <h2 className="text-xl font-semibold mb-2">{news.title}</h2>
              {news.publishedAt && (
                <p className="text-gray-500 text-sm">
                  {new Date(news.publishedAt).toLocaleDateString()}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
