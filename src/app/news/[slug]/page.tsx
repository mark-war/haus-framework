import { getNewsBySlug } from "services/news.service";
import NewsDetail from "components/NewsDetail";

interface Props {
  params: { slug: string };
}

export default async function NewsPage({ params }: Props) {
  const newsItem = await getNewsBySlug(params.slug);

  if (!newsItem) return <p className="p-8 text-center">News not found.</p>;

  return <NewsDetail news={newsItem} />;
}
