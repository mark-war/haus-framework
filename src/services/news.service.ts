import { NewsItem } from "models/types";

const mockNews: NewsItem[] = [
  {
    slug: "dubai-marina-luxury-sale",
    title: "Dubai Marina Luxury Sale Hits New Records",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    publishedAt: "2025-10-01T12:00:00Z",
    author: "Admin",
    image: "/news1.jpg",
  },
];

export const getNews = async (): Promise<{ items: NewsItem[] }> => {
  return { items: mockNews };
};

export const getNewsBySlug = async (slug: string): Promise<NewsItem | null> => {
  const { items } = await getNews();
  return items.find((n) => n.slug === slug) || null;
};
