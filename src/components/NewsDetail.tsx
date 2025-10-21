import { NewsItem } from "models/types";

interface Props {
  news: NewsItem;
}

export default function NewsDetail({ news }: Props) {
  if (!news) return null; // safety check

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">{news.title}</h1>
      {news.publishedAt && (
        <p className="text-gray-500 text-sm mb-4">
          Published: {new Date(news.publishedAt).toLocaleDateString()}
        </p>
      )}
      <div className="text-gray-700 leading-relaxed">{news.content}</div>
    </div>
  );
}
